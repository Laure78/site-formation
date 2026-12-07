# Installer le serveur MCP sur laureolivie.fr

Le serveur s'ajoute à ton site Next.js existant. Une fois en ligne, il répond à l'adresse https://www.laureolivie.fr/api/mcp.

## 1. Copier les fichiers dans le projet du site

| Fichier du ZIP | Où le mettre dans le projet |
|---|---|
| `lib/outils-chantier.ts` | `lib/outils-chantier.ts` (ou `src/lib/` si ton projet a un dossier `src`) |
| `app/api/mcp/route.ts` | `app/api/mcp/route.ts` (ou `src/app/api/mcp/route.ts`) |
| `public/.well-known/openai-apps-challenge` | `public/.well-known/openai-apps-challenge` |

## 2. Installer les dépendances

```bash
npm install mcp-handler@^2 @modelcontextprotocol/server@^2 zod@^4
```

Node.js 20 ou plus est requis. Si le site utilise déjà zod en version 3, demande à Cursor de vérifier la compatibilité avant de mettre à jour.

## 3. Prompt à coller dans Cursor

> Ajoute un serveur MCP à ce projet Next.js. Copie `lib/outils-chantier.ts` et `app/api/mcp/route.ts` aux bons emplacements selon la structure du projet (avec ou sans `src`). Vérifie que l'alias `@/` pointe bien vers la racine ou vers `src`, sinon corrige l'import. Installe `mcp-handler@^2 @modelcontextprotocol/server@^2 zod@^4`. Vérifie qu'aucun middleware, redirection ou protection (auth, i18n) ne bloque `/api/mcp` ni `/.well-known/openai-apps-challenge`. Lance `npm run build` et corrige les erreurs sans modifier la logique des outils.

## 4. Déployer puis tester

Après déploiement, teste avec l'inspecteur MCP :

```bash
npx @modelcontextprotocol/inspector
```

Dans l'inspecteur, choisis le transport « Streamable HTTP », mets l'URL https://www.laureolivie.fr/api/mcp et lance chaque outil. Tu dois voir les 6 outils.

## 5. Fichier de vérification du domaine

Dans le portail OpenAI, copie le jeton de vérification du domaine. Remplace le contenu de `public/.well-known/openai-apps-challenge` par ce jeton exact (texte brut, sans retour à la ligne), puis redéploie. L'adresse https://www.laureolivie.fr/.well-known/openai-apps-challenge doit afficher le jeton.

## 6. Publier les conditions d'utilisation

Publie les CGU du plugin sur https://www.laureolivie.fr/conditions-utilisation-plugin (adresse déclarée dans le plugin), et ajoute un paragraphe sur le plugin dans la politique de confidentialité.
