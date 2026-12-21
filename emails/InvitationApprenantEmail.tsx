import * as React from 'react';
import { orgEmailIdentity, orgEmailLegalFooter } from '@/lib/email/org-identity';
import { INVITATION_TTL_DAYS_LABEL } from '@/lib/invitation-token';
import {
  QUESTIONNAIRE_POSITIONNEMENT_LABEL,
  QUESTIONNAIRE_POSITIONNEMENT_URL,
} from '@/lib/questionnaire-positionnement';
import {
  INVITATION_EMAIL_ACCENT,
  InvitationEmailLayout,
  invitationEmailButtonStyle,
  invitationEmailGreeting,
  invitationEmailSignature,
} from '@/emails/invitation-email-layout';

export type InvitationApprenantEmailProps = {
  formationTitle: string;
  inviteUrl: string;
  loginUrl: string;
  email: string;
  /** Compte déjà actif : pas de création de mot de passe, connexion habituelle. */
  accountAlreadyActive?: boolean;
  firstName?: string | null;
  lastName?: string | null;
  sessionDateLabel?: string | null;
  expiresAtLabel?: string | null;
  preheader?: string | null;
};

/** Mentions légales pied de page email (source SITE / paramétrage organisme). */
export function invitationEmailLegalFooter(): string {
  return orgEmailLegalFooter();
}

export function invitationEmailSubject(formationTitle?: string): string {
  const title = formationTitle?.trim();
  return title
    ? `Votre accès à la formation ${title}`
    : 'Votre accès à votre espace de formation – Laure Olivié';
}

export function invitationEmailSubjectNewFormation(formationTitle: string): string {
  return `Nouvelle formation disponible : ${formationTitle}`;
}

export function invitationApprenantPreheader(): string {
  return 'Activez votre accès et retrouvez vos ressources pédagogiques.';
}

export function invitationEmailText(props: InvitationApprenantEmailProps): string {
  const hello = invitationEmailGreeting(props.firstName);
  const legal = invitationEmailLegalFooter();
  const org = orgEmailIdentity();
  const validity = props.expiresAtLabel
    ? `Ce lien personnel est valable jusqu’au ${props.expiresAtLabel} (${INVITATION_TTL_DAYS_LABEL} jours, usage unique).`
    : `Ce lien personnel est valable ${INVITATION_TTL_DAYS_LABEL} jours et ne peut être utilisé qu’une seule fois.`;

  if (props.accountAlreadyActive) {
    return [
      hello,
      '',
      `Une nouvelle formation est disponible dans votre espace : « ${props.formationTitle} ».`,
      props.sessionDateLabel ? `Date de session : ${props.sessionDateLabel}.` : '',
      '',
      'Connectez-vous avec votre adresse email et votre mot de passe habituels :',
      props.loginUrl,
      '',
      `Identifiant : ${props.email}`,
      '',
      'Avant la session, merci de remplir le questionnaire de positionnement (≈ 2 min) :',
      QUESTIONNAIRE_POSITIONNEMENT_URL,
      '',
      `Assistance : ${org.email}`,
      '',
      'Bien cordialement,',
      '',
      'Laure Olivié',
      'Formatrice IA pour le BTP',
      org.raisonSociale,
      'https://www.laureolivie.fr/',
      '',
      legal,
    ].join('\n');
  }

  return [
    hello,
    '',
    'Votre espace apprenant est prêt.',
    '',
    'Vous pouvez désormais accéder aux informations et aux ressources de votre formation.',
    '',
    'Votre formation',
    props.formationTitle || 'Formation',
    props.sessionDateLabel ? `Date de session : ${props.sessionDateLabel}.` : '',
    '',
    'Depuis votre espace personnel, vous pouvez :',
    '- Consulter le programme de votre formation.',
    '- Retrouver vos supports de formation.',
    '- Accéder aux ressources pédagogiques autorisées.',
    '- Ouvrir le questionnaire de positionnement.',
    '',
    'Activer mon espace apprenant :',
    props.inviteUrl,
    '',
    'Première connexion',
    'Ouvrez le lien, choisissez un mot de passe, puis connectez-vous avec l’identifiant ci-dessous.',
    `Identifiant : ${props.email}`,
    validity,
    '',
    `Assistance : ${org.email}`,
    '',
    'Bien cordialement,',
    '',
    'Laure Olivié',
    'Formatrice IA pour le BTP',
    org.raisonSociale,
    'https://www.laureolivie.fr/',
    '',
    legal,
  ].join('\n');
}

/** Template React Email — jamais de mot de passe en clair. */
export function InvitationApprenantEmail({
  formationTitle,
  inviteUrl,
  loginUrl,
  email,
  accountAlreadyActive,
  firstName,
  sessionDateLabel,
  expiresAtLabel,
  preheader,
}: InvitationApprenantEmailProps) {
  const hello = invitationEmailGreeting(firstName);
  const org = orgEmailIdentity();
  const preview = preheader?.trim() || invitationApprenantPreheader();
  const validity = expiresAtLabel
    ? `Ce lien personnel est valable jusqu’au ${expiresAtLabel} (${INVITATION_TTL_DAYS_LABEL} jours, usage unique).`
    : `Ce lien personnel est valable ${INVITATION_TTL_DAYS_LABEL} jours et ne peut être utilisé qu’une seule fois.`;

  return (
    <InvitationEmailLayout preheader={preview} profileLabel="Espace apprenant">
      <p style={{ margin: '0 0 16px', fontSize: 16, lineHeight: '24px' }}>{hello}</p>

      {accountAlreadyActive ? (
        <>
          <p style={{ margin: '0 0 16px', fontSize: 16, lineHeight: '24px' }}>
            Une nouvelle formation est disponible dans votre espace :{' '}
            <strong>{formationTitle}</strong>.
          </p>
          {sessionDateLabel ? (
            <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: '22px', color: '#64748b' }}>
              Date de session : {sessionDateLabel}.
            </p>
          ) : null}
          <p style={{ margin: '0 0 8px', fontSize: 14, color: '#64748b' }}>Identifiant</p>
          <p style={{ margin: '0 0 24px', fontSize: 16, fontWeight: 600, wordBreak: 'break-all' }}>
            {email}
          </p>
          <p style={{ margin: '0 0 24px', textAlign: 'center' }}>
            <a href={loginUrl} style={invitationEmailButtonStyle}>
              Accéder à mon espace
            </a>
          </p>
          <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: '22px', color: '#475569' }}>
            Connectez-vous avec votre mot de passe habituel. En cas d&apos;oubli, utilisez « Mot de
            passe oublié » sur la page de connexion.
          </p>
        </>
      ) : (
        <>
          <p style={{ margin: '0 0 16px', fontSize: 16, lineHeight: '24px' }}>
            Votre espace apprenant est prêt.
          </p>
          <p style={{ margin: '0 0 20px', fontSize: 16, lineHeight: '24px' }}>
            Vous pouvez désormais accéder aux informations et aux ressources de votre formation.
          </p>

          <p
            style={{
              margin: '0 0 8px',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: INVITATION_EMAIL_ACCENT,
            }}
          >
            Votre formation
          </p>
          <p style={{ margin: '0 0 16px', fontSize: 16, lineHeight: '24px', fontWeight: 600 }}>
            {formationTitle || 'Formation'}
          </p>
          {sessionDateLabel ? (
            <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: '22px', color: '#64748b' }}>
              Date de session : {sessionDateLabel}.
            </p>
          ) : null}

          <p style={{ margin: '0 0 8px', fontSize: 15, lineHeight: '22px' }}>
            Depuis votre espace personnel, vous pouvez :
          </p>
          <ul style={{ margin: '0 0 20px', paddingLeft: 20, fontSize: 15, lineHeight: '24px' }}>
            <li>Consulter le programme de votre formation.</li>
            <li>Retrouver vos supports de formation.</li>
            <li>Accéder aux ressources pédagogiques autorisées.</li>
            <li>Ouvrir le questionnaire de positionnement.</li>
          </ul>

          <p style={{ margin: '0 0 20px', textAlign: 'center' }}>
            <a href={inviteUrl} style={invitationEmailButtonStyle}>
              Activer mon espace apprenant
            </a>
          </p>
          <p style={{ margin: '0 0 16px', fontSize: 13, lineHeight: '20px', color: '#64748b' }}>
            Si le bouton ne fonctionne pas, copiez ce lien :
            <br />
            <span style={{ wordBreak: 'break-all' }}>{inviteUrl}</span>
          </p>

          <p
            style={{
              margin: '0 0 8px',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: INVITATION_EMAIL_ACCENT,
            }}
          >
            Première connexion
          </p>
          <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: '22px' }}>
            Ouvrez le lien, choisissez un mot de passe, puis connectez-vous sur{' '}
            <a href={loginUrl} style={{ color: INVITATION_EMAIL_ACCENT }}>
              laureolivie.fr
            </a>
            .
          </p>
          <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: '22px' }}>
            Identifiant : <strong>{email}</strong>
          </p>
          <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: '22px', color: '#475569' }}>
            {validity}
          </p>
          <p style={{ margin: '0 0 8px', fontSize: 15, lineHeight: '22px' }}>
            Avant la session, merci de remplir le{' '}
            <a href={QUESTIONNAIRE_POSITIONNEMENT_URL} style={{ color: INVITATION_EMAIL_ACCENT }}>
              {QUESTIONNAIRE_POSITIONNEMENT_LABEL}
            </a>{' '}
            (≈ 2 min).
          </p>
        </>
      )}

      <p style={{ margin: '20px 0 0', fontSize: 14, lineHeight: '22px', color: '#475569' }}>
        Assistance : {org.email}
      </p>
      {invitationEmailSignature()}
    </InvitationEmailLayout>
  );
}
