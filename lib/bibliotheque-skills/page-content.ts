export const CLAUDE_CREATE_PROMPT = `Crée une compétence personnalisée intitulée
compte-rendu-chantier.

Cette compétence s’adresse aux conducteurs de travaux
et aux maîtres d’œuvre.

Elle doit transformer des notes de réunion,
des retranscriptions et des documents de chantier
en comptes rendus professionnels.

La compétence doit produire :

1. Les informations générales du chantier.
2. La date de réunion.
3. Les participants identifiés.
4. L’avancement par corps d’état.
5. Les décisions actées.
6. Les difficultés rencontrées.
7. Les actions à réaliser.
8. Les responsables et les échéances.
9. Les informations à confirmer.
10. La prochaine réunion si elle est connue.

Créer un tableau avec les colonnes :

Lot | Action | Responsable | Échéance | Statut

Règles obligatoires :

- Ne jamais inventer une information.
- Signaler les données manquantes.
- Distinguer les faits des hypothèses.
- Identifier les contradictions.
- Ne pas attribuer une responsabilité sans preuve.
- Ne pas inventer une date contractuelle.
- Respecter les documents fournis.
- Prévoir une validation humaine avant diffusion.

Prépare un fichier SKILL.md avec un en-tête YAML
conforme comportant un nom et une description
précisant les conditions de déclenchement.

Si les outils disponibles le permettent,
génère également une archive ZIP conforme contenant
le dossier de la compétence.

Prévois une version sans script lorsque les instructions
suffisent à réaliser la tâche.`;

export const CHATGPT_CREATE_PROMPT = `Crée une compétence native ChatGPT réutilisable
intitulée « Compte rendu de chantier ».

Je suis conducteur de travaux dans une entreprise
du bâtiment.

Mon objectif est de transformer mes notes de réunion
en comptes rendus professionnels et structurés.

Utilise cette compétence lorsque je demande de rédiger
un compte rendu de chantier à partir de notes,
d’une retranscription ou de documents.

Méthode de travail :

1. Identifier le chantier et la date.
2. Identifier les entreprises et les intervenants.
3. Classer les informations par lot.
4. Extraire les décisions prises.
5. Identifier les actions à réaliser.
6. Relever les échéances et les responsables mentionnés.
7. Signaler les informations manquantes.
8. Construire un tableau de suivi.
9. Effectuer un contrôle de cohérence.

Règles obligatoires :

- Ne jamais inventer de données.
- Ne pas déduire une responsabilité contractuelle.
- Signaler les contradictions.
- Respecter les dates fournies.
- Employer le vocabulaire professionnel du bâtiment.
- Distinguer les faits des éléments à confirmer.
- Prévoir une validation humaine avant diffusion.

Livrables :

- Compte rendu structuré.
- Tableau de suivi des actions.
- Liste des informations à vérifier.

Pose-moi uniquement les questions indispensables
à la création de cette compétence.

Si la fonctionnalité est disponible, crée la compétence
et propose-moi son installation.

Sinon, fournis les instructions réutilisables
au format Markdown.

Ne prétends jamais avoir installé une compétence
si l’installation n’a pas été effectuée.`;

export const CHATGPT_IMPROVE_PROMPT = `Modifie ma compétence de compte rendu de chantier.

Ajoute un tableau des points bloquants,
une colonne de priorité et une synthèse destinée
au directeur de travaux.

Conserve les règles de vérification existantes.

Ne déduis pas une priorité qui n’est pas justifiée
par les informations disponibles.`;

export const EXERCISE_NOTES = `Résidence Les Jardins
42 logements collectifs
Bâtiment B

Réunion du lundi 8 mars 2027

- Le plaquiste annonce trois jours de retard au R+2.
- Les réservations électriques restent à vérifier.
- Le plombier doit intervenir le 10 mars.
- Une infiltration est signalée dans le logement B203.
- L’origine de l’infiltration reste inconnue.
- Le maître d’œuvre demande une vérification avant le 12 mars.
- Le responsable de cette vérification reste à désigner.
- La livraison des menuiseries est annoncée le 15 mars.
- La prochaine réunion est prévue le 15 mars à 9 h.`;
