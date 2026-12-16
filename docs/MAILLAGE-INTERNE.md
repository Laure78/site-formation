# Maillage interne — cartographie SEO / GEO

**Date :** 16 décembre 2026  
**Site :** laureolivie.fr

---

## Pages piliers

| Pilier | URL | Rôle |
|--------|-----|------|
| Marque / accueil | `/` | Entrée, preuve, CTA RDV |
| Formation IA BTP | `/formation-ia-btp` | Intention générique « formation IA BTP » |
| Catalogue | `/formations` | Liste des fiches Qualiopi |
| Veille AO | `/appels-offres` | Hub AO (≠ formation) |
| Cas clients | `/cas-clients` | Preuve terrain |
| Ressources | `/ressources` | Guides, tutos, skills |
| Blog | `/blog` | Contenu informationnel |
| Financement | `/financement-formation` | Hub OPCO |
| Constructys (détail) | `/financement-constructys-formation-ia-btp` | Barèmes / démarches |
| Organisme | `/a-propos`, `/formateurs` | E-E-A-T |

---

## Clusters thématiques

### 1. Appels d’offres BTP

```
/appels-offres  (pilier veille)
    ├── /formations/ia-appels-offre-btp
    ├── /ia-analyse-dce-btp
    ├── /ia-memoire-technique (ou article canonique LINKS)
    ├── /ressources/guide-repondre-ao-btp-ofc-2026
    └── cas clients AO (ex. monument historique)
```

### 2. Maîtrise d’œuvre & AMO

```
/formations/ia-maitrise-oeuvre  ← fiche 7 h
/formations/parcours/maitre-oeuvre  ← parcours publié
/ressources/guide-maitrise-oeuvre-ia  ← pilier usages
    ├── /ia-redaction-cctp          ★ ajouté sitemap
    ├── /ia-analyse-offres-moe      ★ ajouté sitemap
    ├── /ia-dpgf-quantitatifs       ★ ajouté sitemap
    ├── /ia-analyse-dce-btp
    ├── /ia-compte-rendu-chantier
    ├── blog : ia-maitrise-oeuvre-usages, tutos OS/visa/OPR…
    └── /formations/ia-assistance-maitrise-ouvrage  (AMO)
         └── Atlas via hub financement (#atlas)
```

**Lien corrigé :** article AMO ne pointe plus vers `/formations/parcours/amo-btp` (masqué) mais vers la fiche AMO + formation AO.

### 3. Conduite de travaux

```
/formations/ia-conduite-travaux-suivi-chantier  ← fiche
/formation-ia-conducteur-de-travaux             ← guide métier
    ├── /ia-compte-rendu-chantier
    ├── guides / prompts conducteur
    └── blog planning / DOE / réserves
```

Parcours `/formations/parcours/conducteur-de-travaux` : **masqué** (301) — ne pas lier.

### 4. Devis & chiffrage

```
/formations/ia-etudes-prix-chiffrage-btp
/ia-devis-batiment
/blog/ia-devis-batiment-chiffrage-automatise
```

### 5. Assistants & agents IA

```
/formations/assistants-ia-personnalises-btp
/formations/agents-ia-autonomes-btp
/formations/automatiser-ses-taches-ia-btp
/formations/developpement-web-ia-sans-coder
```

---

## Liens internes ajoutés / corrigés (ce chantier)

| Depuis | Vers | Nature |
|--------|------|--------|
| Blog AMO | `/formations/ia-assistance-maitrise-ouvrage` + AO | Remplace parcours amo-btp |
| `/ia-redaction-cctp` | `/ia-dpgf-quantitatifs` | Cluster MOE |
| Nav Financement | `/financement-constructys-formation-ia-btp` | Découverte commerciale |

Maillage déjà solide (conservé) : fiches catalogue → satellites `/ia-*` (`lib/catalogue-formation-page-content.ts`, `RelatedLinks`), cas clients → formations (`lib/cas-clients.ts`), parcours MOE → CCTP + guide.

---

## Pages orphelines

**Stratégiques :** aucune (contrôle `npm run audit:seo`).

**Attention :** un scan naïf de tout le sitemap (AO avis, long tail blog) produit beaucoup de faux « orphelins » — d’où le contrôle borné aux URLs stratégiques dans `audit:seo`.

---

## Parcours de navigation (3 clics — objectif UX)

| Intention | Clic 1 | Clic 2 | Clic 3 |
|-----------|--------|--------|--------|
| Formation MOE | Formations | Fiche maîtrise d’œuvre | RDV |
| CCTP IA | Ressources / blog / fiche MOE | `/ia-redaction-cctp` | RDV |
| Cas client | Cas clients | Fiche | Formation liée |
| Constructys | Financement | Guide Constructys | Contact |
| Veille AO | Ressources → AO | Département / avis | Encart formation AO |

Header (5 rubriques) : Formations · Financement · Cas clients · Ressources · L’équipe.  
Footer : Formations catalogue · Ressources · Organisme · Financement/contact.

---

## Représentation arborescence (profondeur URL ≠ profondeur nav)

La profondeur d’URL (`/formations/ia-…`) n’implique pas une profondeur de navigation élevée : les fiches phares sont dans le méga-menu Formations et le footer.
