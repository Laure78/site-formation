# Compte rendu de réunion de chantier

Skill générique pour transformer des notes de réunion en compte rendu structuré.

## Contenu

- `SKILL.md` : instructions métier
- `scripts/generer_cr.py` : mise en page Word neutre, personnalisable
- `references/` : format des données et exemples
- `assets/` : déposer ici le logo de l’entreprise sous le nom `logo.png`

## Personnalisation

Renseigner dans `SKILL.md` :

- nom de l’entreprise
- logo
- coordonnées
- nom du chantier
- référence du dossier
- modèle de document, s’il existe

Sans ces éléments, le document reste professionnel et neutre.

## Installation Claude

1. Vérifier que l’archive contient le dossier `compte-rendu-chantier` à sa racine.
2. Dans Claude, ouvrir Plugins, puis Ajouter, puis téléverser l’archive ZIP.
3. Si l’interface Personnaliser est encore affichée : Personnaliser, Compétences, téléverser l’archive.
4. Activer la compétence, puis la tester avec des notes anonymisées.

L’exécution de code et la création de fichiers doivent être autorisées pour produire le document Word.

## Utilisation ChatGPT

Copier les instructions adaptées à ChatGPT depuis la bibliothèque. Ne pas présenter une copie d’instructions comme une installation de Skill natif. La création de compétences natives dépend du compte et de l’espace de travail.

## Vigilance

Relire le compte rendu avant diffusion. Ne pas y placer de documents confidentiels lors des premiers tests.
