# C — Commit and push

1. `git status`, `git diff` (staged + unstaged), `git log -5 --oneline` pour le style.
2. Stage uniquement les fichiers pertinents (jamais `.env`, credentials, secrets).
3. Commit message en **français**, style du dépôt (phrase claire, pourquoi), via HEREDOC.
4. `git push` ( `-u origin HEAD` si la branche n’a pas encore d’upstream).
5. Confirme : branche, hash court, remote.

Interdit : `--force` sur main/master, amend non demandé, `--no-verify`. Si rien à committer : le dire et s’arrêter. Réponds en français.
