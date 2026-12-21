import * as React from 'react';
import { orgEmailIdentity, orgEmailLegalFooter } from '@/lib/email/org-identity';
import { SITE_LOGO_ALT } from '@/lib/photos';

export const INVITATION_EMAIL_ACCENT = '#377CF3';
export const INVITATION_EMAIL_NAVY = '#101936';
export const INVITATION_EMAIL_LOGO_URL =
  'https://www.laureolivie.fr/images/logo-laure-olivie-formation-ia-btp-source.png';

export function invitationEmailGreeting(firstName?: string | null): string {
  const clean = firstName?.trim();
  return clean ? `Bonjour ${clean},` : 'Bonjour,';
}

export function InvitationEmailLayout({
  preheader,
  profileLabel,
  children,
}: {
  preheader: string;
  profileLabel: string;
  children: React.ReactNode;
}) {
  const legal = orgEmailLegalFooter();

  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light only" />
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: '#F2F2F2',
          fontFamily: 'Poppins, Century Gothic, Arial, sans-serif',
          color: '#0f172a',
        }}
      >
        <div
          style={{
            display: 'none',
            maxHeight: 0,
            overflow: 'hidden',
            opacity: 0,
            color: 'transparent',
          }}
        >
          {preheader}
        </div>
        <table width="100%" cellPadding={0} cellSpacing={0} role="presentation">
          <tbody>
            <tr>
              <td align="center" style={{ padding: '32px 16px' }}>
                <table
                  width="100%"
                  style={{ maxWidth: 600, backgroundColor: '#FFFFFF', borderRadius: 12 }}
                  cellPadding={0}
                  cellSpacing={0}
                  role="presentation"
                >
                  <tbody>
                    <tr>
                      <td style={{ padding: '28px 28px 8px' }}>
                        <img
                          src={INVITATION_EMAIL_LOGO_URL}
                          alt={SITE_LOGO_ALT}
                          width={220}
                          style={{ display: 'block', width: 220, maxWidth: '100%', height: 'auto' }}
                        />
                        <p
                          style={{
                            margin: '16px 0 0',
                            fontSize: 12,
                            fontWeight: 600,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: INVITATION_EMAIL_ACCENT,
                          }}
                        >
                          {profileLabel}
                        </p>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: '8px 28px 24px' }}>{children}</td>
                    </tr>
                    <tr>
                      <td
                        style={{
                          padding: '16px 28px 28px',
                          borderTop: '1px solid #e2e8f0',
                          fontSize: 11,
                          lineHeight: '16px',
                          color: '#64748b',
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

export const invitationEmailButtonStyle = {
  display: 'inline-block',
  backgroundColor: INVITATION_EMAIL_ACCENT,
  color: '#FFFFFF',
  textDecoration: 'none',
  fontWeight: 600,
  fontSize: 16,
  padding: '14px 28px',
  borderRadius: 8,
} as const;

export function invitationEmailSignature(): React.ReactNode {
  const org = orgEmailIdentity();
  return (
    <>
      <p style={{ margin: '28px 0 4px', fontSize: 16, lineHeight: '24px' }}>Bien cordialement,</p>
      <p style={{ margin: '12px 0 0', fontSize: 16, lineHeight: '24px' }}>
        <strong>Laure Olivié</strong>
        <br />
        Formatrice IA pour le BTP
        <br />
        {org.raisonSociale}
        <br />
        <a href="https://www.laureolivie.fr/" style={{ color: INVITATION_EMAIL_ACCENT }}>
          www.laureolivie.fr
        </a>
      </p>
    </>
  );
}
