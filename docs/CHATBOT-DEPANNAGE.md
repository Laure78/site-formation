# Dépannage du chatbot « Assistant Laure »

Le widget est affiché en bas des pages publiques. L’API `/api/chat` répond d’abord avec les faits officiels du site. OpenAI et la base RAG améliorent la réponse lorsqu’ils sont configurés. Le texte des questions n’est pas enregistré.

---

## Erreur : « Désolé, une erreur est survenue »

Le chatbot affiche ce message quand l’API `/api/chat` échoue. Vérifier les points suivants :

---

## 1. Variables d’environnement sur Railway

Dans Railway → votre projet → **Variables** :

| Variable | Obligatoire |
|----------|-------------|
| `OPENAI_API_KEY` | Non — sans cette clé, l’assistant répond avec les faits officiels du site |
| `SUPABASE_SERVICE_ROLE_KEY` | Non — utile seulement pour la recherche RAG |
| `NEXT_PUBLIC_SUPABASE_URL` | Non — utile seulement pour la recherche RAG |

- **SUPABASE_SERVICE_ROLE_KEY** : Supabase → Settings → API → `service_role` (Reveal)
- **OPENAI_API_KEY** : platform.openai.com → API keys

Après modification, Railway redéploie. Attendre 2–3 minutes.

---

## 2. Migration Supabase appliquée

Les tables et la fonction RAG doivent exister :

1. Supabase → **SQL Editor**
2. Nouvelle requête
3. Coller et exécuter le contenu de `supabase/migrations/010_chat_agent.sql`

Ou via CLI : `supabase db push`

---

## 3. Extension pgvector activée

1. Supabase → **Database** → **Extensions**
2. Chercher **vector**
3. Cliquer sur **Enable**

---

## 4. Base de connaissance indexée

Même avec les tables en place, la table `knowledge_chunks` peut être vide.

En local (avec les variables dans `.env.local`) :

```bash
npm run agent:index
```

Cela remplit la base. En production, les chunks sont dans Supabase, donc une indexation faite en local met à jour la même base si `NEXT_PUBLIC_SUPABASE_URL` et `SUPABASE_SERVICE_ROLE_KEY` pointent vers le même projet.

---

## Résumé des vérifications

1. Le widget répond déjà sans OpenAI, à partir des faits officiels.
2. Pour des réponses enrichies : `OPENAI_API_KEY`, puis migration 010, extension vector et `npm run agent:index`.
3. Le texte des questions n’est pas enregistré par le site.
