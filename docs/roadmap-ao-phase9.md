# Phase 9 — Fonctionnalités complémentaires (roadmap)

À ne développer **qu’après** tests bloquants verts et stabilisation du moteur.

| Priorité | Fonctionnalité | Prérequis | Risques |
|----------|----------------|-----------|---------|
| 1 | Favoris (localStorage puis compte optionnel) | Auth optionnelle | Pas de compte obligatoire |
| 2 | Recherches enregistrées (URL + nom) | Favoris | Données perso |
| 3 | Alertes e-mail personnalisées | RGPD, double opt-in, désinscription, préférences | Ne pas activer sans validation Laure |
| 4 | Export Excel (CSV d’abord) | Quotas, licence sources | Pas de dump massif |
| 5 | Export calendrier ICS (échéances) | Dates limites fiables | Fuseau Paris |
| 6 | Badge « nouveau » (depuis dernière visite) | Cookie / compte | Transparence |
| 7 | GO/NO GO assisté IA | Lien formation / espace ; disclaimer humain | Ne bloque jamais la consultation |

## Architecture proposée

- Tables `veille_ao.user_saved_*` uniquement si compte ; sinon localStorage.
- Alertes : file d’attente + Resend ; jamais sans `List-Unsubscribe`.
- Exports : génération serveur paginée, plafond lignes.

La consultation des marchés reste accessible sans compte.
