/**
 * Aperçus HTML/texte des modèles d’invitation — jetons factices, aucun envoi.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { render } from '@react-email/render';
import {
  InvitationApprenantEmail,
  invitationEmailText,
} from '../emails/InvitationApprenantEmail';
import {
  InvitationFormateurEmail,
  invitationFormateurEmailText,
} from '../emails/InvitationFormateurEmail';

const learner = {
  formationTitle: "L'IA au service du bâtiment",
  inviteUrl: 'https://www.laureolivie.fr/invitation/jeton-apercu-non-valide',
  loginUrl: 'https://www.laureolivie.fr/auth/connexion',
  email: 'validation.isolee.apprenant@example.com',
  firstName: 'Laure',
  expiresAtLabel: '28 décembre 2026 à 21:00',
};
const trainer = {
  firstName: 'Laure',
  inviteUrl: 'https://www.laureolivie.fr/invitation-formateur/jeton-apercu-non-valide',
  loginUrl: 'https://www.laureolivie.fr/auth/connexion?next=%2Fespace-formateurs',
  expiresAtLabel: '28 décembre 2026 à 21:00',
};

async function main() {
  mkdirSync('tmp/invitation-previews', { recursive: true });
  const learnerHtml = await render(InvitationApprenantEmail(learner));
  const trainerHtml = await render(InvitationFormateurEmail(trainer));
  writeFileSync('tmp/invitation-previews/apprenant.html', learnerHtml);
  writeFileSync('tmp/invitation-previews/formateur.html', trainerHtml);
  writeFileSync('tmp/invitation-previews/apprenant.txt', invitationEmailText(learner));
  writeFileSync('tmp/invitation-previews/formateur.txt', invitationFormateurEmailText(trainer));

  const checks: Array<[string, boolean]> = [
    ['learner logo', learnerHtml.includes('logo-laure-olivie-formation-ia-btp-source.png')],
    ['learner button', learnerHtml.includes('Activer mon espace apprenant')],
    ['learner https', learnerHtml.includes('https://www.laureolivie.fr/invitation/')],
    ['learner no localhost', !/localhost|127\.0\.0\.1/.test(learnerHtml)],
    ['trainer button', trainerHtml.includes('Activer mon espace formateur')],
    ['trainer https', trainerHtml.includes('https://www.laureolivie.fr/invitation-formateur/')],
    ['trainer no localhost', !/localhost|127\.0\.0\.1/.test(trainerHtml)],
  ];
  for (const [name, ok] of checks) {
    console.log(ok ? 'OK' : 'FAIL', name);
    if (!ok) process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
