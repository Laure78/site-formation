# Rapport SEO / GEO / AEO — anti-cannibalisation

**Date** : 4 décembre 2026  
**Site** : https://www.laureolivie.fr  
**Contraintes respectées** : 0 nouvelle URL publique · 0 redirection · 0 modification canonical / indexation / navigation / design / tarifs

---

## Synthèse chiffrée

| Indicateur | Valeur |
|------------|--------|
| Fichiers `page.tsx` inventoriés | 276 |
| URL dans `sitemap.xml` (audit script) | 235 |
| Titres SEO audités (`audit-seo-titles`) | 349 — 0 titre > 60 car. |
| Meta descriptions auditées | 231 résolues — 0 doublon signalé en sortie script |
| Intentions prioritaires A → I couvertes | 9 / 9 |
| Questions enrichies (contenu visible) | 6 FAQ + 1 bloc « En bref » + 1 lien programme |
| Modifications abandonnées (risque doublon) | 3 (voir cartographie) |
| Risques modérés/élevés résiduels | 5 (sans preuve GSC) |
| Nouvelles pages publiques | **0** |

---

## Limites de l’audit

- **Google Search Console** : aucun export requêtes/pages (90 j / 12–16 mois) dans le dépôt. Les conflits cités comme « cannibalisation » restent des **risques potentiels**.
- **Production** : pas de crawl HTML complet de www en session ; validation via code + scripts locaux + échantillons documentés dans `docs/audit-seo-geo-2026-11-02.md`.
- **Métadonnées** : audit automatisé ; 4 descriptions « rouges » / 8 « oranges » préexistantes (`audit-metadescriptions-seo-geo.ts`) — hors périmètre de cette intervention (aucune meta dupliquée créée).

---

## Tableau des intentions prioritaires

| Question (groupe) | Page de référence | Pages potentiellement concurrentes | Risque avant | Action réalisée | Risque après |
|-------------------|-------------------|-----------------------------------|--------------|-----------------|--------------|
| A — Quelle formation IA BTP ? | `/formation-ia-btp` | `/formations`, `/formation-chatgpt-btp`, `/formation-ia-construction` | Modéré | FAQ regroupant synonymes ; « En bref » actualisé (entité OFC) | Modéré (inchangé sans GSC) |
| B — Ça vaut le coup ? | `/formation-ia-btp` | Accueil bénéfices, `/ressources/ia-btp/10-cas-usage-concrets` | Faible | FAQ avec satisfaction Qualiopi + liens indicateurs / retours / guide devis | Aucun conflit identifié |
| C — Devis avec l’IA | `/ia-devis-batiment` | Blog devis, NIV-01, fiche chiffrage | Modéré | Lien guide depuis `programLinks` NIV-01 (mailleur) | Faible |
| D — Automatiser tâches / relances | `/formations/automatiser-ses-taches-ia-btp` | NIV-13 agents, article 7 tâches admin | Faible | FAQ NIV-14 (relances + article blog) | Aucun conflit identifié |
| E — Utiliser ChatGPT | `/ressources/guide-chatgpt-btp` | `/formation-chatgpt-btp` | Modéré | **Conserver** (déjà différenciés) | Modéré |
| F — Assistant IA | `/formations/assistants-ia-personnalises-btp` | Ressource créer skill | Faible | FAQ assistant vs agent | Aucun conflit identifié |
| G — Agent IA | `/formations/agents-ia-autonomes-btp` | NIV-14, NIV-09 | Faible | FAQ vs assistants / NIV-14 | Aucun conflit identifié |
| H — Qui est Laure Olivié ? | `/a-propos` | `/formateur-ia-btp`, `/formateurs` | Modéré | **Conserver** (règle projet) | Modéré |
| I — Financement | `/financement-formation` | `/financement-constructys-formation-ia-btp` | Faible | **Conserver** — pas de copie sur fiches | Faible |

---

## Risques résiduels à surveiller (GSC recommandé)

| Paire d’URL | Preuve disponible | Classification |
|-------------|-------------------|----------------|
| CDT landing vs fiche NIV-03 | Architecture `.cursorrules` ; JSON-LD corrigé nov. 2026 | Risque élevé **potentiel** |
| Paris vs IDF vs pilier | Pages locales + hub | Risque élevé **potentiel** |
| Pilier vs `/formation-ia-construction` | Titres proches | Risque modéré |
| Guide devis vs article blog devis | Cluster tutoriel assumé | Risque faible |

**Action externe** : exporter requêtes « formation IA BTP », « conducteur de travaux », « devis ChatGPT BTP » sur 90 jours et vérifier alternance d’URL (`suivi-gsc.md`).

---

## Fichiers modifiés (cette intervention)

| Fichier | Nature |
|---------|--------|
| `lib/formation-ia-btp-pillar-content.ts` | « En bref » GEO / AEO |
| `lib/formation-ia-btp-pillar-faq.ts` | FAQ intentions A + B |
| `lib/catalogue-formation-page-content.ts` | Maillage NIV-01 → `/ia-devis-batiment` |
| `lib/faq.ts` | FAQ NIV-09, NIV-13, NIV-14 |
| `lib/content-updated-at.ts` | `dateModified` réel |
| `docs/cartographie-semantique-seo-geo.md` | **Créé** (interne) |
| `docs/rapport-seo-geo-anti-cannibalisation.md` | **Créé** (interne) |

**Non modifiés** (volontairement) : `next.config.ts`, canonicals, robots, navigation, `public/llms.txt` (contenu inchangé — `npm run llms:sync` non requis).

---

## Contrôles qualité exécutés

| Contrôle | Statut |
|----------|--------|
| `npm run validate:schema` | OK (exit 0) |
| ESLint fichiers touchés | OK (warnings préexistants) |
| `npm run build` | OK |
| Unicité meta dupliquée introduite | Aucune |
| Nouvelle URL publique | 0 |

---

## Modifications **non** appliquées (arbre de décision)

| Sujet | Raison |
|-------|--------|
| Enrichir `/formation-ia-construction` pour l’intention A | Cas 4 — risque modéré avec pilier |
| FAQ financement supplémentaire sur chaque fiche | Cas 1/12 — réponses + liens existants |
| Fusion ou 301 landing CDT → fiche | Cas 7 — interdit sans validation Laure |