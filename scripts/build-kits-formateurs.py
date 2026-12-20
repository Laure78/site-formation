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
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

import fitz
from docx import Document
from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "content" / "kits-formateurs"
CATALOG_PATH = ROOT / "lib" / "data" / "kits-formateurs-catalog.json"
OCR_SWIFT = ROOT / "scripts" / "ocr-kit-text.swift"
OCR_BIN = ROOT / "scripts" / ".ocr-kit-text"
ACTIVE_KIT: str | None = None
OCR_CLIENT_RE = re.compile(
    r"CAPRON|ASCCO|G[ée]cape|GECAPE|PROMOTECH|IFRBTP|BALAS|\bETDN\b|\bEDN\b|"
    r"PDF[-\s]?BTP|Étanchéité du Nord|Etancheite du Nord|Doumer|Cambon|Chardin|"
    r"100\s*%\s*finançable|financement garanti",
    re.I,
)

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
    ("· Étanchéité du Nord ·", "· étanchéité ·"),
    ("ÉTANCHÉITÉ DU NORD", "une entreprise d'étanchéité"),
    ("Étanchéité du Nord", "une entreprise d'étanchéité"),
    ("Etanchéité du Nord", "une entreprise d'étanchéité"),
    ("Bibliothèque de skills ETDN", "Bibliothèque de skills métier"),
    ("Importer la bibliothèque ETDN", "Importer la bibliothèque métier"),
    ("bibliothèque ETDN", "bibliothèque métier"),
    ("Bibliothèque ETDN", "Bibliothèque métier"),
    ("Compte ETDN", "Compte entreprise"),
    ("Règle ETDN", "Règle entreprise"),
    ("Exemple ETDN", "Exemple métier"),
    ("Livret ETDN", "Livret étanchéité"),
    ("skills ETDN", "skills métier"),
    ("Skills ETDN", "Skills métier"),
    ("skill « ETDN »", "skill métier"),
    ("skill « ETDN", "skill métier"),
    ("cr-chantier-etdn", "cr-chantier"),
    ("cr-chantier-ETDN", "cr-chantier"),
    ("ETDN", "étanchéité"),
    ("etdn", "etancheite"),
    ("EDN", "étanchéité"),
    ("cr-chantier-étanchéité", "cr-chantier"),
    ("cr-chantier-etancheite", "cr-chantier"),
    ("Groupe BALAS + CCR", "entreprises d'étanchéité"),
    ("Champagne Construction Rénovation", "entreprise partenaire"),
    ("BALAS SAS", "entreprise d'étanchéité"),
    ("locaux BALAS", "locaux de l'entreprise"),
    ("Locaux BALAS", "Locaux de l'entreprise"),
    ("Groupe BALAS", "entreprises d'étanchéité"),
    ("BALAS", "entreprise d'étanchéité"),
    ("Cabinet ASCCO", "cabinet MOE"),
    ("Cabinet\nASCCO", "cabinet MOE"),
    ("Bibliotheque_skills_ASCCO", "Bibliotheque_skills_moe"),
    ("Base_prompts_optimises_ASCCO", "Base_prompts_optimises_moe"),
    ("Fiche_memo_Claude_ASCCO", "Fiche_memo_Claude_moe"),
    ("Base_prompts_skills_ASCCO", "Base_prompts_skills_moe"),
    ("ascco-moe", "moe-agencement"),
    ("ASCCO — La Poste", "dossier client"),
    ("projet « ASCCO »", "projet « MOE »"),
    ("ASCCO", "MOE"),
    ("ascco", "moe"),
    ("MOE MOE", "MOE"),
    ("plug-in « MOE MOE »", "plug-in MOE"),
    ("Claude Team CAPRON", "Claude Team de l'entreprise"),
    ("au ton CAPRON", "au ton de l'entreprise"),
    ("skills CAPRON", "skills métier"),
    ("Skills CAPRON", "Skills métier"),
    ("skill CAPRON", "skill métier"),
    ("Skill CAPRON", "Skill métier"),
    ("skill « CAPRON »", "skill métier"),
    ("skill « CAPRON", "skill métier"),
    ("documents types CAPRON", "documents types de l'entreprise"),
    ("cas prioritaires CAPRON", "cas prioritaires de l'entreprise"),
    ("document CAPRON", "document de l'entreprise"),
    ("un document CAPRON", "un document de l'entreprise"),
    ("CAPRON n'y", "elle n'y"),
    ("cr-chantier-capron", "cr-chantier"),
    ("cr-chantier-CAPRON", "cr-chantier"),
    ("actions-cr-capron", "actions-cr"),
    ("actions-cr-CAPRON", "actions-cr"),
    ("ateliers skills CAPRON", "ateliers skills métier"),
    ("par CAPRON", "par l'entreprise"),
    ("chez CAPRON", "dans l'entreprise"),
    ("Chez CAPRON — gros œuvre & maçonnerie depuis 1945, 75 collaborateurs, Paris & Île-de-France", "Entreprise de maçonnerie — gros œuvre, Île-de-France"),
    ("concerne CAPRON", "concerne l'entreprise"),
    ("connaisse CAPRON", "connaisse l'entreprise"),
    ("documents CAPRON", "documents de l'entreprise"),
    ("documents de CAPRON", "documents de l'entreprise"),
    ("chez CAPRON", "dans l'entreprise de maçonnerie"),
    ("Chez CAPRON", "Dans l'entreprise de maçonnerie"),
    ("chez Entreprise CAPRON", "dans l'entreprise de maçonnerie"),
    ("données de CAPRON", "données de l'entreprise"),
    ("compte CAPRON", "compte de l'entreprise"),
    ("Compte CAPRON", "Compte de l'entreprise"),
    ("licence CAPRON", "licence de l'entreprise"),
    ("serveur CAPRON", "serveur de l'entreprise"),
    ("prompts CAPRON", "prompts de l'entreprise"),
    ("référent IA de CAPRON", "référent IA de l'entreprise"),
    ("Position de CAPRON", "Position de l'entreprise"),
    ("engage CAPRON", "engage l'entreprise"),
    ("celui de CAPRON", "celui de l'entreprise"),
    ("de CAPRON", "de l'entreprise"),
    ("à CAPRON", "à l'entreprise"),
    ("d'Entreprise CAPRON", "de l'entreprise de maçonnerie"),
    ("ENTREPRISE CAPRON", "entreprise de maçonnerie"),
    ("Entreprise CAPRON", "Entreprise de maçonnerie"),
    ("entreprise-capron.fr", "exemple.invalid"),
    ("Skills-CAPRON", "Skills-maconnerie"),
    ("logo-capron.png", "logo-metier.png"),
    ("logo-maconnerie.png", "logo-metier.png"),
    ("CAPRON", "l'entreprise"),
    ("Capron", "l'entreprise"),
    ("capron", "entreprise"),
    ("Édouard DURIER", "dirigeant"),
    ("Édouard Durier", "dirigeant"),
    ("Edouard DURIER", "dirigeant"),
    ("Edouard Durier", "dirigeant"),
    ("785 447 723 00020", "[SIRET anonymisé]"),
    ("785447723", "[SIREN anonymisé]"),
    ("FR72 785 447 723", "[TVA anonymisée]"),
    ("FR72785447723", "[TVA anonymisée]"),
    ("1 004 600 €", "[capital anonymisé]"),
    ("1 004 600", "[capital anonymisé]"),
    ("RCS Évry", "RCS anonymisé"),
    ("RCS EVRY", "RCS anonymisé"),
    ("17, rue Marius Hué - BP 85 - 91370 Verrières-le-Buisson", "locaux client, Île-de-France"),
    ("17, RUE MARIUS-HUÉ - B.P. 85 - 91371 VERRIÈRES-LE-BUISSON CEDEX", "locaux client, Île-de-France"),
    ("17, locaux client, BP 85, 91370 Île-de-France", "locaux client, Île-de-France"),
    ("17-19 locaux client, 91370 Île-de-France", "locaux client, Île-de-France"),
    ("BP 85, 91370", "Île-de-France"),
    ("B.P. 85 - 91371", "Île-de-France"),
    ("BP 85", ""),
    ("B.P. 85", ""),
    ("RCS ÉVRY", "RCS anonymisé"),
    ("RCS EVRY", "RCS anonymisé"),
    (" ÉVRY", ""),
    ("FR72[SIREN anonymisé]", "[TVA anonymisée]"),
    ("Île-de-France ÎLE-DE-FRANCE", "Île-de-France"),
    ("Île-de-France Île-de-France", "Île-de-France"),
    ("VERRIÈRES-LE-BUISSON", "ÎLE-DE-FRANCE"),
    ("VERRIERES-LE-BUISSON", "ÎLE-DE-FRANCE"),
    ("91370", "Île-de-France"),
    ("91371", "Île-de-France"),
    ("skill l'entreprise", "skill métier"),
    ("Skill l'entreprise", "Skill métier"),
    ("skills l'entreprise", "skills métier"),
    ("Skills l'entreprise", "Skills métier"),
    ("documents types l'entreprise", "documents types de l'entreprise"),
    ("types l'entreprise", "types de l'entreprise"),
    ("document l'entreprise", "document de l'entreprise"),
    ("documents l'entreprise", "documents de l'entreprise"),
    ("Entreprise Entreprise de maçonnerie", "Entreprise de maçonnerie"),
    ("chez maçonnerie", "dans l'entreprise de maçonnerie"),
    ("Chez maçonnerie", "Dans l'entreprise de maçonnerie"),
    ("Pour maçonnerie uniquement", "Pour l'entreprise de maçonnerie uniquement"),
    ("BET structure SCYNA 4", "BET structure exemple"),
    ("SCYNA 4", "BET exemple"),
    ("SCYNA", "BET exemple"),
    ("affaire 19050K", "affaire exemple"),
    ("19050K", "AFFAIRE-EXEMPLE"),
    ("Bibliotheque_skills_Gecape", "Bibliotheque_skills_etancheite"),
    ("Trame_metre_etancheite_GECAPE", "Trame_metre_etancheite"),
    ("charte_gecape", "charte_interne"),
    ("logo_gecape", "logo_a_retirer"),
    ("assets/logo_a_retirer.png", "aucun logo client"),
    ("logo_a_retirer.png", "logo-metier.png"),
    ("120 avenue des Déportés, 60600 Clermont", "locaux client, Île-de-France"),
    ("120, avenue des Déportés, 60600 Clermont", "locaux client, Île-de-France"),
    ("120 av. des Déportés, 60600 Clermont", "locaux client, Île-de-France"),
    ("avenue des Déportés", "locaux client"),
    ("av. des Déportés", "locaux client"),
    ("60600 Clermont", "Île-de-France"),
    ("RCS Beauvais 308 647 007", "RCS anonymisé"),
    ("308 647 007", "[identifiant anonymisé]"),
    ("FR82 308 647 007", "[TVA anonymisée]"),
    ("FR82308647007", "[TVA anonymisée]"),
    ("SAS au capital de 160 000 €", "SAS"),
    ("capital de 160 000 €", "capital anonymisé"),
    ("À VALIDER PAR étanchéité", "À VALIDER PAR L'ENTREPRISE"),
    ("administrateur GÉCAPE", "administrateur"),
    ("administrateur Gécape", "administrateur"),
    ("administrateur GECAPE", "administrateur"),
    ("Administrateur Gécape", "Administrateur"),
    ("Skill à utiliser : Gécape", "Skill à utiliser : métier"),
    ("GÉCAPE (Groupe Doumer)", "une entreprise d'étanchéité"),
    ("Gécape (Groupe Doumer)", "une entreprise d'étanchéité"),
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
    ("PDF-BTP", "admin. chantier"),
    ("PDF BTP", "admin. chantier"),
    ("pdf-btp", "admin-chantier"),
    ("pdfbtp-", "admin-"),
    ("pdfbtp", "admin-chantier"),
    ("PDFBTP", "admin-chantier"),
    ("IFRBTP77", "formation initiale BTP"),
    ("IFRBTP 77", "formation initiale BTP"),
    ("IFRBTP", "formation initiale BTP"),
    ("Session ARFAB du 28/09/2026", "session collective du 28/09/2026"),
    ("Session ARFAB 28/09/2026", "session collective 28/09/2026"),
    ("Session ARFAB", "session collective"),
    ("ARFAB", "session collective"),
    ("Artisans du Bâtiment", "TPE du bâtiment"),
    ("artisans du bâtiment", "TPE du bâtiment"),
    ("Artisans du bâtiment", "TPE du bâtiment"),
    ("PROMPT TYPE — ARTISAN DU BÂTIMENT", "PROMPT TYPE — TPE DU BÂTIMENT"),
    ("PROMPT TYPE - ARTISAN DU BÂTIMENT", "PROMPT TYPE — TPE DU BÂTIMENT"),
    ("artisan du bâtiment", "dirigeant de TPE du bâtiment"),
    ("Artisan du bâtiment", "Dirigeant de TPE du bâtiment"),
    ("ARTISAN DU BÂTIMENT", "TPE DU BÂTIMENT"),
    ("Artisan / chef d'entreprise", "Dirigeant / chef d'entreprise"),
    ("artisans du BTP", "professionnels du BTP"),
    ("Artisans du BTP", "Professionnels du BTP"),
    ("UMB-FFB", "métiers du bois"),
    ("Union des Métiers du Bois UMB-FFB", "métiers du bois"),
    ("laureolivie@yahoo.fr", "contact@laureolivie.fr"),
    ("entreprise d'étanchéité (étanchéité)", "entreprise d'étanchéité"),
    ("chez entreprise d'étanchéité (étanchéité), entreprise d'étanchéité", "dans une entreprise d'étanchéité"),
    ("chez  entreprise d'étanchéité", "dans une entreprise d'étanchéité"),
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
    ("17-19 rue Marius Hué, 91370 Verrières-le-Buisson", "locaux client, Île-de-France"),
    ("17-19 rue Marius Hué", "locaux client"),
    ("17/19 rue Marius Hué", "locaux client"),
    ("rue Marius Hué", "locaux client"),
    ("Île-de-France Île-de-France", "Île-de-France"),
    ("Verrières-le-Buisson (91)", "Île-de-France"),
    ("Verrières-le-Buisson", "Île-de-France"),
    ("Fait à Île-de-France", "Fait à [lieu]"),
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
    ("Formation intra-entreprise", "Formation intra"),
    ("formation intra-entreprise", "formation intra"),
    ("Présentiel / distanciel", "Présentiel"),
    ("présentiel / distanciel", "présentiel"),
    ("Présentiel/distanciel", "Présentiel"),
    ("Finançable Constructys", "Constructys selon éligibilité"),
    ("Inter ou intra-entreprise", "Session collective ou intra"),
    ("inter ou intra-entreprise", "session collective ou intra"),
    ("Inter ou intra", "Session collective ou intra"),
    ("Dammarie-les-Lys", "Île-de-France"),
    ("Dammarie-les-lys", "Île-de-France"),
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

SKIP_INNER_NAMES = re.compile(
    r"logo[_-]?(gecape|ascco|capron|maconnerie|metier)|logo_a_retirer|logo[-_].+\.(png|jpe?g|webp|svg)$",
    re.I,
)
TEXT_INNER_EXTS = {
    ".md",
    ".txt",
    ".json",
    ".yml",
    ".yaml",
    ".xml",
    ".html",
    ".css",
    ".py",
    ".js",
    ".csv",
    ".sh",
}
SHORT_PDF_TOKENS = {"EDN", "ETDN", "ASCCO", "CCR", "BALAS", "CAPRON", "EDN"}
EMAIL_RE = re.compile(r"\b[A-Z0-9._%+-]+@(?!laureolivie\.fr\b)[A-Z0-9.-]+\.[A-Z]{2,}\b", re.I)
PHONE_KEEP = "06 95 66 18 18"
PHONE_RE = re.compile(r"(?:\+33|0)\s*[1-9](?:[\s.\-]?\d{2}){4}")
AUDIT_RE = re.compile(
    r"ASCCO|CAPRON|Capron|Gécape|Gecape|GECAPE|PROMOTECH|Promotech|PDF[-\s]?BTP|IFRBTP|"
    r"Étanchéité du Nord|BALAS|yahoo\.fr|905 244 281 00010|Guyancourt|GERESO|Lefebvre|UMB-FFB|"
    r"Verrières-le-Buisson|Issy-les-Moulineaux|Bailly-Romainvilliers|Cambon|"
    r"1 592|4,85|etancheite\.com|chaussée Jules|ancienne conductrice|La Poste|"
    r"TVA non applicable|800 € HT|1 200 € HT|1 600 € HT|professionnels formés|"
    r"session inter|présentiel ou à distance|\bCopilot\b|\bCCR\b|yahoo|"
    r"Pierre Étoile|Hôtel de Varenne|Le Bourget|\bRomain\b|\bCatherine\b|\bMélody\b|\bNolan\b|\bMatéo\b|"
    r"\bETDN\b|\bEDN\b|depuis 1945|75 collaborateurs|"
    r"DURIER|785\s*447|308\s*647|91370|91371|Déportés|60600\s*Clermont|"
    r"1 004 600|160 000 €|logo[-_]?capron|logo_a_retirer|\bARFAB\b|\bSCYNA\b|19050K|"
    r"MOE MOE",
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
    (re.compile(r"\bcapron\b", re.I), "l'entreprise"),
    (re.compile(r"\bascco\b", re.I), "MOE"),
    (re.compile(r"\bpromotech\b", re.I), "MOEX"),
    (re.compile(r"pdf[-\s]?btp", re.I), "admin. chantier"),
    (re.compile(r"pdfbtp-?", re.I), "admin-"),
    (re.compile(r"ifrbtp\s*77", re.I), "formation initiale BTP"),
    (re.compile(r"\bbalas\b", re.I), "entreprise d'étanchéité"),
    (re.compile(r"\bcambon\b", re.I), "chantier exemple"),
    (re.compile(r"\bchardin\b", re.I), "chantier exemple"),
    (re.compile(r"\bccr\b", re.I), "entreprise partenaire"),
    (re.compile(r"\bcopilot\b", re.I), "Claude"),
    (re.compile(r"\betdn\b", re.I), "étanchéité"),
    (re.compile(r"\bedn\b", re.I), "étanchéité"),
    (re.compile(r"verri[eè]res(?:-le-buisson)?", re.I), "Île-de-France"),
    (re.compile(r"marius[- ]hu[ée]", re.I), "locaux client"),
    (re.compile(r"[ée]douard\s+durier", re.I), "dirigeant"),
    (re.compile(r"\barfab\b", re.I), "session collective"),
    (re.compile(r"\bscyna\b", re.I), "BET exemple"),
    (re.compile(r"d[ée]port[ée]s", re.I), "locaux client"),
    (re.compile(r"785\s*447\s*723(?:\s*00020)?"), "[identifiant anonymisé]"),
    (re.compile(r"308\s*647\s*007"), "[identifiant anonymisé]"),
    (re.compile(r"\b9137[01]\b"), "Île-de-France"),
    (re.compile(r"\b60600\b"), "Île-de-France"),
]

KIT_REPLACEMENTS: dict[str, list[tuple[str, str]]] = {
    "btp-tce": [
        ("Formation IA — PDF-BTP", "Formation IA — BTP TCE"),
        ("Formation IA — PDF BTP", "Formation IA — BTP TCE"),
        ("VOS documents PDF-BTP", "VOS documents métier"),
        ("vos documents PDF-BTP", "vos documents métier"),
        ("documents PDF-BTP", "documents métier"),
        ("PDF-BTP", "métier"),
        ("PDF BTP", "métier"),
        ("pdf-btp", "btp-tce"),
        ("PDFBTP", "BTP-TCE"),
        ("pdfbtp", "btp-tce"),
    ],
}

LAURE_OCR_RE = re.compile(r"laure|olivi[eé]|\bofc\b", re.I)
OCR_READY: bool | None = None


def replacements_for_kit() -> list[tuple[str, str]]:
    extra = KIT_REPLACEMENTS.get(ACTIVE_KIT or "", [])
    return extra + REPLACEMENTS


def casefold_for_kit() -> list[tuple[re.Pattern[str], str]]:
    if ACTIVE_KIT != "btp-tce":
        return CASEFOLD_TOKENS
    rewritten: list[tuple[re.Pattern[str], str]] = []
    for pattern, dst in CASEFOLD_TOKENS:
        if pattern.pattern.startswith("pdf"):
            rewritten.append((pattern, "btp-tce" if dst.endswith("-") or dst.startswith("admin-") else "métier"))
        else:
            rewritten.append((pattern, dst))
    return rewritten


def apply_replacements(text: str) -> str:
    if not text:
        return text
    for src, dst in replacements_for_kit():
        text = text.replace(src, dst)
    for pattern, dst in casefold_for_kit():
        text = pattern.sub(dst, text)
    text = EMAIL_RE.sub("[email anonymisé]", text)

    def _phone(match: re.Match[str]) -> str:
        raw = re.sub(r"\s+", " ", match.group(0)).strip()
        digits = re.sub(r"\D", "", raw)
        if digits.endswith("695661818"):
            return PHONE_KEEP
        return "[téléphone anonymisé]"

    text = PHONE_RE.sub(_phone, text)
    text = text.replace("Entreprise Entreprise", "Entreprise")
    text = text.replace("MOE MOE", "MOE")
    text = text.replace("entreprise d'étanchéité (étanchéité)", "entreprise d'étanchéité")
    text = text.replace("Île-de-France ÎLE-DE-FRANCE", "Île-de-France")
    text = text.replace("Île-de-France Île-de-France", "Île-de-France")
    text = text.replace(" -  - ", " — ")
    text = re.sub(r"chez\s+maçonnerie", "dans l'entreprise de maçonnerie", text, flags=re.I)
    return text


def anonymize_filename(name: str) -> str:
    stem = Path(name).stem
    ext = Path(name).suffix
    cleaned = apply_replacements(stem)
    cleaned = slugify(cleaned)
    return f"{cleaned}{ext.lower()}"


def anonymize_inner_filename(name: str) -> str:
    cleaned = apply_replacements(name).strip()
    cleaned = cleaned.replace(" ", "-")
    return cleaned or name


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


CLIENT_PAGE_RE = re.compile(
    r"CAPRON|ASCCO|G[ée]cape|GECAPE|PROMOTECH|IFRBTP|BALAS|\bETDN\b|\bEDN\b|PDF[-\s]?BTP|"
    r"Étanchéité du Nord|Doumer|Cambon|Chardin",
    re.I,
)

PDF_INSERT_DST = {
    "cabinet de maîtrise d'œuvre": "cabinet MOE",
    "Cabinet de maîtrise d'œuvre": "cabinet MOE",
    "dans l'entreprise de maçonnerie": "en entreprise",
    "Dans l'entreprise de maçonnerie": "en entreprise",
    "Claude Team de l'entreprise": "Claude Team",
    "Bibliothèque de skills étanchéité": "skills étanchéité",
    "formation initiale BTP": "BTP TCE",
}


def page_has_client_markers(page: fitz.Page) -> bool:
    text, _tokens = page_corpus(page)
    return bool(text and CLIENT_PAGE_RE.search(text))


def _pix_rgb(pix: fitz.Pixmap, x: float, y: float) -> tuple[float, float, float]:
    px = min(max(int(x), 0), pix.width - 1)
    py = min(max(int(y), 0), pix.height - 1)
    idx = (py * pix.width + px) * pix.n
    return (pix.samples[idx] / 255, pix.samples[idx + 1] / 255, pix.samples[idx + 2] / 255)


def _median_color(colors: list[tuple[float, float, float]]) -> tuple[float, float, float]:
    colors = sorted(colors, key=lambda c: 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2])
    return colors[len(colors) // 2]


def page_background_color(pix: fitz.Pixmap) -> tuple[float, float, float]:
    return _median_color(
        [
            _pix_rgb(pix, 8, 8),
            _pix_rgb(pix, pix.width - 9, 8),
            _pix_rgb(pix, 8, pix.height - 9),
            _pix_rgb(pix, pix.width - 9, pix.height - 9),
        ]
    )


def sample_fill_color(pix: fitz.Pixmap, rect: fitz.Rect) -> tuple[float, float, float]:
    points = [
        (rect.x0 - 8, (rect.y0 + rect.y1) / 2),
        (rect.x1 + 8, (rect.y0 + rect.y1) / 2),
        ((rect.x0 + rect.x1) / 2, rect.y0 - 8),
        ((rect.x0 + rect.x1) / 2, rect.y1 + 8),
        (rect.x0 - 8, rect.y0 - 8),
        (rect.x1 + 8, rect.y1 + 8),
    ]
    return _median_color([_pix_rgb(pix, x, y) for x, y in points])


def contrast_text_color(fill: tuple[float, float, float]) -> tuple[float, float, float]:
    lum = 0.2126 * fill[0] + 0.7152 * fill[1] + 0.0722 * fill[2]
    return (1, 1, 1) if lum < 0.55 else (0.1, 0.12, 0.18)


PDF_INSERT_TIGHT = {
    "admin. chantier": "chantier",
    "une entreprise d'étanchéité": "l'entreprise",
    "entreprise d'étanchéité": "l'entreprise",
    "Une entreprise d'étanchéité": "L'entreprise",
    "entreprise de maçonnerie": "maçonnerie",
    "Entreprise de maçonnerie": "maçonnerie",
    "TPE du bâtiment": "TPE bâtiment",
}


def pdf_insert_label(dst: str, max_width: float | None = None, size: float | None = None) -> str:
    label = PDF_INSERT_DST.get(dst, dst)
    if ACTIVE_KIT == "maconnerie" and dst in {"l'entreprise", "L'entreprise"} and (size or 0) >= 22:
        label = "maçonnerie"
    if max_width and size:
        fontfile = unicode_fontfile()
        font = fitz.Font(fontfile=fontfile) if fontfile else fitz.Font("helv")
        if font.text_length(label, size) > max_width:
            label = PDF_INSERT_TIGHT.get(label, PDF_INSERT_TIGHT.get(dst, label))
        if font.text_length(label, size) > max_width and label.lower() in {
            "l'entreprise",
            "une entreprise d'étanchéité",
            "entreprise d'étanchéité",
        }:
            label = "métier"
    return label


def _rgb_from_span_color(color) -> tuple[float, float, float]:
    if isinstance(color, int):
        return ((color >> 16) & 255) / 255, ((color >> 8) & 255) / 255, (color & 255) / 255
    if isinstance(color, (tuple, list)) and len(color) >= 3:
        vals = [float(c) for c in color[:3]]
        if max(vals) > 1:
            return vals[0] / 255, vals[1] / 255, vals[2] / 255
        return vals[0], vals[1], vals[2]
    return (0.1, 0.12, 0.18)


def _rel_luminance(color: tuple[float, float, float]) -> float:
    return 0.2126 * color[0] + 0.7152 * color[1] + 0.0722 * color[2]


def contrast_ratio(a: tuple[float, float, float], b: tuple[float, float, float]) -> float:
    lighter, darker = sorted((_rel_luminance(a), _rel_luminance(b)), reverse=True)
    return (lighter + 0.05) / (darker + 0.05)


def fit_fontsize(
    text: str,
    rect: fitz.Rect,
    preferred: float | None = None,
    max_width: float | None = None,
) -> float:
    size = preferred if preferred else max(8.0, min(16.0, rect.height * 0.82))
    fontfile = unicode_fontfile()
    font = fitz.Font(fontfile=fontfile) if fontfile else fitz.Font("helv")
    constrained = bool(max_width and max_width <= rect.width + 28)
    if constrained:
        floor = 6.4 if (preferred or size) < 16 else max(11.0, (preferred or size) * 0.62)
    else:
        floor = 7.5 if (preferred or size) < 9 else max(8.5, size * 0.82)
    limit = max_width if max_width else max(rect.width + 18, rect.width * 1.35)
    limit = max(limit, 8)
    while size > floor and font.text_length(text, size) > limit:
        size -= 0.3
    return size


def replacement_max_width(rect: fitz.Rect, tokens: list[tuple[int, int, fitz.Rect]], page: fitz.Page) -> float:
    mid = (rect.y0 + rect.y1) / 2
    next_x = None
    for _a, _b, box in tokens:
        if box.x0 < rect.x1 - 0.8:
            continue
        if abs(((box.y0 + box.y1) / 2) - mid) > 10:
            continue
        next_x = box.x0 if next_x is None else min(next_x, box.x0)
    if next_x is not None:
        return max(rect.width, next_x - rect.x0 - 6)
    return max(rect.width, page.rect.width - rect.x0 - 16)


def page_span_styles(page: fitz.Page) -> list[dict]:
    styles: list[dict] = []
    raw = page.get_text("rawdict")
    for block in raw.get("blocks", []):
        if block.get("type") != 0:
            continue
        for line in block.get("lines", []):
            for span in line.get("spans", []):
                styles.append(span)
    return styles


def style_for_rect(styles: list[dict], rect: fitz.Rect) -> dict | None:
    best = None
    best_area = 0.0
    for span in styles:
        sr = fitz.Rect(span["bbox"])
        inter = sr & rect
        if inter.is_empty:
            continue
        area = abs(inter)
        if area > best_area:
            best_area = area
            best = span
    return best


def ensure_ocr_bin() -> Path | None:
    global OCR_READY
    if OCR_READY is False:
        return None
    if OCR_BIN.exists():
        OCR_READY = True
        return OCR_BIN
    if not OCR_SWIFT.exists():
        OCR_READY = False
        return None
    try:
        subprocess.run(
            ["swiftc", "-O", "-o", str(OCR_BIN), str(OCR_SWIFT)],
            check=True,
            capture_output=True,
            text=True,
        )
    except Exception as exc:
        print(f"OCR indisponible : {exc}")
        OCR_READY = False
        return None
    OCR_READY = OCR_BIN.exists()
    return OCR_BIN if OCR_READY else None


def _ocr_image(path: Path) -> list[tuple[str, float, float, float, float]]:
    binary = ensure_ocr_bin()
    if not binary:
        return []
    try:
        proc = subprocess.run(
            [str(binary), str(path)],
            check=False,
            capture_output=True,
            text=True,
            timeout=40,
        )
    except Exception:
        return []
    if proc.returncode != 0:
        return []
    rows: list[tuple[str, float, float, float, float]] = []
    for raw in proc.stdout.splitlines():
        parts = raw.split("\t")
        if len(parts) != 5:
            continue
        try:
            rows.append((parts[0], float(parts[1]), float(parts[2]), float(parts[3]), float(parts[4])))
        except ValueError:
            continue
    return rows


def _norm_box_to_rect(page: fitz.Page, x: float, y: float, w: float, h: float, clip: fitz.Rect | None = None) -> fitz.Rect:
    box = clip or page.rect
    rx0 = box.x0 + x * box.width
    rw = w * box.width
    rh = h * box.height
    ry0 = box.y0 + (1.0 - y - h) * box.height
    return fitz.Rect(rx0, ry0, rx0 + rw, ry0 + rh)


def ocr_page_lines(page: fitz.Page, scale: float = 1.5) -> list[tuple[str, fitz.Rect]]:
    if not page.get_images() or not ensure_ocr_bin():
        return []
    pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
    handle = tempfile.NamedTemporaryFile(suffix=".png", delete=False)
    path = Path(handle.name)
    handle.close()
    try:
        pix.save(str(path))
        lines = []
        for text, x, y, w, h in _ocr_image(path):
            lines.append((text, _norm_box_to_rect(page, x, y, w, h)))
        return lines
    finally:
        path.unlink(missing_ok=True)


def ocr_clip_text(page: fitz.Page, rect: fitz.Rect) -> str:
    if not ensure_ocr_bin():
        return ""
    clip = fitz.Rect(rect)
    clip.x0 = max(page.rect.x0, clip.x0 - 2)
    clip.y0 = max(page.rect.y0, clip.y0 - 2)
    clip.x1 = min(page.rect.x1, clip.x1 + 2)
    clip.y1 = min(page.rect.y1, clip.y1 + 2)
    if clip.is_empty or clip.width < 8 or clip.height < 8:
        return ""
    pix = page.get_pixmap(matrix=fitz.Matrix(3, 3), clip=clip, alpha=False)
    handle = tempfile.NamedTemporaryFile(suffix=".png", delete=False)
    path = Path(handle.name)
    handle.close()
    try:
        pix.save(str(path))
        return " ".join(text for text, *_rest in _ocr_image(path))
    finally:
        path.unlink(missing_ok=True)


def ocr_text_in_rect(lines: list[tuple[str, fitz.Rect]], rect: fitz.Rect) -> str:
    bits = [text for text, box in lines if not (box & rect).is_empty]
    return " ".join(bits)


def ocr_client_rects(
    lines: list[tuple[str, fitz.Rect]],
    logo_rects: list[fitz.Rect],
    tokens: list[tuple[int, int, fitz.Rect]] | None = None,
) -> list[fitz.Rect]:
    hits: list[fitz.Rect] = []
    tokens = tokens or []
    for text, box in lines:
        if not OCR_CLIENT_RE.search(text):
            continue
        if any(abs(box & logo) > 0.35 * (abs(box) or 1) for logo in logo_rects):
            continue
        if any(not (box & token).is_empty for _a, _b, token in tokens):
            continue
        pad_y = max(6.0, box.height * 0.85)
        hits.append(fitz.Rect(box.x0 - 4, box.y0 - pad_y, box.x1 + 4, box.y1 + pad_y))
    return hits


def client_logo_rects(page: fitz.Page, ocr_lines: list[tuple[str, fitz.Rect]] | None = None) -> list[fitz.Rect]:
    ocr_lines = ocr_lines or []
    rects: list[fitz.Rect] = []
    width = page.rect.width
    markers = page_has_client_markers(page)
    for info in page.get_images(full=True):
        xref = info[0]
        for rect in page.get_image_rects(xref):
            square = abs(rect.width - rect.height) < 22
            ofc_like = square and rect.y0 < 140 and 28 <= rect.width <= 110
            if ofc_like:
                continue
            header = rect.y0 < 100 and rect.height < 120 and rect.width < 260
            seen = ocr_text_in_rect(ocr_lines, rect)
            if header and not OCR_CLIENT_RE.search(seen):
                clip_text = ocr_clip_text(page, rect)
                if clip_text:
                    seen = f"{seen} {clip_text}".strip()
            if LAURE_OCR_RE.search(seen) and not OCR_CLIENT_RE.search(seen):
                continue
            client_ocr = bool(OCR_CLIENT_RE.search(seen))
            right_logo = (
                rect.x0 > width * 0.62
                and rect.y0 < 80
                and 36 <= rect.width < 180
                and 28 <= rect.height < 110
            )
            if client_ocr and header:
                rects.append(fitz.Rect(rect))
            elif markers and right_logo and not LAURE_OCR_RE.search(seen):
                rects.append(fitz.Rect(rect))
    frames: list[fitz.Rect] = []
    for drawing in page.get_drawings():
        fill = drawing.get("fill")
        box = drawing.get("rect")
        if not fill or not box or min(fill) < 0.95:
            continue
        frame = fitz.Rect(box)
        if frame.width > page.rect.width * 0.35 or frame.height > page.rect.height * 0.35:
            continue
        if any((frame & (logo + (-14, -14, 14, 14))).is_empty is False for logo in rects):
            frames.append(frame)
    merged: list[fitz.Rect] = []
    for rect in rects + frames:
        hit = next((i for i, prev in enumerate(merged) if not (rect & prev).is_empty), None)
        if hit is None:
            merged.append(fitz.Rect(rect))
        else:
            merged[hit] |= rect
    page_area = abs(page.rect) or 1
    padded = []
    for rect in merged:
        if abs(rect) >= 0.12 * page_area:
            continue
        padded.append(fitz.Rect(rect.x0 - 2, rect.y0 - 2, rect.x1 + 2, rect.y1 + 2))
    return padded


def collect_pdf_annots(page: fitz.Page) -> list[tuple[fitz.Rect, str]]:
    text, tokens = page_corpus(page)
    if not text:
        return []
    found: list[tuple[int, fitz.Rect, str]] = []
    needles = sorted(
        [(src, dst if dst else " ") for src, dst in replacements_for_kit() if src],
        key=lambda item: len(item[0]),
        reverse=True,
    )
    for src, dst in needles:
        pattern = re.escape(src)
        if src.upper() in SHORT_PDF_TOKENS or len(src) <= 4:
            pattern = rf"\b{pattern}\b"
        for match in re.finditer(pattern, text, flags=re.I):
            rect = span_rect(tokens, match.start(), match.end())
            if not rect:
                continue
            line_boxes = []
            for a, b, box in tokens:
                if b <= match.start() or a >= match.end():
                    continue
                placed = False
                for group in line_boxes:
                    if abs(((group[0].y0 + group[0].y1) / 2) - ((box.y0 + box.y1) / 2)) <= 6:
                        group.append(box)
                        placed = True
                        break
                if not placed:
                    line_boxes.append([box])
            if len(line_boxes) <= 1:
                found.append((len(src), rect, dst))
                continue
            # Aiguille multi-lignes : remplacer sur la première ligne, effacer le reste du match.
            for index, group in enumerate(line_boxes):
                line_rect = fitz.Rect(group[0])
                for box in group[1:]:
                    line_rect |= box
                found.append((len(src), line_rect, dst if index == 0 else " "))
    for pattern, dst in casefold_for_kit():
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
        ocr_lines = ocr_page_lines(page)
        logo_rects = client_logo_rects(page, ocr_lines)
        _corpus, tokens = page_corpus(page)
        ocr_rects = ocr_client_rects(ocr_lines, logo_rects, tokens)
        pixel_rects = logo_rects + ocr_rects
        styles = page_span_styles(page) if annots else []
        pix = page.get_pixmap(matrix=fitz.Matrix(1, 1), alpha=False) if (annots or pixel_rects) else None
        page_bg = page_background_color(pix) if pix else (1, 1, 1)
        if pixel_rects:
            for rect in pixel_rects:
                fill = sample_fill_color(pix, rect) if pix else page_bg
                if contrast_ratio(fill, page_bg) > 1.8 and _rel_luminance(page_bg) < 0.55:
                    fill = page_bg
                page.add_redact_annot(rect, fill=fill)
            page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_PIXELS)
            pix_after = page.get_pixmap(matrix=fitz.Matrix(1, 1), alpha=False)
            for rect in pixel_rects:
                fill = sample_fill_color(pix_after, rect)
                if contrast_ratio(fill, page_bg) > 1.8 and _rel_luminance(page_bg) < 0.55:
                    fill = page_bg
                page.draw_rect(rect, color=fill, fill=fill, width=0, overlay=True)
            pix = page.get_pixmap(matrix=fitz.Matrix(1, 1), alpha=False)
        if page.get_images():
            # Seconde passe : l'OCR peut décaler les lignes dans les captures.
            ocr_lines = ocr_page_lines(page)
            leftover = ocr_client_rects(ocr_lines, [], tokens)
            if leftover:
                if pix is None:
                    pix = page.get_pixmap(matrix=fitz.Matrix(1, 1), alpha=False)
                    page_bg = page_background_color(pix)
                for rect in leftover:
                    fill = sample_fill_color(pix, rect) if pix else page_bg
                    page.add_redact_annot(rect, fill=fill)
                page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_PIXELS)
                pix_after = page.get_pixmap(matrix=fitz.Matrix(1, 1), alpha=False)
                for rect in leftover:
                    fill = sample_fill_color(pix_after, rect)
                    page.draw_rect(rect, color=fill, fill=fill, width=0, overlay=True)
                pix = page.get_pixmap(matrix=fitz.Matrix(1, 1), alpha=False)
            ocr_lines = ocr_page_lines(page, 2.5)
            leftover = ocr_client_rects(ocr_lines, [], tokens)
            if leftover:
                if pix is None:
                    pix = page.get_pixmap(matrix=fitz.Matrix(1, 1), alpha=False)
                    page_bg = page_background_color(pix)
                for rect in leftover:
                    fill = sample_fill_color(pix, rect) if pix else page_bg
                    page.add_redact_annot(rect, fill=fill)
                page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_PIXELS)
                pix_after = page.get_pixmap(matrix=fitz.Matrix(1, 1), alpha=False)
                for rect in leftover:
                    fill = sample_fill_color(pix_after, rect)
                    page.draw_rect(rect, color=fill, fill=fill, width=0, overlay=True)
                pix = page.get_pixmap(matrix=fitz.Matrix(1, 1), alpha=False)
        fills: list[tuple[fitz.Rect, str, tuple[float, float, float], dict | None]] = []
        for rect, dst in annots:
            fill = sample_fill_color(pix, rect) if pix else (1, 1, 1)
            page.add_redact_annot(rect, fill=fill)
            fills.append((rect, dst, fill, style_for_rect(styles, rect)))
        if annots:
            page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE)
            for rect, dst, fill, span in fills:
                preferred = float(span["size"]) if span and span.get("size") else None
                max_width = replacement_max_width(rect, tokens, page)
                label = pdf_insert_label(dst, max_width, preferred or 11)
                if not label.strip():
                    continue
                fontsize = fit_fontsize(label, rect, preferred, max_width)
                origin = span.get("origin") if span else None
                if origin:
                    baseline = (rect.x0, float(origin[1]))
                else:
                    baseline = (rect.x0, min(rect.y1 - 0.8, rect.y0 + fontsize))
                color = _rgb_from_span_color(span.get("color")) if span else contrast_text_color(fill)
                if contrast_ratio(color, fill) < 2.4:
                    color = contrast_text_color(fill)
                insert_kit_text(page, baseline, label, fontsize, color)
    toc = doc.get_toc()
    if toc:
        rewritten = []
        for entry in toc:
            item = list(entry)
            item[1] = apply_replacements(str(item[1]))
            rewritten.append(item)
        doc.set_toc(rewritten)
    meta = doc.metadata or {}
    try:
        doc.del_xml_metadata()
    except Exception:
        pass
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


def _anonymize_header_footer(hf) -> None:
    if hf is None:
        return
    for side in ("left", "center", "right"):
        part = getattr(hf, side, None)
        if part is not None and getattr(part, "text", None):
            part.text = apply_replacements(part.text)


def anonymize_office_xml(data: bytes) -> bytes:
    src = zipfile.ZipFile(io.BytesIO(data))
    xml_blob = []
    for info in src.infolist():
        if info.filename.endswith((".xml", ".rels", ".txt")):
            xml_blob.append(src.read(info).decode("utf-8", "replace"))
    joined = "\n".join(xml_blob)
    drop_media = bool(
        re.search(r"logo[_ -]?(gecape|capron|ascco|a_retirer)|Logo Gecape", joined, re.I)
    )
    out_buf = io.BytesIO()
    with zipfile.ZipFile(out_buf, "w", compression=zipfile.ZIP_DEFLATED) as dst:
        for info in src.infolist():
            name = info.filename
            if drop_media and ("/media/" in name or name.startswith("xl/media/") or name.startswith("word/media/")):
                continue
            raw = src.read(info)
            if name.endswith((".xml", ".rels", ".txt")):
                raw = apply_replacements(raw.decode("utf-8", "replace")).encode("utf-8")
            dst.writestr(name, raw)
    src.close()
    return out_buf.getvalue()


def anonymize_xlsx(data: bytes) -> bytes:
    wb = load_workbook(io.BytesIO(data))
    props = wb.properties
    for attr in ("title", "subject", "description", "keywords", "category", "lastModifiedBy"):
        val = getattr(props, attr, None)
        if isinstance(val, str) and val:
            setattr(props, attr, apply_replacements(val))
    props.creator = "OFC Création d'Entreprise"
    for ws in wb.worksheets:
        ws.title = apply_replacements(ws.title)[:31] or "Feuille"
        for row in ws.iter_rows():
            for cell in row:
                if isinstance(cell.value, str):
                    cell.value = apply_replacements(cell.value)
        for attr in ("oddHeader", "evenHeader", "firstHeader", "oddFooter", "evenFooter", "firstFooter"):
            _anonymize_header_footer(getattr(ws, attr, None))
    buf = io.BytesIO()
    wb.save(buf)
    return anonymize_office_xml(buf.getvalue())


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
    return anonymize_office_xml(buf.getvalue())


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
                    new_parts.append(anonymize_inner_filename(part))
                else:
                    new_parts.append(anonymize_inner_filename(part) or part)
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
            elif ext in TEXT_INNER_EXTS:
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
            chunks = [page.get_text("text") for page in doc]
            chunks.append(" | ".join(entry[1] for entry in doc.get_toc()))
            chunks.append(" ".join(str(v) for v in (doc.metadata or {}).values() if v))
            try:
                chunks.append(doc.get_xml_metadata() or "")
            except Exception:
                pass
            doc.close()
            return "\n".join(chunks)
        if ext in {".zip", ".plugin"}:
            chunks = [path.name]
            with zipfile.ZipFile(io.BytesIO(data)) as zf:
                chunks.append("\n".join(zf.namelist()))
                for info in zf.infolist():
                    inner = Path(info.filename)
                    suffix = inner.suffix.lower()
                    raw = zf.read(info)
                    if suffix in TEXT_INNER_EXTS:
                        chunks.append(raw.decode("utf-8", "replace"))
                    elif suffix in {".pdf", ".docx", ".xlsx", ".zip", ".plugin"}:
                        chunks.append(extract_audit_text(inner, raw))
            return "\n".join(chunks)
        if ext == ".xlsx":
            wb = load_workbook(io.BytesIO(data), data_only=True)
            vals = []
            for ws in wb.worksheets:
                vals.append(ws.title)
                for row in ws.iter_rows(values_only=True):
                    vals.append(" ".join("" if c is None else str(c) for c in row))
                for attr in ("oddHeader", "evenHeader", "firstHeader", "oddFooter", "evenFooter", "firstFooter"):
                    hf = getattr(ws, attr, None)
                    if not hf:
                        continue
                    for side in ("left", "center", "right"):
                        part = getattr(hf, side, None)
                        if part is not None and getattr(part, "text", None):
                            vals.append(part.text)
            with zipfile.ZipFile(io.BytesIO(data)) as zf:
                for name in zf.namelist():
                    if name.endswith((".xml", ".rels")):
                        vals.append(zf.read(name).decode("utf-8", "replace"))
            return "\n".join(vals)
        if ext == ".docx":
            d = Document(io.BytesIO(data))
            chunks = [p.text for p in d.paragraphs]
            for table in d.tables:
                for row in table.rows:
                    chunks.append(" ".join(cell.text for cell in row.cells))
            for section in d.sections:
                chunks.extend(p.text for p in section.header.paragraphs)
                chunks.extend(p.text for p in section.footer.paragraphs)
            with zipfile.ZipFile(io.BytesIO(data)) as zf:
                for name in zf.namelist():
                    if name.endswith((".xml", ".rels")):
                        chunks.append(zf.read(name).decode("utf-8", "replace"))
            return "\n".join(chunks)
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

    if ensure_ocr_bin():
        print("OCR Vision prêt — logos et captures contrôlés.")
    else:
        print("OCR Vision indisponible — anonymisation texte uniquement.")

    global ACTIVE_KIT
    for kit in sorted(KITS, key=lambda k: k["order"]):
        ACTIVE_KIT = kit["id"]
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
            for raw, nice in (
                ("Creer", "Créer"),
                ("Litteratie", "Littératie"),
                ("Fonctionnalites", "Fonctionnalités"),
                ("Modele", "Modèle"),
            ):
                title = title.replace(raw, nice)
            title = re.sub(r"\s*\((\d+)\)\s*$", r" — partie \1", title)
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
