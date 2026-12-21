import * as React from 'react';
import { orgEmailIdentity, orgEmailLegalFooter } from '@/lib/email/org-identity';
import { INVITATION_TTL_DAYS_LABEL } from '@/lib/invitation-token';
import {
  INVITATION_EMAIL_ACCENT,
  InvitationEmailLayout,
  invitationEmailButtonStyle,
  invitationEmailGreeting,
  invitationEmailSignature,
} from '@/emails/invitation-email-layout';

export type InvitationFormateurEmailProps = {
  firstName?: string | null;
  inviteUrl: string;
  loginUrl: string;
  expiresAtLabel: string;
  accountAlreadyActive?: boolean;
  preheader?: string | null;
};

export function invitationFormateurSubject(): string {
  return 'Votre accès à l’espace formateur Laure Olivié';
}

export function invitationFormateurPreheader(): string {
  return 'Activez votre accès pour préparer et suivre vos interventions.';
}

export function invitationFormateurEmailText(props: InvitationFormateurEmailProps): string {
  const org = orgEmailIdentity();
  const hello = invitationEmailGreeting(props.firstName);
  const legal = orgEmailLegalFooter();

  if (props.accountAlreadyActive) {
    return [
      hello,
      '',
      'Bienvenue dans votre espace formateur.',
      'Votre espace personnel vous permet de préparer vos interventions et de suivre les sessions qui vous sont attribuées.',
      '',
      'Connectez-vous avec votre adresse e-mail habituelle :',
      props.loginUrl,
      '',
      `Assistance : ${org.email}`,
      '',
      'Bien cordialement,',
      'Laure Olivié',
      org.raisonSociale,
      '',
      legal,
    ].join('\n');
  }

  return [
    hello,
    '',
    'Bienvenue dans votre espace formateur.',
    '',
    'Votre espace personnel vous permet de préparer vos interventions et de suivre les sessions qui vous sont attribuées.',
    '',
    'Depuis votre tableau de bord, vous pouvez :',
    '- Consulter vos prochaines interventions.',
    '- Retrouver les sessions qui vous sont attribuées.',
    '- Accéder aux documents pédagogiques autorisés.',
    '- Déposer vos documents de dossier.',
    '- Consulter les retours disponibles sur vos interventions.',
    '- Retrouver les documents administratifs associés.',
    '',
    'Activer mon espace formateur :',
    props.inviteUrl,
    '',
    'Première connexion',
    'Ouvrez le lien, confirmez l’activation, puis choisissez un mot de passe si votre compte n’est pas encore actif.',
    `Ce lien personnel est valable jusqu’au ${props.expiresAtLabel} (${INVITATION_TTL_DAYS_LABEL} jours, usage unique).`,
    `Assistance : ${org.email}`,
    '',
    'Bien cordialement,',
    'Laure Olivié',
    org.raisonSociale,
    '',
    legal,
  ].join('\n');
}

export function InvitationFormateurEmail(props: InvitationFormateurEmailProps) {
  const org = orgEmailIdentity();
  const hello = invitationEmailGreeting(props.firstName);
  const href = props.accountAlreadyActive ? props.loginUrl : props.inviteUrl;
  const button = props.accountAlreadyActive
    ? 'Ouvrir mon espace formateur'
    : 'Activer mon espace formateur';
  const preview = props.preheader?.trim() || invitationFormateurPreheader();

  return (
    <InvitationEmailLayout preheader={preview} profileLabel="Espace formateur">
      <p style={{ margin: '0 0 16px', fontSize: 16, lineHeight: '24px' }}>{hello}</p>
      <p style={{ margin: '0 0 16px', fontSize: 16, lineHeight: '24px' }}>
        Bienvenue dans votre espace formateur.
      </p>
      <p style={{ margin: '0 0 16px', fontSize: 16, lineHeight: '24px' }}>
        Votre espace personnel vous permet de préparer vos interventions et de suivre les sessions
        qui vous sont attribuées.
      </p>
      <p style={{ margin: '0 0 8px', fontSize: 15, lineHeight: '22px' }}>
        Depuis votre tableau de bord, vous pouvez :
      </p>
      <ul style={{ margin: '0 0 20px', paddingLeft: 20, fontSize: 15, lineHeight: '24px' }}>
        <li>Consulter vos prochaines interventions.</li>
        <li>Retrouver les sessions qui vous sont attribuées.</li>
        <li>Accéder aux documents pédagogiques autorisés.</li>
        <li>Déposer vos documents de dossier.</li>
        <li>Consulter les retours disponibles sur vos interventions.</li>
        <li>Retrouver les documents administratifs associés.</li>
      </ul>
      <p style={{ margin: '0 0 24px', textAlign: 'center' }}>
        <a href={href} style={invitationEmailButtonStyle}>
          {button}
        </a>
      </p>
      {props.accountAlreadyActive ? (
        <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: '22px', color: '#475569' }}>
          Connectez-vous avec votre mot de passe habituel.
        </p>
      ) : (
        <>
          <p style={{ margin: '0 0 12px', fontSize: 13, lineHeight: '20px', color: '#64748b' }}>
            Si le bouton ne fonctionne pas, copiez ce lien :
            <br />
            <span style={{ wordBreak: 'break-all' }}>{props.inviteUrl}</span>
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
            L’ouverture de la page ne suffit pas : confirmez l’activation, puis créez votre mot de
            passe si votre compte n’est pas encore actif.
          </p>
          <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: '22px', color: '#475569' }}>
            Ce lien personnel est valable jusqu’au {props.expiresAtLabel} ({INVITATION_TTL_DAYS_LABEL}{' '}
            jours, usage unique).
          </p>
        </>
      )}
      <p style={{ margin: '8px 0 0', fontSize: 14, lineHeight: '22px', color: '#475569' }}>
        Assistance : {org.email}
      </p>
      {invitationEmailSignature()}
    </InvitationEmailLayout>
  );
}
