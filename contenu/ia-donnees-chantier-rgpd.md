---
title: "IA et RGPD en BTP : quelles données envoyer ? | Laure Olivié"
description: "ChatGPT et Claude dans une PME du BTP : quelles données de chantier envoyer, lesquelles anonymiser, quel réglage désactiver. Guide pratique et checklist."
url: /blog/ia-donnees-chantier-rgpd
motClePrincipal: IA RGPD BTP
motsClesSecondaires: [données confidentielles ChatGPT entreprise, ChatGPT RGPD entreprise, anonymiser document IA, Claude confidentialité données]
datePublished: 2026-12-12
dateModified: 2026-12-12
auteur: Laure Olivié
---

# IA et données de chantier : ce qu'une PME du BTP peut envoyer à ChatGPT ou Claude (RGPD)

*Temps de lecture : 8 min · Mis à jour le 12 décembre 2026 · Par Laure Olivié, formatrice IA spécialisée BTP*

**En bref** : vous pouvez utiliser ChatGPT ou Claude sur vos dossiers de chantier, à trois conditions. D'abord, retirer ou remplacer les données personnelles et confidentielles avant de les envoyer. Ensuite, vérifier le réglage qui autorise ou non l'outil à se servir de vos conversations pour s'entraîner. Enfin, fixer quelques règles communes dans l'entreprise. Ce guide donne les réflexes pratiques ; il ne remplace pas un avis juridique.

## « Est-ce que mes données partent chez OpenAI ? »

C'est la deuxième grande inquiétude avant nos formations, juste après la fiabilité des réponses. Sur les 11 questionnaires de positionnement que nous avons reçus entre septembre et décembre 2026, **8 participants citent la sécurité des données de l'entreprise et des clients**, et 7 la confidentialité et le RGPD.

La question est légitime. Un dossier de chantier contient beaucoup d'informations sensibles : nom et adresse du client particulier, coordonnées des compagnons, prix et marges, conditions négociées avec un fournisseur, pièces d'un appel d'offres en cours. Les envoyer sans réfléchir dans un outil d'IA, c'est les confier à un prestataire extérieur.

## Ce que deviennent vos données dans ChatGPT et Claude

Deux points sont à distinguer : **qui conserve vos conversations**, et **si elles servent à entraîner les futurs modèles**. Les règles dépendent de l'offre utilisée. Elles évoluent régulièrement : vérifiez-les dans les pages officielles de chaque éditeur.

**ChatGPT (OpenAI)**
- Offres personnelles (Free, Plus, Pro) : selon l'aide officielle d'OpenAI, le partage des données pour l'entraînement est **activé par défaut**. On le désactive dans *Paramètres → Contrôles des données → « Améliorer le modèle pour tous »*.
- Offres professionnelles (Business, Enterprise, Edu) et API : OpenAI indique ne pas utiliser leur contenu pour entraîner ses modèles par défaut.

**Claude (Anthropic)**
- Offres personnelles (Free, Pro, Max) : depuis la mise à jour des conditions d'utilisation de 2025, chaque utilisateur choisit si ses conversations peuvent servir à améliorer les modèles. Le réglage se trouve dans *Paramètres → Confidentialité*.
- Offres professionnelles (Team, Enterprise, API) : elles relèvent de conditions commerciales distinctes, non concernées par ce réglage.

**À retenir** : désactiver l'entraînement est utile, mais cela ne veut pas dire que les données ne sortent pas de l'entreprise. Elles restent stockées chez l'éditeur pendant une certaine durée. Le meilleur réflexe reste de **ne pas envoyer ce qui n'a pas besoin de l'être**.

> **Vous voulez cadrer l'usage de l'IA dans votre équipe ?** [Réservez votre visio découverte gratuite](/prendre-rdv?src=blog-rgpd)

## Ce que dit le RGPD, en clair

Le RGPD protège les **données personnelles**, c'est-à-dire toute information qui permet d'identifier une personne : nom, adresse, téléphone, e-mail, photo d'un visage, numéro de sécurité sociale, etc. Dans le BTP, on en trouve partout : devis de particuliers, fiches salariés, PPSPS avec la liste des intervenants, comptes rendus nominatifs.

Quand une entreprise envoie ces données dans un outil d'IA, elle reste responsable de ce qu'elle en fait. La CNIL a publié en juillet 2024 de premières réponses sur le déploiement de l'IA générative dans les organismes, et continue de publier des recommandations : c'est la référence à consulter en France.

Les **données de l'entreprise** (prix, marges, méthodes, offres) ne relèvent pas du RGPD, mais du **secret des affaires** et de vos engagements de confidentialité. Un DCE peut par exemple contenir une clause de confidentialité : lisez-la avant de le transmettre à un outil.

## Le feu tricolore : quoi envoyer, quoi anonymiser, quoi garder

| | Exemples dans le BTP | Réflexe |
|---|---|---|
| 🟢 **Vert : on peut envoyer** | CCTP public, DTU que vous avez achetés, courrier sans nom, modèle de devis vierge, notes techniques générales | Envoyer, en gardant la relecture |
| 🟠 **Orange : on anonymise d'abord** | Devis client, compte rendu de chantier, mémoire technique, comparatif d'offres, courrier au maître d'ouvrage | Remplacer noms, adresses, montants sensibles par des repères (Client A, Lot 3, Montant X) |
| 🔴 **Rouge : on n'envoie pas** dans une offre personnelle | Fiches de paie, arrêts maladie, dossiers du personnel, pièces d'identité, RIB, données de santé, marges détaillées confidentielles | Garder en interne, ou passer par une offre professionnelle validée par la direction |

*Tableau indicatif, à adapter à votre entreprise et à vos contrats.*

## Méthode pas à pas : anonymiser un compte rendu en 2 minutes

**1. Repérez les données à masquer.** Noms des personnes, adresse exacte du chantier, téléphones, e-mails, montants confidentiels.

**2. Remplacez-les par des repères stables.** « M. Dupont » devient « Client A », « Société Martin » devient « Entreprise 1 », l'adresse devient « Chantier Paris 12e ». Gardez une table de correspondance de votre côté, hors de l'IA.

**3. Envoyez le texte anonymisé avec une demande claire.** Exemple de demande, construite avec la méthode CRAFT (Contexte – Rôle – Action – Format – Ton) :

```
Contexte : je suis conducteur de travaux dans une PME du bâtiment. Voici mes
notes de réunion de chantier. Les noms ont été remplacés par des repères
(Client A, Entreprise 1…). Ne cherche pas à les deviner.

Rôle : tu es un assistant de conduite de travaux.

Action : rédige le compte rendu de réunion à partir des notes ci-dessous.
N'ajoute aucune information absente des notes.

Format : 1) participants (repères), 2) avancement par lot, 3) tableau des
actions : action | responsable | échéance.

Ton : professionnel et factuel.

[collez ici vos notes anonymisées]
```

**4. Remettez les vrais noms dans votre document final**, en dehors de l'outil.

**5. Relisez** les décisions, les dates et les responsables avant diffusion.

## 5 règles simples à poser dans l'entreprise

1. **Un réglage vérifié sur chaque compte** : entraînement désactivé sur les offres personnelles, si l'entreprise le décide.
2. **Une liste rouge écrite** : ce qui ne doit jamais être envoyé (paie, santé, identité, RIB).
3. **L'anonymisation par défaut** pour tout document client ou chantier.
4. **Des comptes au nom de l'entreprise** plutôt que des comptes personnels dispersés, quand l'usage se développe.
5. **Une courte charte IA** d'une page, connue de tous, mise à jour quand les outils changent.

Ces règles tiennent sur une feuille et règlent la majorité des risques du quotidien. Dans le questionnaire de nos formations, plusieurs participants indiquent d'ailleurs vouloir « structurer l'usage de l'IA dans l'entreprise (charte, RGPD) » à l'issue de la session.

> **Former votre équipe à ces réflexes, sur vos propres documents ?** [Réservez votre visio découverte gratuite](/prendre-rdv?src=blog-rgpd)

## FAQ

### Est-ce que ChatGPT garde mes conversations ?
Oui, ChatGPT conserve vos conversations pendant une durée qui dépend de votre offre et de vos réglages. Sur les offres personnelles, vous pouvez désactiver leur utilisation pour l'entraînement dans Paramètres → Contrôles des données.

### Peut-on mettre un DCE dans ChatGPT ou Claude ?
Oui, si le dossier ne contient pas de clause de confidentialité qui l'interdit et si vous retirez les informations sensibles de votre entreprise. Les pièces d'un marché public consultable par tous posent moins de difficulté que des documents privés.

### Faut-il un abonnement professionnel pour respecter le RGPD ?
Pas forcément. Une offre personnelle bien réglée, avec des documents anonymisés, couvre beaucoup d'usages. Pour des données sensibles ou un usage à l'échelle de l'équipe, une offre professionnelle offre davantage de garanties contractuelles.

### Que faire si un salarié a déjà envoyé des données personnelles ?
Supprimez la conversation concernée dans l'outil, vérifiez le réglage d'entraînement du compte et rappelez la règle à l'équipe. Si les données étaient sensibles, rapprochez-vous de votre conseil ou consultez les ressources de la CNIL.

### Ce guide vaut-il avis juridique ?
Non. Il donne des réflexes pratiques pour une PME du BTP. Pour une situation précise, consultez un juriste ou les publications de la CNIL.

## Pour aller plus loin

- [Fiabilité de l'IA dans le BTP : ChatGPT et Claude inventent-ils des réponses ?](/blog/ia-fiabilite-btp-verifier-chatgpt-claude)
- [Faire un compte rendu de chantier avec l'IA](/ia-compte-rendu-chantier)
- [Formation IA pour le bâtiment et les travaux publics — Niveau 1](/formations/ia-batiment-travaux-publics)

---

**À propos de l'auteure** : Laure Olivié, fondatrice de l'organisme de formation OFC Création d'Entreprise (certifié Qualiopi), 7 ans dans le BTP comme ex-dirigeante d'ALIA BTP, instructrice LinkedIn Learning. Formations IA pour les PME du BTP, en présentiel en Île-de-France (inter à Paris 12e ou dans vos locaux).

👉 [Réservez votre visio découverte gratuite](/prendre-rdv?src=blog-rgpd)

---

**Sources consultées le 12/12/2026**
- OpenAI, centre d'aide « Contrôles des données dans ChatGPT » : help.openai.com/fr-fr/articles/7730893
- OpenAI, « Comment vos données sont utilisées pour améliorer la performance des modèles » : openai.com/fr-FR/policies/how-your-data-is-used-to-improve-model-performance
- Anthropic, « Updates to Consumer Terms and Privacy Policy » (28 août 2025) : anthropic.com/news/updates-to-our-consumer-terms
- Anthropic, réglages de confidentialité : privacy.claude.com/en/articles/12109829
- CNIL, « Comment déployer une IA générative ? » (18 juillet 2024) : cnil.fr/fr/node/165993

<!-- JSON-LD à placer dans la page Next.js (Server Component) -->

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "IA et données de chantier : ce qu'une PME du BTP peut envoyer à ChatGPT ou Claude (RGPD)",
      "description": "ChatGPT et Claude dans une PME du BTP : quelles données de chantier envoyer, lesquelles anonymiser, quel réglage désactiver. Guide pratique et checklist.",
      "datePublished": "2026-12-12",
      "dateModified": "2026-12-12",
      "inLanguage": "fr-FR",
      "author": { "@type": "Person", "name": "Laure Olivié", "url": "https://www.laureolivie.fr/a-propos" },
      "publisher": { "@type": "EducationalOrganization", "name": "OFC Création d'Entreprise", "url": "https://www.laureolivie.fr" },
      "mainEntityOfPage": "https://www.laureolivie.fr/blog/ia-donnees-chantier-rgpd"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Est-ce que ChatGPT garde mes conversations ?", "acceptedAnswer": { "@type": "Answer", "text": "Oui, ChatGPT conserve vos conversations pendant une durée qui dépend de votre offre et de vos réglages. Sur les offres personnelles, vous pouvez désactiver leur utilisation pour l'entraînement dans Paramètres → Contrôles des données." } },
        { "@type": "Question", "name": "Peut-on mettre un DCE dans ChatGPT ou Claude ?", "acceptedAnswer": { "@type": "Answer", "text": "Oui, si le dossier ne contient pas de clause de confidentialité qui l'interdit et si vous retirez les informations sensibles de votre entreprise. Les pièces d'un marché public consultable par tous posent moins de difficulté que des documents privés." } },
        { "@type": "Question", "name": "Faut-il un abonnement professionnel pour respecter le RGPD ?", "acceptedAnswer": { "@type": "Answer", "text": "Pas forcément. Une offre personnelle bien réglée, avec des documents anonymisés, couvre beaucoup d'usages. Pour des données sensibles ou un usage à l'échelle de l'équipe, une offre professionnelle offre davantage de garanties contractuelles." } },
        { "@type": "Question", "name": "Que faire si un salarié a déjà envoyé des données personnelles ?", "acceptedAnswer": { "@type": "Answer", "text": "Supprimez la conversation concernée dans l'outil, vérifiez le réglage d'entraînement du compte et rappelez la règle à l'équipe. Si les données étaient sensibles, rapprochez-vous de votre conseil ou consultez les ressources de la CNIL." } },
        { "@type": "Question", "name": "Ce guide vaut-il avis juridique ?", "acceptedAnswer": { "@type": "Answer", "text": "Non. Il donne des réflexes pratiques pour une PME du BTP. Pour une situation précise, consultez un juriste ou les publications de la CNIL." } }
      ]
    }
  ]
}
```
