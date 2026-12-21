import * as React from 'react';
import { orgEmailIdentity, orgEmailLegalFooter } from '@/lib/email/org-identity';
import { INVITATION_TTL_DAYS_LABEL } from '@/lib/invitation-token';

export type InvitationFormateurEmailProps = {
  firstName?: string | null;
  inviteUrl: string;
  loginUrl: string;
  expiresAtLabel: string;
  accountAlreadyActive?: boolean;
};

const ACCENT = '#377CF3';

export function invitationFormateurSubject(): string {
  return 'Votre accès à l’espace formateur Laure Olivié';
}

function greeting(firstName?: string | null): string {
  const clean = firstName?.trim();
  return clean ? `Bonjour ${clean},` : 'Bonjour,';
}

export function invitationFormateurEmailText(props: InvitationFormateurEmailProps): string {
  const org = orgEmailIdentity();
  const hello = greeting(props.firstName);
  const legal = orgEmailLegalFooter();

  if (props.accountAlreadyActive) {
    return [
      hello,
      '',
      `votre espace formateur ${org.raisonSociale} est prêt.`,
      'Vous pourrez consulter vos prochaines interventions, compléter votre dossier, accéder aux supports pédagogiques et suivre vos sessions.',
      '',
      'Connectez-vous avec votre adresse e-mail habituelle :',
      props.loginUrl,
      '',
      'Bien cordialement,',
      org.marque,
      org.raisonSociale,
      '',
      legal,
    ].join('\n');
  }

  return [
    hello,
    '',
    `votre espace formateur ${org.raisonSociale} est prêt.`,
    'Vous pourrez consulter vos prochaines interventions, compléter votre dossier, accéder aux supports pédagogiques et suivre vos sessions.',
    '',
    'Activer mon espace formateur :',
    props.inviteUrl,
    '',
    `Ce lien personnel est valable jusqu’au ${props.expiresAtLabel}.`,
    `Pour toute difficulté : ${org.email} — ${org.marque}, ${org.raisonSociale}.`,
    '',
    `Lien valable ${INVITATION_TTL_DAYS_LABEL} jours, usage unique.`,
    '',
    legal,
  ].join('\n');
}

export function InvitationFormateurEmail(props: InvitationFormateurEmailProps) {
  const org = orgEmailIdentity();
  const hello = greeting(props.firstName);
  const legal = orgEmailLegalFooter();
  const href = props.accountAlreadyActive ? props.loginUrl : props.inviteUrl;
  const button = props.accountAlreadyActive ? 'Ouvrir mon espace formateur' : 'Activer mon espace formateur';

  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: '#F2F2F2',
          fontFamily: 'Poppins, Century Gothic, Arial, sans-serif',
          color: '#0f172a',
        }}
      >
        <table width="100%" cellPadding={0} cellSpacing={0} role="presentation">
          <tbody>
            <tr>
              <td align="center" style={{ padding: '32px 16px' }}>
                <table
                  width="100%"
                  style={{ maxWidth: 560, backgroundColor: '#FFFFFF', borderRadius: 12 }}
                  cellPadding={0}
                  cellSpacing={0}
                  role="presentation"
                >
                  <tbody>
                    <tr>
                      <td style={{ padding: '32px 28px' }}>
                        <p style={{ margin: '0 0 16px', fontSize: 16, lineHeight: '24px' }}>{hello}</p>
                        <p style={{ margin: '0 0 16px', fontSize: 16, lineHeight: '24px' }}>
                          votre espace formateur {org.raisonSociale} est prêt. Vous pourrez consulter
                          vos prochaines interventions, compléter votre dossier, accéder aux supports
                          pédagogiques et suivre vos sessions.
                        </p>
                        <p style={{ margin: '0 0 24px', textAlign: 'center' }}>
                          <a
                            href={href}
                            style={{
                              display: 'inline-block',
                              backgroundColor: ACCENT,
                              color: '#FFFFFF',
                              textDecoration: 'none',
                              fontWeight: 600,
                              fontSize: 16,
                              padding: '14px 28px',
                              borderRadius: 8,
                            }}
                          >
                            {button}
                          </a>
                        </p>
                        {props.accountAlreadyActive ? (
                          <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: '22px', color: '#475569' }}>
                            Connectez-vous avec votre mot de passe habituel.
                          </p>
                        ) : (
                          <p style={{ margin: '0 0 16px', fontSize: 14, lineHeight: '22px', color: '#475569' }}>
                            Ce lien personnel est valable jusqu’au {props.expiresAtLabel}. Pour toute
                            difficulté : {org.email} — {org.marque}, {org.raisonSociale}.
                          </p>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{
                          padding: '16px 28px 28px',
                          borderTop: '1px solid #e2e8f0',
                          fontSize: 11,
                          lineHeight: '16px',
                          color: '#94a3b8',
                        }}
                      >
                        {legal}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </html>
  );
}
