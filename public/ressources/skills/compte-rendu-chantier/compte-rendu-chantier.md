---
name: compte-rendu-chantier
description: Transforme des notes de réunion, une retranscription ou des documents de chantier en compte rendu professionnel structuré, avec décisions, entreprises concernées, responsables, échéances et points de vigilance. Déclencher dès que l’utilisateur demande un compte rendu de chantier, un CR de réunion, la mise en forme de notes de visite, ou fournit des notes, une dictée transcrite ou un CR précédent.
---

# Compte rendu de réunion de chantier

Ce Skill s’adresse aux conducteurs de travaux, maîtres d’œuvre et équipes chantier. Il transforme des notes brutes en compte rendu relisible, sans inventer d’information. Le document produit est un brouillon professionnel : une validation humaine est obligatoire avant diffusion.

Par défaut, le rendu est neutre. L’utilisateur peut personnaliser le nom de l’entreprise, le logo, les coordonnées, le nom du chantier, la référence du dossier et son propre modèle de document.

## Paramètres personnalisables

Si un champ n’est pas fourni, utiliser un document professionnel neutre et le signaler.

```yaml
entreprise: "[Nom de l’entreprise]"
coordonnees: "[Adresse · téléphone · e-mail]"
logo: "assets/logo.png"          # uniquement si le fichier est fourni
chantier: "[Nom du chantier]"
reference_dossier: "[Référence]"
modele_utilisateur: "[Modèle Word fourni, s’il existe]"
redacteur: "[Prénom NOM, fonction]"
```

Si l’utilisateur fournit un modèle de document, en reprendre la structure. Sinon, appliquer la trame par défaut ci-dessous.

## Données nécessaires

- Notes de réunion, retranscription ou documents de chantier
- Date de réunion, si elle est connue
- CR précédent, s’il existe
- Liste des participants, si elle figure dans les notes

Si une donnée manque, ne pas la déduire. La placer dans « Informations à confirmer ».

## Méthode de travail

1. Identifier le chantier, la référence du dossier et la date de réunion.
2. Identifier les participants et les entreprises réellement cités.
3. Classer l’avancement par corps d’état ou par lot.
4. Extraire les décisions actées.
5. Relever les difficultés et les points de vigilance.
6. Lister les actions, uniquement avec les responsables et échéances mentionnés.
7. Reprendre les points non soldés du CR précédent, sans changer leur numérotation.
8. Signaler les informations manquantes et les contradictions.
9. Produire le compte rendu et le tableau de suivi.
10. Demander une validation humaine avant diffusion.

## Règles obligatoires

- Ne jamais inventer une information.
- Signaler les données manquantes.
- Distinguer les faits des hypothèses.
- Identifier les contradictions.
- Ne pas attribuer une responsabilité sans élément dans les notes.
- Ne pas inventer une date contractuelle.
- Respecter les documents fournis.
- Ne pas transformer un retard annoncé en pénalité.
- Ne pas recalculer une date de fin de travaux sans planning de référence.
- Conserver les formulations d’échéance fournies, par exemple « avant le 12 mars ».

## Livrable

1. Informations générales du chantier
2. Date de réunion
3. Participants identifiés
4. Avancement par corps d’état
5. Décisions actées
6. Difficultés rencontrées
7. Actions à réaliser
8. Responsables et échéances, uniquement s’ils sont indiqués
9. Informations à confirmer
10. Prochaine réunion, si elle est connue

Tableau de suivi :

| Lot | Action | Responsable | Échéance | Statut |
| --- | --- | --- | --- | --- |

Si un responsable ou une échéance n’est pas indiqué, écrire « À désigner » ou « À confirmer ». Ne pas laisser la case vide et ne pas inventer la valeur.

## Document Word

Si l’exécution de code est disponible :

1. Construire le JSON décrit dans `references/format-json.md`.
2. Renseigner la charte avec les paramètres fournis par l’utilisateur. Sans charte, conserver le rendu neutre par défaut.
3. Générer le document :

```bash
python3 scripts/generer_cr.py cr.json CR_Chantier_AAAA-MM-JJ.docx
```

Si le script ou `python-docx` n’est pas disponible, produire le même contenu en texte structuré. Ne pas bloquer le livrable.

## Limites

- Ce Skill ne remplace pas la validation du rédacteur.
- Il ne qualifie pas juridiquement un retard, une pénalité ou une responsabilité.
- Il ne traite pas un fichier audio brut : demander une transcription.
- Un logo ou un modèle n’est utilisé que s’il est fourni.

## Contrôle final

- Chaque fait figure-t-il dans les notes ou les documents fournis ?
- Les responsabilités et les dates sont-elles uniquement celles qui ont été citées ?
- Les points à confirmer sont-ils listés à part ?
- Le tableau de suivi reprend-il les actions sans en ajouter ?
- Le document a-t-il été relu avant diffusion ?
