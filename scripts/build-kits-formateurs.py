#!/usr/bin/env python3
"""Construit les kits formateurs anonymisés, un dossier par métier.

Source : supports Drive déjà téléchargés (chemin passé en argument).
Sortie : content/kits-formateurs/ + lib/data/kits-formateurs-catalog.json
"""
from __future__ import annotations

import hashlib
import io
import json
import re
import shutil
import sys
import zipfile
from pathlib import Path

import fitz
from docx import Document
from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "content" / "kits-formateurs"
CATALOG_PATH = ROOT / "lib" / "data" / "kits-formateurs-catalog.json"

# Documents trop nominatifs (données personnelles, pièces marché, logos client) : exclus.
EXCLUDE_NAMES = {
    "Capron - Assistant IA avec Claude (1).pdf",
    "Capron - Assistant IA avec Claude (2).pdf",
    "Capron - Assistant IA avec Claude (3).pdf",
    "Capron - Assistant IA avec Claude (4).pdf",
    "IFRBTP77 - Cas pratique - Analyse CCTP.pdf",
}

KITS = [
    {
        "id": "tpe-batiment",
        "folder": "Artisans du Bâtiment – Artisans & TPE",
        "label": "TPE du bâtiment — tous corps d'état",
        "metier": "TPE du bâtiment, tous corps d'état",
        "duree": "4 h",
        "format": "Session collective ou intra — présentiel Île-de-France",
        "public": "Dirigeants, chefs d'équipe, conducteurs de travaux et fonctions support de TPE du bâtiment.",
        "order": 1,
    },
    {
        "id": "maconnerie",
        "folder": "Entreprise CAPRON – Maçonnerie",
        "label": "Maçonnerie",
        "metier": "Entreprise de maçonnerie",
        "duree": "4 h (session 1) + 4 h (session 2 assistants)",
        "format": "Intra — présentiel Île-de-France",
        "public": "Dirigeant, chargés d'affaires, conducteurs de travaux et fonctions support d'une entreprise de maçonnerie.",
        "order": 2,
    },
    {
        "id": "bois",
        "folder": "CPB – FFB Grand Paris – Métiers du bois",
        "label": "Métiers du bois",
        "metier": "Menuiserie, charpente, agencement, escaliers, parquets",
        "duree": "4 h",
        "format": "Session collective — présentiel Île-de-France",
        "public": "Dirigeants, chargés d'affaires, conducteurs de travaux et bureaux d'études des métiers du bois.",
        "order": 3,
    },
    {
        "id": "etancheite-ao",
        "folder": "CSFE – Étanchéité · Appels d'offres (DCE & mémoire technique)",
        "label": "Étanchéité — appels d'offres",
        "metier": "Entreprise d'étanchéité — réponse aux appels d'offres",
        "duree": "4 h",
        "format": "Intra ou session collective — présentiel Île-de-France",
        "public": "Chargés d'affaires, conducteurs de travaux, études de prix et dirigeants d'entreprises d'étanchéité.",
        "order": 4,
    },
    {
        "id": "etancheite-toitures",
        "folder": "EDN Étanchéité du Nord – Étanchéité toitures-terrasses",
        "label": "Étanchéité toitures-terrasses",
        "metier": "Entreprise d'étanchéité et d'isolation de toitures-terrasses",
        "duree": "7 h",
        "format": "Intra — présentiel Île-de-France",
        "public": "Fonctions support, assistants travaux, comptabilité et direction d'une entreprise d'étanchéité.",
        "order": 5,
    },
    {
        "id": "etancheite-second-oeuvre",
        "folder": "Gécape (Groupe Doumer) – Étanchéité & second œuvre",
        "label": "Étanchéité et second œuvre",
        "metier": "Entreprise d'étanchéité et de second œuvre",
        "duree": "4 h",
        "format": "Intra — présentiel Île-de-France",
        "public": "Direction, études, travaux, service et commercial d'une entreprise d'étanchéité et de second œuvre.",
        "order": 6,
    },
    {
        "id": "moe-agencement",
        "folder": "Cabinet ASCCO – Maîtrise d'œuvre (agencement)",
        "label": "Maîtrise d'œuvre — agencement",
        "metier": "Cabinet de maîtrise d'œuvre en agencement",
        "duree": "Parcours maîtrise d'œuvre",
        "format": "Intra — présentiel Île-de-France",
        "public": "Maîtres d'œuvre, OPC et équipes d'un cabinet d'agencement.",
        "order": 7,
    },
    {
        "id": "moex",
        "folder": "Promotech – Maîtrise d'œuvre d'exécution (MOEX)",
        "label": "Maîtrise d'œuvre d'exécution",
        "metier": "Maîtrise d'œuvre d'exécution — logements collectifs",
        "duree": "4 h",
        "format": "Intra — présentiel Île-de-France",
        "public": "Gérant et équipes MOEX sur opérations de logements collectifs.",
        "order": 8,
    },
    {
        "id": "btp-tce",
        "folder": "IFRBTP77 – Entreprises BTP tous corps d'état",
        "label": "BTP tous corps d'état — formation initiale",
        "metier": "Entreprises BTP tous corps d'état",
        "duree": "7 h",
        "format": "Session collective — présentiel Île-de-France",
        "public": "Professionnels du BTP en découverte de l'IA, tous corps d'état.",
        "order": 9,
    },
    {
        "id": "administratif-chantier",
        "folder": "PDF BTP – Administratif & gestion de chantier",
        "label": "Administratif et gestion de chantier",
        "metier": "Entreprise BTP — administratif et gestion de chantier",
        "duree": "8 h (2 × 4 h) ou 4 h Claude",
        "format": "Intra — présentiel Île-de-France",
        "public": "Direction, bureau d'études, conducteurs de travaux, chefs de chantier et administratif.",
        "order": 10,
    },
]

# Remplacements texte (ordre : plus long d'abord).
REPLACEMENTS: list[tuple[str, str]] = [
    ("ÉTANCHÉITÉ DU NORD", "entreprise d'étanchéité"),
    ("Étanchéité du Nord", "entreprise d'étanchéité"),
    ("Etanchéité du Nord", "entreprise d'étanchéité"),
    ("ÉTANCHÉITÉ DU NORD", "entreprise d'étanchéité"),
    ("Groupe BALAS + CCR", "entreprises d'étanchéité"),
    ("Champagne Construction Rénovation", "entreprise partenaire"),
    ("BALAS SAS", "entreprise d'étanchéité"),
    ("locaux BALAS", "locaux de l'entreprise"),
    ("Locaux BALAS", "Locaux de l'entreprise"),
    ("Groupe BALAS", "entreprises d'étanchéité"),
    ("BALAS", "entreprise d'étanchéité"),
    ("Cabinet ASCCO", "cabinet de maîtrise d'œuvre"),
    ("Bibliotheque_skills_ASCCO", "Bibliotheque_skills_moe"),
    ("Base_prompts_optimises_ASCCO", "Base_prompts_optimises_moe"),
    ("Fiche_memo_Claude_ASCCO", "Fiche_memo_Claude_moe"),
    ("Base_prompts_skills_ASCCO", "Base_prompts_skills_moe"),
    ("ascco-moe", "moe-agencement"),
    ("ASCCO — La Poste", "projet chantier"),
    ("ASCCO", "MOE"),
    ("ascco", "moe"),
    ("Claude Team CAPRON", "Claude Team de l'entreprise"),
    ("au ton CAPRON", "au ton de l'entreprise"),
    ("skills CAPRON", "skills métier"),
    ("ateliers skills CAPRON", "ateliers skills métier"),
    ("ENTREPRISE CAPRON", "entreprise de maçonnerie"),
    ("Entreprise CAPRON", "Entreprise de maçonnerie"),
    ("entreprise-capron.fr", "exemple.invalid"),
    ("Skills-CAPRON", "Skills-maconnerie"),
    ("CAPRON", "maçonnerie"),
    ("Capron", "maçonnerie"),
    ("capron", "maconnerie"),
    ("Bibliotheque_skills_Gecape", "Bibliotheque_skills_etancheite"),
    ("Trame_metre_etancheite_GECAPE", "Trame_metre_etancheite"),
    ("charte_gecape", "charte_interne"),
    ("logo_gecape", "logo_a_retirer"),
    ("GÉCAPE (Groupe Doumer)", "entreprise d'étanchéité"),
    ("Gécape (Groupe Doumer)", "entreprise d'étanchéité"),
    ("Groupe Doumer", "groupe d'entreprises"),
    ("GÉCAPE", "étanchéité"),
    ("GECAPE", "étanchéité"),
    ("Gécape", "étanchéité"),
    ("Gecape", "etancheite"),
    ("gecape", "etancheite"),
    ("Doumer", "groupe"),
    ("formation intra-entreprise PROMOTECH", "formation intra maîtrise d'œuvre d'exécution"),
    ("PROMOTECH", "MOEX"),
    ("Promotech", "MOEX"),
    ("promotech", "moex"),
    ("PDF-BTP", "administratif chantier"),
    ("PDF BTP", "administratif chantier"),
    ("pdf-btp", "admin-chantier"),
    ("pdfbtp-", "admin-"),
    ("pdfbtp", "admin-chantier"),
    ("PDFBTP", "admin-chantier"),
    ("IFRBTP77", "formation initiale BTP"),
    ("IFRBTP 77", "formation initiale BTP"),
    ("IFRBTP", "formation initiale BTP"),
    ("Artisans du Bâtiment", "TPE du bâtiment"),
    ("artisans du bâtiment", "TPE du bâtiment"),
    ("Artisans du bâtiment", "TPE du bâtiment"),
    ("artisans du BTP", "professionnels du BTP"),
    ("Artisans du BTP", "Professionnels du BTP"),
    ("UMB-FFB", "métiers du bois"),
    ("Union des Métiers du Bois UMB-FFB", "métiers du bois"),
    ("laureolivie@yahoo.fr", "contact@laureolivie.fr"),
    ("905 244 281 00010", "905 244 281 00028"),
    ("6 rue Henri Dunant, 78280 Guyancourt", "61 rue de Lyon, 75012 Paris"),
    ("6 rue Henri Dunant", "61 rue de Lyon"),
    ("78280 Guyancourt", "75012 Paris"),
    ("Guyancourt (78)", "Paris 12e"),
    ("Guyancourt", "Paris 12e"),
    ("TVA non applicable, art. 293B du CGI", "TVA exonérée, article 261-4-4°-a du CGI"),
    ("TVA non applicable art. 293B CGI", "TVA exonérée, article 261-4-4°-a du CGI"),
    ("TVA non applicable — art. 293B du CGI", "TVA exonérée, article 261-4-4°-a du CGI"),
    ("art. 293B du CGI", "article 261-4-4°-a du CGI"),
    ("art. 293B CGI", "article 261-4-4°-a du CGI"),
    ("293B", "261-4-4°-a"),
    ("4,85/5", "4,45/5"),
    ("4,85 / 5", "4,45 / 5"),
    ("4.85/5", "4,45/5"),
    ("4.85 / 5", "4,45 / 5"),
    ("1 592 Personnes formées", "Satisfaction 4,45/5"),
    ("1 592 personnes formées", "satisfaction 4,45/5"),
    ("1 592 Stagiaires", "Satisfaction 4,45/5"),
    ("1 592 pros formés", "satisfaction 4,45/5"),
    ("1592", ""),
    ("10+ ans de terrain en Travaux Publics", "7 ans d'expérience dans le BTP"),
    ("10+ ans d'expérience terrain dans le BTP", "7 ans d'expérience dans le BTP"),
    ("10+ ans d'expérience opérationnelle BTP", "7 ans d'expérience dans le BTP"),
    ("10+ ans d'expérience terrain en travaux publics", "7 ans d'expérience dans le BTP"),
    ("plus de 10 ans d'expérience de dirigeante en travaux publics", "7 ans d'expérience dans le BTP"),
    ("ex-conductrice de travaux et dirigeante d'entreprise de travaux publics", "7 ans d'expérience dans le BTP, ex-dirigeante d'ALIA BTP"),
    ("ancienne conductrice de travaux et dirigeante d'entreprise de TP", "7 ans d'expérience dans le BTP, ex-dirigeante d'ALIA BTP"),
    ("Formatrice de terrain : 10", "Formatrice de terrain : 7"),
    ("session inter-entreprises", "session collective"),
    ("Session inter-entreprises", "Session collective"),
    ("Format inter-entreprises", "Format session collective"),
    ("inter-entreprises", "session collective"),
    ("100 % finançable OPCO", "prise en charge OPCO selon éligibilité"),
    ("100% FINANçABLE OPCO", "OPCO SELON ÉLIGIBILITÉ"),
    ("100% FINANçABLE", "SELON ÉLIGIBILITÉ"),
    ("GERESO", ""),
    ("Lefebvre Dalloz", ""),
    ("CNAM Île-de-France", ""),
    ("CNAM", ""),
    ("41 rue Camille Desmoulins, 92130 Issy-les-Moulineaux", "locaux client, Île-de-France"),
    ("41 rue Camille Desmoulins", "locaux client"),
    ("Issy-les-Moulineaux", "Île-de-France"),
    ("17/19 rue Marius Hué, 91370 Verrières-le-Buisson", "locaux client, Île-de-France"),
    ("17/19 rue Marius Hué", "locaux client"),
    ("rue Marius Hué", "locaux client"),
    ("Verrières-le-Buisson", "Île-de-France"),
    ("Verrières-le-", "Île-de-"),
    ("5 avenue du Prieuré, bâtiment 3, 77700 Bailly-Romainvilliers", "locaux client, Île-de-France"),
    ("Bailly-Romainvilliers", "Île-de-France"),
    ("24 rue du Docteur Roux, 91160 Longjumeau", "locaux client, Île-de-France"),
    ("Longjumeau", "Île-de-France"),
    ("19 boulevard Louise Michel, 92230 Gennevilliers", "locaux client, Île-de-France"),
    ("Gennevilliers", "Île-de-France"),
    ("WOJO — ", ""),
    ("salle Océan", "salle de formation"),
    ("43 rue Cambon", "chantier exemple"),
    ("43 CAMBON", "CHANTIER EXEMPLE"),
    ("rue Cambon", "chantier exemple"),
    ("CCTP Cambon", "CCTP exemple"),
    ("CCTP CAMBON", "CCTP EXEMPLE"),
    ("Cambon", "chantier exemple"),
    ("CAMBON", "CHANTIER EXEMPLE"),
    ("Icône Opéra", "opération exemple"),
    ("rue Chardin", "chantier exemple"),
    ("Devis 24154 Chardin", "Devis exemple"),
    ("Chardin", "chantier exemple"),
    ("Paulo Martins", "conducteur de travaux"),
    ("Philippe Da Costa", "dirigeant"),
    ("MARTINS Paulo", "Conducteur de travaux"),
    ("DA COSTA Philippe", "Dirigeant"),
    ("Saint Gratien", "collectivité exemple"),
    ("SAINT GRATIEN", "COLLECTIVITÉ EXEMPLE"),
    ("Saint-Gratien", "collectivité exemple"),
    ("MAPA 26T0002", "marché exemple"),
    ("26T0002", "MARCHE-EXEMPLE"),
    ("JEAN SARRAILH", "GROUPE SCOLAIRE EXEMPLE"),
    ("GYMNASE DU PICOLO", "GYMNASE EXEMPLE"),
    ("CRECHE SOURIS VERTES", "CRÈCHE EXEMPLE"),
    ("SOURIS VERTES", "EXEMPLE"),
    ("Pascal BENALDJIA", "représentant MOA"),
    ("Présentiel / di", "Présentiel"),
    ("9 chaussée Jules César, 95520 Osny", "Île-de-France"),
    ("chaussée Jules César, 95520 Osny", "Île-de-France"),
    ("www.etancheite.com", "site de l'entreprise"),
    ("etancheite.com", "site de l'entreprise"),
    ("95520 Osny", "Île-de-France"),
    ("Osny", "Île-de-France"),
    ("VERRIÈRES LE BUISSON", "ÎLE-DE-FRANCE"),
    ("Verrières le Buisson", "Île-de-France"),
    ("La Poste", "maître d'ouvrage"),
    ("« La Poste »", "« maître d'ouvrage »"),
    ("TVA non applicable, art. 261-4-4° du CGI", "TVA exonérée, article 261-4-4°-a du CGI"),
    ("TVA non applicable art. 261-4-4° du CGI", "TVA exonérée, article 261-4-4°-a du CGI"),
    ("TVA non applicable, art. 261-4-4° du CGI", "TVA exonérée, article 261-4-4°-a du CGI"),
    ("TVA non applicable art. 293B CGI", "TVA exonérée, article 261-4-4°-a du CGI"),
    ("TVA non applicable, art. 293B du CGI", "TVA exonérée, article 261-4-4°-a du CGI"),
    ("100 € net de TVA par participant", "150 € HT par participant (4 h)"),
    ("1 600 € HT pour le groupe (soit 200 € HT / heure de formation)", "150 € HT par participant (4 h) — grille catalogue"),
    ("1 200 € HT la session", "150 € HT par participant (4 h) — grille catalogue"),
    ("800 € HT pour le groupe (soit 200 € HT / heure de formation)", "150 € HT par participant (4 h) — grille catalogue"),
    ("800 € HT la demi-journée de 4 heures pour le groupe", "150 € HT par participant (4 h) — grille catalogue"),
    ("200 € HT / heure de formation", "grille catalogue par participant"),
    ("200 € HT / heure", "grille catalogue par participant"),
    ("800 € HT", "150 € HT par participant (4 h)"),
    ("1 200 € HT", "150 € HT par participant (4 h)"),
    ("1 600 € HT", "150 € HT par participant (4 h)"),
    ("24 € HT / h / participant", "selon éligibilité"),
    ("24 € HT/h/participant", "selon éligibilité"),
    ("288 € HT", "selon éligibilité"),
    ("512 € HT", "selon éligibilité"),
    ("plus de 1 500 professionnels formés", "satisfaction 4,45/5"),
    ("1 500 dirigeants et artisans", "des dirigeants BTP"),
    ("1 500 professionnels formés", "satisfaction 4,45/5"),
    ("en présentiel ou à distance", "en présentiel"),
    ("présentiel ou à distance", "présentiel"),
    ("session inter- entreprises", "session collective"),
    ("session inter-entreprises", "session collective"),
    ("Gemini, Copilot", "Gemini"),
    ("Gemini, Copilot…", "Gemini"),
    ("Copilot", "Claude"),
    ("Dirigeants et artisans des entreprises de", "Dirigeants des entreprises de"),
    ("artisans du bois", "professionnels du bois"),
    ("Artisans du BTP et leurs équipes", "Professionnels du BTP et leurs équipes"),
    ("L'IA au service des artisans du bâtiment", "L'IA au service des TPE du bâtiment"),
    ("rédacteur web pour artisans", "rédacteur web pour TPE du bâtiment"),
    ("pour un artisan occupé", "pour un dirigeant occupé"),
    ("un artisan menuisier", "un menuisier"),
    ("Artisan / Dirigeant", "Dirigeant"),
    ("Entrepreneurs, indépendants, artisans", "Dirigeants et équipes BTP"),
    ("Entrepreneurs, artisans", "Professionnels du BTP"),
    ("Champagne Construction Rénovation (CCR)", "entreprise partenaire"),
    ("Champagne Construction Rénovation", "entreprise partenaire"),
    ("8 BALAS SAS + 4", "entreprises d'étanchéité —"),
    ("10 rue du Débarcadère, 75017 Paris", "Paris"),
    ("2e étage, 10 rue du Débarcadère", "Paris"),
    ("salle Oslo", "salle de formation"),
    ("Hôtel de Varenne", "opération exemple"),
    ("Hotel de Varenne", "opération exemple"),
    ("Pierre Étoile", "opération exemple"),
    ("Pierre Etoile", "opération exemple"),
    ("Le Bourget T3", "opération exemple"),
    ("Le Bourget", "opération exemple"),
    ("Devis 24154", "Devis exemple"),
    ("devis 24154", "devis exemple"),
    ("24154", "EXEMPLE"),
    ("LO Laure", "LO participant"),
    ("Romain", "participant"),
    ("Catherine", "participant"),
    ("Thomas", "participant"),
    ("Stéphane", "participant"),
    ("David", "participant"),
    ("Mélody", "participant"),
    ("Léa", "participant"),
    ("Nolan", "participant"),
    ("Matéo", "participant"),
]

SKIP_INNER_NAMES = re.compile(r"logo[_-]?(gecape|ascco|capron)|logo_a_retirer", re.I)
EMAIL_RE = re.compile(r"\b[A-Z0-9._%+-]+@(?!laureolivie\.fr\b)[A-Z0-9.-]+\.[A-Z]{2,}\b", re.I)
PHONE_KEEP = "06 95 66 18 18"
PHONE_RE = re.compile(r"(?:\+33|0)\s*[1-9](?:[\s.\-]?\d{2}){4}")
AUDIT_RE = re.compile(
    r"ASCCO|CAPRON|Capron|Gécape|Gecape|GECAPE|PROMOTECH|Promotech|PDF[-\s]?BTP|IFRBTP|"
    r"Étanchéité du Nord|BALAS|yahoo\.fr|00010|Guyancourt|GERESO|Lefebvre|UMB-FFB|"
    r"Verrières-le-Buisson|Issy-les-Moulineaux|Bailly-Romainvilliers|Cambon|"
    r"1 592|4,85|etancheite\.com|chaussée Jules|ancienne conductrice|La Poste|"
    r"TVA non applicable|800 € HT|1 200 € HT|1 600 € HT|professionnels formés|"
    r"session inter|présentiel ou à distance|\bCopilot\b|\bCCR\b|yahoo|"
    r"Pierre Étoile|Hôtel de Varenne|Le Bourget|\bRomain\b|\bCatherine\b|\bMélody\b|\bNolan\b|\bMatéo\b",
    re.I,
)

MIME = {
    ".pdf": "application/pdf",
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".zip": "application/zip",
    ".plugin": "application/zip",
    ".md": "text/markdown; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
}


def slugify(value: str) -> str:
    table = str.maketrans("àâäéèêëïîôùûüç’'", "aaaeeeeiioouuc--")
    value = value.lower().translate(table)
    value = re.sub(r"[^a-z0-9]+", "-", value).strip("-")
    return value or "fichier"


CASEFOLD_TOKENS: list[tuple[re.Pattern[str], str]] = [
    (re.compile(r"g[ée]cape", re.I), "étanchéité"),
    (re.compile(r"\bcapron\b", re.I), "maçonnerie"),
    (re.compile(r"\bascco\b", re.I), "MOE"),
    (re.compile(r"\bpromotech\b", re.I), "MOEX"),
    (re.compile(r"pdf[-\s]?btp", re.I), "administratif chantier"),
    (re.compile(r"pdfbtp-?", re.I), "admin-"),
    (re.compile(r"ifrbtp\s*77", re.I), "formation initiale BTP"),
    (re.compile(r"\bbalas\b", re.I), "entreprise d'étanchéité"),
    (re.compile(r"\bcambon\b", re.I), "chantier exemple"),
    (re.compile(r"\bchardin\b", re.I), "chantier exemple"),
    (re.compile(r"\bccr\b", re.I), "entreprise partenaire"),
    (re.compile(r"\bcopilot\b", re.I), "Claude"),
]


def apply_replacements(text: str) -> str:
    if not text:
        return text
    for src, dst in REPLACEMENTS:
        text = text.replace(src, dst)
    for pattern, dst in CASEFOLD_TOKENS:
        text = pattern.sub(dst, text)
    text = EMAIL_RE.sub("[email anonymisé]", text)

    def _phone(match: re.Match[str]) -> str:
        raw = re.sub(r"\s+", " ", match.group(0)).strip()
        digits = re.sub(r"\D", "", raw)
        if digits.endswith("695661818"):
            return PHONE_KEEP
        return "[téléphone anonymisé]"

    return PHONE_RE.sub(_phone, text)


def anonymize_filename(name: str) -> str:
    stem = Path(name).stem
    ext = Path(name).suffix
    cleaned = apply_replacements(stem)
    cleaned = slugify(cleaned)
    return f"{cleaned}{ext.lower()}"


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


FONT_CANDIDATES = [
    Path("/System/Library/Fonts/Supplemental/Arial.ttf"),
    Path("/System/Library/Fonts/Supplemental/Arial Unicode.ttf"),
    Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
    Path("/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"),
]


def pdf_bytes(doc: fitz.Document) -> bytes:
    try:
        doc.subset_fonts()
    except Exception:
        pass
    return doc.tobytes(deflate=True, garbage=4)


def unicode_fontfile() -> str | None:
    for candidate in FONT_CANDIDATES:
        if candidate.exists():
            return str(candidate)
    return None


def page_corpus(page: fitz.Page) -> tuple[str, list[tuple[int, int, fitz.Rect]]]:
    words = page.get_text("words")
    tokens: list[tuple[int, int, fitz.Rect]] = []
    text = ""
    pending_hyphen = False
    for word in words:
        token = str(word[4]).replace("\u00a0", " ").replace("\u202f", " ")
        rect = fitz.Rect(word[0], word[1], word[2], word[3])
        if text and not pending_hyphen:
            text += " "
        start = len(text)
        text += token
        tokens.append((start, len(text), rect))
        pending_hyphen = token.endswith("-") and len(token) > 1
    return text, tokens


def span_rect(
    tokens: list[tuple[int, int, fitz.Rect]], start: int, end: int
) -> fitz.Rect | None:
    boxes = [rect for a, b, rect in tokens if not (b <= start or a >= end)]
    if not boxes:
        return None
    rect = fitz.Rect(boxes[0])
    for box in boxes[1:]:
        rect |= box
    return rect


def rects_overlap(a: fitz.Rect, b: fitz.Rect) -> bool:
    inter = a & b
    if inter.is_empty:
        return False
    smaller = min(abs(a), abs(b)) or 1
    return abs(inter) > 0.35 * smaller


def client_logo_rects(page: fitz.Page) -> list[fitz.Rect]:
    rects: list[fitz.Rect] = []
    width = page.rect.width
    for info in page.get_images(full=True):
        xref = info[0]
        for rect in page.get_image_rects(xref):
            square = abs(rect.width - rect.height) < 22
            ofc_like = square and rect.x0 < 130 and rect.y0 < 140 and 28 <= rect.width <= 100
            right_logo = rect.x0 > width * 0.55 and rect.width < 250 and rect.height < 170
            wordmark = rect.width > 110 and rect.height < 60 and rect.y0 < 110
            if ofc_like:
                continue
            if right_logo or wordmark:
                rects.append(fitz.Rect(rect))
    return rects


def collect_pdf_annots(page: fitz.Page) -> list[tuple[fitz.Rect, str]]:
    text, tokens = page_corpus(page)
    if not text:
        return []
    found: list[tuple[int, fitz.Rect, str]] = []
    needles = sorted(
        [(src, dst if dst else " ") for src, dst in REPLACEMENTS if src],
        key=lambda item: len(item[0]),
        reverse=True,
    )
    for src, dst in needles:
        for match in re.finditer(re.escape(src), text, flags=re.I):
            rect = span_rect(tokens, match.start(), match.end())
            if rect:
                found.append((len(src), rect, dst))
    for pattern, dst in CASEFOLD_TOKENS:
        for match in pattern.finditer(text):
            rect = span_rect(tokens, match.start(), match.end())
            if rect:
                found.append((len(match.group(0)), rect, dst))
    for match in EMAIL_RE.finditer(text):
        rect = span_rect(tokens, match.start(), match.end())
        if rect:
            found.append((len(match.group(0)), rect, "[email]"))
    for match in PHONE_RE.finditer(text):
        digits = re.sub(r"\D", "", match.group(0))
        if digits.endswith("695661818"):
            continue
        rect = span_rect(tokens, match.start(), match.end())
        if rect:
            found.append((len(match.group(0)), rect, "[tel.]"))

    found.sort(key=lambda item: item[0], reverse=True)
    kept: list[tuple[fitz.Rect, str]] = []
    for _, rect, dst in found:
        if any(rects_overlap(rect, prev) for prev, _ in kept):
            continue
        kept.append((rect, dst))
    return kept


def anonymize_pdf(data: bytes) -> bytes:
    doc = fitz.open(stream=data, filetype="pdf")
    fontfile = unicode_fontfile()
    for page in doc:
        annots = collect_pdf_annots(page)
        logo_rects = client_logo_rects(page)
        for rect in logo_rects:
            page.add_redact_annot(rect, fill=(1, 1, 1))
        for rect, _dst in annots:
            page.add_redact_annot(rect, fill=(1, 1, 1))
        if annots or logo_rects:
            page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_PIXELS)
            for rect, dst in annots:
                if not dst.strip():
                    continue
                fontsize = max(6, min(10, rect.height * 0.7))
                baseline = (rect.x0, min(rect.y1 - 1, rect.y0 + fontsize + 1))
                insert_kit_text(page, baseline, dst, fontsize, (0.1, 0.12, 0.18))
    meta = doc.metadata or {}
    doc.set_metadata(
        {
            "title": apply_replacements(meta.get("title") or "Support formateur"),
            "author": "OFC Création d'Entreprise",
            "subject": "Kit formateur anonymisé",
            "keywords": "formation IA BTP",
            "creator": "OFC Création d'Entreprise",
            "producer": "OFC Création d'Entreprise",
        }
    )
    out = pdf_bytes(doc)
    doc.close()
    return out


def anonymize_xlsx(data: bytes) -> bytes:
    wb = load_workbook(io.BytesIO(data))
    for ws in wb.worksheets:
        ws.title = apply_replacements(ws.title)[:31] or "Feuille"
        for row in ws.iter_rows():
            for cell in row:
                if isinstance(cell.value, str):
                    cell.value = apply_replacements(cell.value)
    buf = io.BytesIO()
    wb.save(buf)
    return buf.getvalue()


def _replace_paragraph(paragraph) -> None:
    if not paragraph.text:
        return
    new = apply_replacements(paragraph.text)
    if new == paragraph.text:
        return
    if paragraph.runs:
        paragraph.runs[0].text = new
        for run in paragraph.runs[1:]:
            run.text = ""
    else:
        paragraph.text = new


def anonymize_docx(data: bytes) -> bytes:
    doc = Document(io.BytesIO(data))
    for p in doc.paragraphs:
        _replace_paragraph(p)
    for table in doc.tables:
        for row in table.rows:
            for cell in row.cells:
                for p in cell.paragraphs:
                    _replace_paragraph(p)
    for section in doc.sections:
        for p in section.header.paragraphs:
            _replace_paragraph(p)
        for p in section.footer.paragraphs:
            _replace_paragraph(p)
    buf = io.BytesIO()
    doc.save(buf)
    return buf.getvalue()


def anonymize_text_bytes(data: bytes) -> bytes:
    return apply_replacements(data.decode("utf-8", "replace")).encode("utf-8")


def anonymize_zip(data: bytes) -> bytes:
    src = zipfile.ZipFile(io.BytesIO(data))
    out_buf = io.BytesIO()
    with zipfile.ZipFile(out_buf, "w", compression=zipfile.ZIP_DEFLATED) as dst:
        for info in src.infolist():
            name = info.filename
            if name.endswith("/"):
                dst.writestr(apply_replacements(name), b"")
                continue
            if SKIP_INNER_NAMES.search(name):
                continue
            raw = src.read(info)
            parts = name.split("/")
            new_parts = []
            for i, part in enumerate(parts):
                if i == len(parts) - 1:
                    new_parts.append(anonymize_filename(part))
                else:
                    new_parts.append(slugify(apply_replacements(part)) or part)
            inner_name = "/".join(new_parts)
            ext = Path(name).suffix.lower()
            if ext == ".pdf":
                raw = anonymize_pdf(raw)
            elif ext == ".xlsx":
                raw = anonymize_xlsx(raw)
            elif ext == ".docx":
                raw = anonymize_docx(raw)
            elif ext in {".zip", ".plugin"}:
                raw = anonymize_zip(raw)
            elif ext in {".md", ".txt", ".json", ".yml", ".yaml", ".xml", ".html", ".css"}:
                raw = anonymize_text_bytes(raw)
            dst.writestr(inner_name, raw)
    src.close()
    return out_buf.getvalue()


def anonymize_file(path: Path) -> bytes:
    data = path.read_bytes()
    ext = path.suffix.lower()
    if ext == ".pdf":
        return anonymize_pdf(data)
    if ext == ".xlsx":
        return anonymize_xlsx(data)
    if ext == ".docx":
        return anonymize_docx(data)
    if ext in {".zip", ".plugin"}:
        return anonymize_zip(data)
    if ext in {".md", ".txt"}:
        return anonymize_text_bytes(data)
    return data


def insert_kit_text(page: fitz.Page, point: tuple[float, float], text: str, size: float, color) -> None:
    fontfile = unicode_fontfile()
    if fontfile:
        page.insert_text(point, text, fontsize=size, fontname="kitfont", fontfile=fontfile, color=color)
    else:
        page.insert_text(point, text, fontsize=size, fontname="helv", color=color)


def write_guide_pdf(kit: dict, dest: Path) -> None:
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    y = 48

    def line(text: str, size=11, color=(0.06, 0.1, 0.2), bold=False, gap=16):
        nonlocal y, page
        if y > 790:
            page = doc.new_page(width=595, height=842)
            y = 48
        insert_kit_text(page, (48, y), text, size, color)
        y += gap

    line("OFC Création d'Entreprise — kit formateur", 10, (0.22, 0.49, 0.95), gap=18)
    line(kit["label"], 16, gap=22)
    line(f"Métier : {kit['metier']}", 11, gap=16)
    line(f"Durée type : {kit['duree']}", 11, gap=16)
    line(f"Format : {kit['format']}", 11, gap=20)
    line("Public", 12, (0.22, 0.49, 0.95), gap=16)
    for chunk in wrap(kit["public"], 88):
        line(chunk, 10, gap=14)
    y += 8
    line("Consignes formateur", 12, (0.22, 0.49, 0.95), gap=16)
    consignes = [
        "Supports anonymisés : aucun nom d'entreprise cliente, aucun participant nommé.",
        "Rester sur le métier : exemples, prompts et cas pratiques du kit uniquement.",
        "Outils enseignés : ChatGPT et Claude. Méthode CRAFT (Contexte, Rôle, Action, Format, Ton).",
        "Présentiel uniquement, Île-de-France. Intra possible dans les locaux du client.",
        "Tout livrable IA est relu et validé par un humain avant usage chantier ou marché.",
        "Ne pas citer de tarif journalier. Grille catalogue : 150 € HT (4 h), 310 € HT (7 h), 620 € HT (14 h) / participant.",
        "Financement : prise en charge OPCO / Constructys selon éligibilité. Non éligible au CPF. Groupes uniquement.",
        "Documents de travail : le participant apporte ses pièces, ou le formateur utilise un cas fictif du kit.",
        "Données personnelles, RIB, contrats confidentiels : hors de l'outil IA en session.",
        "Identité OFC : SIRET 905 244 281 00028 · NDA 11788515078 · 61 rue de Lyon, 75012 Paris.",
        "Contact : contact@laureolivie.fr · 06 95 66 18 18.",
    ]
    for c in consignes:
        for chunk in wrap("• " + c, 90):
            line(chunk, 10, gap=14)
    y += 8
    line("Déroulé conseillé", 12, (0.22, 0.49, 0.95), gap=16)
    deroule = [
        "1. Accueil, tour de table métier, règles de confidentialité (10 min).",
        "2. Rappels IA + CRAFT, limites et relecture humaine (20 à 30 min).",
        "3. Démonstration sur un cas du métier du kit.",
        "4. Ateliers : chaque participant produit un livrable puis le contrôle.",
        "5. Restitution, plan d'action, questions. L'IA prépare, le professionnel valide.",
    ]
    for c in deroule:
        for chunk in wrap(c, 90):
            line(chunk, 10, gap=14)
    y += 10
    line("Qualiopi n° 520911-2 · Certifopac · actions de formation", 9, (0.4, 0.45, 0.5), gap=12)
    dest.write_bytes(pdf_bytes(doc))
    doc.close()


def extract_programme_points(src: Path) -> list[str]:
    doc = fitz.open(src)
    raw = "\n".join(page.get_text("text") for page in doc)
    doc.close()
    text = apply_replacements(raw)
    merged: list[str] = []
    for line in text.splitlines():
        stripped = line.strip()
        if not stripped:
            continue
        if re.search(r"SIRET|11788515078|Page \d", stripped, re.I):
            continue
        if merged and not stripped.startswith(("▸", "►", "•", "MODULE", "Module", "Objectif")) and not re.match(r"^\d+[\).]", stripped):
            if not merged[-1].endswith((".", ":", "!", "?")):
                merged[-1] = f"{merged[-1]} {stripped}"
                continue
        merged.append(stripped)
    points: list[str] = []
    for line in merged:
        cleaned = re.sub(r"\s+", " ", line).strip(" •▸\t-")
        if len(cleaned) < 12:
            continue
        if AUDIT_RE.search(cleaned) or re.search(r"SIRET|11788515078", cleaned):
            continue
        lower = cleaned.lower()
        if lower.startswith(("programme de", "page ", "ofc création", "informations pratiques")):
            continue
        if line.startswith(("▸", "►", "•")) or re.match(r"^(module|objectif)", cleaned, re.I):
            points.append(cleaned)
        if len(points) >= 16:
            break
    return points


def write_anonymized_programme(kit: dict, src: Path, dest: Path) -> None:
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    y = 48

    def line(text: str, size=11, color=(0.06, 0.1, 0.2), gap=16):
        nonlocal y, page
        if y > 790:
            page = doc.new_page(width=595, height=842)
            y = 48
        insert_kit_text(page, (48, y), text, size, color)
        y += gap

    line("OFC Création d'Entreprise — programme formateur", 10, (0.22, 0.49, 0.95), gap=18)
    line(f"Programme — {kit['label']}", 16, gap=22)
    line(f"Métier : {kit['metier']}", 11, gap=16)
    line(f"Durée type : {kit['duree']}", 11, gap=16)
    line(f"Format : {kit['format']}", 11, gap=20)
    line("Public", 12, (0.22, 0.49, 0.95), gap=16)
    for chunk in wrap(kit["public"], 88):
        line(chunk, 10, gap=14)
    y += 8
    line("Cadre de la session", 12, (0.22, 0.49, 0.95), gap=16)
    cadre = [
        "Présentiel uniquement, Île-de-France. Intra dans les locaux du client.",
        "Outils enseignés : ChatGPT et Claude. Méthode CRAFT.",
        "Tarif catalogue : 150 € HT (4 h), 310 € HT (7 h), 620 € HT (14 h) par participant.",
        "TVA exonérée, article 261-4-4°-a du CGI.",
        "Financement : prise en charge OPCO / Constructys selon éligibilité. Non éligible au CPF.",
        "Aucun nom d'entreprise cliente, aucun participant nommé, aucune adresse de chantier réel.",
        "Tout livrable IA est relu et validé par un humain.",
    ]
    for item in cadre:
        for chunk in wrap("• " + item, 90):
            line(chunk, 10, gap=14)
    y += 8
    line("Déroulé formateur", 12, (0.22, 0.49, 0.95), gap=16)
    points = [
        "Ouvrir le guide formateur du kit, puis les modules dans l'ordre.",
        "Rester sur le métier indiqué : exemples, prompts et cas pratiques du kit uniquement.",
        "Chaque participant travaille sur un cas fictif, ou sur ses pièces après anonymisation.",
        "ChatGPT et Claude, méthode CRAFT. L'IA prépare, le professionnel valide.",
        "Clôturer par un plan d'action et le questionnaire de satisfaction.",
    ]
    for point in points:
        for chunk in wrap("• " + point, 90):
            line(chunk, 10, gap=14)
    y += 10
    line("SIRET 905 244 281 00028 · NDA 11788515078 · 61 rue de Lyon, 75012 Paris", 9, (0.4, 0.45, 0.5), gap=12)
    line("Qualiopi n° 520911-2 · Certifopac · actions de formation", 9, (0.4, 0.45, 0.5), gap=12)
    line("Contact : contact@laureolivie.fr · 06 95 66 18 18", 9, (0.4, 0.45, 0.5), gap=12)
    dest.write_bytes(pdf_bytes(doc))
    doc.close()


def wrap(text: str, width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    cur = ""
    for w in words:
        trial = f"{cur} {w}".strip()
        if len(trial) <= width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines or [""]


def extract_audit_text(path: Path, data: bytes) -> str:
    ext = path.suffix.lower()
    try:
        if ext == ".pdf":
            doc = fitz.open(stream=data, filetype="pdf")
            text = "\n".join(page.get_text("text") for page in doc)
            doc.close()
            return text
        if ext in {".zip", ".plugin"}:
            chunks = [path.name]
            with zipfile.ZipFile(io.BytesIO(data)) as zf:
                chunks.append("\n".join(zf.namelist()))
                for info in zf.infolist():
                    inner = Path(info.filename)
                    if inner.suffix.lower() in {".md", ".txt", ".json", ".xml", ".html"}:
                        chunks.append(zf.read(info).decode("utf-8", "replace"))
                    elif inner.suffix.lower() == ".pdf":
                        chunks.append(extract_audit_text(inner, zf.read(info)))
            return "\n".join(chunks)
        if ext == ".xlsx":
            wb = load_workbook(io.BytesIO(data), data_only=True)
            vals = []
            for ws in wb.worksheets:
                vals.append(ws.title)
                for row in ws.iter_rows(values_only=True):
                    vals.append(" ".join("" if c is None else str(c) for c in row))
            return "\n".join(vals)
        if ext == ".docx":
            d = Document(io.BytesIO(data))
            return "\n".join(p.text for p in d.paragraphs)
        return data.decode("utf-8", "replace")
    except Exception as exc:
        return f"[audit-error {exc}]"


def main() -> int:
    src_root = Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/kits-formateurs-src")
    if not src_root.exists():
        print(f"Source introuvable : {src_root}", file=sys.stderr)
        return 1

    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    OUT_DIR.mkdir(parents=True)

    catalog = {"kits": [], "items": []}
    audit_hits: list[str] = []

    for kit in sorted(KITS, key=lambda k: k["order"]):
        src_dir = src_root / kit["folder"]
        if not src_dir.exists():
            print(f"Dossier manquant : {src_dir}", file=sys.stderr)
            return 1
        kit_dir = OUT_DIR / kit["id"]
        kit_dir.mkdir()
        item_ids: list[str] = []

        guide_name = "00-guide-formateur.pdf"
        guide_path = kit_dir / guide_name
        write_guide_pdf(kit, guide_path)
        guide_bytes = guide_path.read_bytes()
        guide_id = sha256_bytes(guide_bytes)[:16]
        catalog["items"].append(
            {
                "id": guide_id,
                "kitId": kit["id"],
                "title": f"Guide formateur — {kit['label']}",
                "kind": "guide",
                "ext": "pdf",
                "fileName": f"{kit['id']}/{guide_name}",
                "downloadName": f"guide-formateur-{kit['id']}.pdf",
                "size": len(guide_bytes),
                "mime": MIME[".pdf"],
            }
        )
        item_ids.append(guide_id)

        files = sorted([p for p in src_dir.iterdir() if p.is_file() and not p.name.startswith(".")])
        seq = 1
        for src in files:
            if src.name in EXCLUDE_NAMES:
                print(f"exclu (données nominatives) : {src.name}")
                continue
            title_src = re.sub(
                r"^(Artisans du Bâtiment|CPB FFB|CSFE|ASCCO|EDN|Capron|Gécape|IFRBTP77|PDF BTP|Promotech)\s*-\s*",
                "",
                src.stem,
                flags=re.I,
            )
            title = apply_replacements(title_src).strip(" -")
            ext = src.suffix.lower().lstrip(".")
            download = anonymize_filename(f"{title}.{ext}")
            stored = f"{seq:02d}-{download}"
            dest = kit_dir / stored
            if "programme" in src.name.lower():
                write_anonymized_programme(kit, src, dest)
                data = dest.read_bytes()
            else:
                data = anonymize_file(src)
                dest.write_bytes(data)
            item_id = sha256_bytes(data)[:16]
            # collision rare
            if any(i["id"] == item_id for i in catalog["items"]):
                item_id = sha256_bytes(data + stored.encode())[:16]
            catalog["items"].append(
                {
                    "id": item_id,
                    "kitId": kit["id"],
                    "title": title or download,
                    "kind": "support",
                    "ext": ext,
                    "fileName": f"{kit['id']}/{stored}",
                    "downloadName": download,
                    "size": len(data),
                    "mime": MIME.get(src.suffix.lower(), "application/octet-stream"),
                }
            )
            item_ids.append(item_id)
            text = extract_audit_text(dest, data)
            if AUDIT_RE.search(text) or AUDIT_RE.search(download) or AUDIT_RE.search(title):
                audit_hits.append(f"{kit['id']}/{stored}")
            seq += 1

        catalog["kits"].append(
            {
                "id": kit["id"],
                "label": kit["label"],
                "metier": kit["metier"],
                "duree": kit["duree"],
                "format": kit["format"],
                "public": kit["public"],
                "order": kit["order"],
                "itemIds": item_ids,
            }
        )
        print(f"kit {kit['id']}: {len(item_ids)} fichiers")

    CATALOG_PATH.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"catalogue : {CATALOG_PATH}")
    if audit_hits:
        print("AUDIT restes nominatifs :")
        for hit in audit_hits:
            print(" -", hit)
        return 2
    print("AUDIT OK — aucun nom client détecté dans les extraits texte.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
