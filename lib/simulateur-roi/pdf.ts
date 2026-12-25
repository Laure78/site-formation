/**
 * PDF client — aucune donnée n’est envoyée au serveur.
 * Document indicatif : ni devis, ni garantie de résultat.
 */

import { formatEuro, formatHeures, formatMois, formatPourcent } from '@/lib/simulateur-roi/format';
import { SIMULATEUR_ROI_DISCLAIMER, SIMULATEUR_ROI_PATH } from '@/lib/simulateur-roi/copy';
import type { RoiResultat, RoiSaisie } from '@/lib/simulateur-roi/types';
import { SITE } from '@/lib/site-config';

type PdfLogo = { bytes: Uint8Array; width: number; height: number };

const WINANSI: Record<string, string> = {
  À: '\\300',
  Â: '\\302',
  Ç: '\\307',
  È: '\\310',
  É: '\\311',
  Ê: '\\312',
  Ë: '\\313',
  Î: '\\316',
  Ï: '\\317',
  Ô: '\\324',
  Ù: '\\331',
  Û: '\\333',
  à: '\\340',
  â: '\\342',
  ç: '\\347',
  è: '\\350',
  é: '\\351',
  ê: '\\352',
  ë: '\\353',
  î: '\\356',
  ï: '\\357',
  ô: '\\364',
  ù: '\\371',
  û: '\\373',
  ü: '\\374',
  '’': '\\222',
  '‘': '\\221',
  '“': '\\223',
  '”': '\\224',
  '–': '\\226',
  '—': '\\227',
  '€': '\\200',
};

function escapePdf(text: string): string {
  return [...text]
    .map((char) => {
      if (char === '\\' || char === '(' || char === ')') return `\\${char}`;
      return WINANSI[char] ?? char;
    })
    .join('');
}

function wrapLine(text: string, max = 92): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > max) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [''];
}

function buildContentLines(saisie: RoiSaisie, resultat: RoiResultat, dateLabel: string): string[] {
  const i = resultat.indicateurs;
  const lines = [
    'Estimation de retour sur investissement — formation IA BTP',
    `Date de simulation : ${dateLabel}`,
    saisie.exempleFictif
      ? 'Exemple pédagogique fictif — ne constitue pas un cas client.'
      : 'Hypothèses saisies par l’utilisateur.',
    `Mode : ${saisie.mode === 'rapide' ? 'rapide' : 'détaillé'}`,
    '',
    'Résultats',
    `Temps potentiellement libéré : ${formatHeures(i.heuresAnnuelles)} / an (${formatHeures(i.heuresSemaine)} / semaine)`,
    `Valorisation théorique du temps : ${formatEuro(i.valorisationCentimes)}`,
    `Économies financières documentées : ${formatEuro(i.economiesDocumenteesCentimes)}`,
    `Investissement initial net : ${formatEuro(i.investissementInitialNetCentimes)}`,
    `Coûts récurrents annuels : ${formatEuro(i.coutsRecurrentsAnnuelsCentimes)}`,
    `Coût total année 1 : ${formatEuro(i.coutTotalAnnee1Centimes)}`,
    `Valeur nette théorique : ${formatEuro(i.valeurNetteCentimes)}`,
    `ROI économique théorique : ${formatPourcent(i.roiPourcent)}`,
    `Délai d’équilibre théorique : ${
      i.delaiEquilibreMois == null ? i.delaiEquilibreLibelle : formatMois(i.delaiEquilibreMois)
    }`,
    `Seuil de rentabilité : ${i.seuilHeures == null ? 'Non calculable' : formatHeures(i.seuilHeures)}`,
    '',
    'Investissements initiaux',
    `Formation : ${formatEuro(saisie.coutsInitiaux.formationCentimes)}`,
    `Temps passé en formation : ${formatEuro(saisie.coutsInitiaux.tempsFormationCentimes)}`,
    `Préparation : ${formatEuro(saisie.coutsInitiaux.preparationCentimes)}`,
    `Paramétrage : ${formatEuro(saisie.coutsInitiaux.parametrageCentimes)}`,
    `Intégration : ${formatEuro(saisie.coutsInitiaux.integrationCentimes)}`,
    `Accompagnement / autres : ${formatEuro(saisie.coutsInitiaux.accompagnementCentimes)}`,
    `Financement confirmé appliqué : ${formatEuro(i.financementAppliqueCentimes)}`,
    '',
    'Coûts récurrents',
    `Licences ChatGPT : ${saisie.coutsRecurrents.licencesChatGpt} × ${formatEuro(saisie.coutsRecurrents.prixMensuelChatGptCentimes)} / mois`,
    `Licences Claude : ${saisie.coutsRecurrents.licencesClaude} × ${formatEuro(saisie.coutsRecurrents.prixMensuelClaudeCentimes)} / mois`,
    '',
    'Scénarios (taux illustratifs, non statistiques)',
    ...resultat.scenarios.map(
      (scenario) =>
        `${scenario.libelle} (${Math.round(scenario.tauxRealisation * 100)} %) — ${formatHeures(scenario.indicateurs.heuresAnnuelles)}, valorisation ${formatEuro(scenario.indicateurs.valorisationCentimes)}, ROI ${formatPourcent(scenario.indicateurs.roiPourcent)}`,
    ),
  ];

  if (saisie.mode === 'rapide') {
    lines.push(
      '',
      'Hypothèses du mode rapide',
      `Collaborateurs : ${saisie.rapide.collaborateurs}`,
      `Heures / semaine / collaborateur : ${saisie.rapide.heuresSemaineParCollaborateur}`,
      `Coût horaire chargé : ${formatEuro(saisie.rapide.coutHoraireCentimes)}`,
      `Semaines travaillées : ${saisie.rapide.semainesTravaillees}`,
      `Taux de réalisation : ${Math.round(saisie.rapide.tauxRealisation * 100)} %`,
    );
  } else {
    lines.push('', 'Groupes et tâches');
    for (const groupe of saisie.groupes) {
      lines.push(`${groupe.nom} — ${groupe.collaborateursGroupe} collaborateur(s) déclaré(s)`);
      for (const tache of groupe.taches) {
        lines.push(`- ${tache.libelle}`);
      }
    }
  }

  lines.push(
    '',
    'Limites',
    SIMULATEUR_ROI_DISCLAIMER,
    'Une heure libérée n’est pas une économie de trésorerie.',
    'Ce document n’est ni un devis, ni une garantie de résultat.',
    '',
    `${SITE.marque} — ${SITE.raisonSociale}`,
    `${SITE.adresse.rue}, ${SITE.adresse.cp} ${SITE.adresse.ville}`,
    `${SITE.contact.email} · ${SITE.contact.tel}`,
    `SIRET ${SITE.siretSiege} · NDA ${SITE.nda}`,
    'Cet enregistrement ne vaut pas agrément de l’État.',
    `Formations : https://www.laureolivie.fr/formations`,
    `Simulateur : https://www.laureolivie.fr${SIMULATEUR_ROI_PATH}`,
  );

  return lines.flatMap((line) => wrapLine(line));
}

export function buildRoiPdfBytes(
  saisie: RoiSaisie,
  resultat: RoiResultat,
  dateLabel: string,
  logo?: PdfLogo | null,
): Uint8Array {
  const lines = buildContentLines(saisie, resultat, dateLabel);
  const pageHeight = 842;
  const pageWidth = 595;
  const lineHeight = 13;
  const top = logo ? 760 : 800;
  const usable = Math.floor((top - 48) / lineHeight);
  const pages: string[][] = [];
  for (let i = 0; i < lines.length; i += usable) {
    pages.push(lines.slice(i, i + usable));
  }
  if (pages.length === 0) pages.push(['']);

  const objects: string[] = [];
  const offsets: number[] = [0];

  const addObject = (body: string) => {
    objects.push(body);
  };

  addObject('<< /Type /Catalog /Pages 2 0 R >>');
  const pageIds: number[] = [];
  let nextId = 3;
  const fontId = nextId;
  nextId += 1;
  const imageId = logo ? nextId : null;
  if (logo) nextId += 1;

  for (let p = 0; p < pages.length; p += 1) {
    pageIds.push(nextId);
    nextId += 2;
  }

  addObject(
    `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>`,
  );
  addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');

  if (logo && imageId) {
    const header = `<< /Type /XObject /Subtype /Image /Width ${logo.width} /Height ${logo.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logo.bytes.length} >>\nstream\n`;
    const footer = '\nendstream';
    const encoder = new TextEncoder();
    const headBytes = encoder.encode(header);
    const footBytes = encoder.encode(footer);
    const merged = new Uint8Array(headBytes.length + logo.bytes.length + footBytes.length);
    merged.set(headBytes, 0);
    merged.set(logo.bytes, headBytes.length);
    merged.set(footBytes, headBytes.length + logo.bytes.length);
    objects.push(merged as unknown as string);
  }

  pages.forEach((pageLines, index) => {
    const contentId = pageIds[index]! + 1;
    const xObject = imageId && index === 0 ? `/XObject << /Im1 ${imageId} 0 R >>` : '';
    addObject(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${fontId} 0 R >> ${xObject} >> >>`,
    );
    const cmds: string[] = ['BT', '/F1 10 Tf', '0.04 0.10 0.25 rg'];
    if (logo && index === 0) {
      cmds.unshift('q', '120 0 0 40 40 790 cm', '/Im1 Do', 'Q');
    }
    let y = top;
    for (const line of pageLines) {
      cmds.push(`1 0 0 1 40 ${y} Tm (${escapePdf(line)}) Tj`);
      y -= lineHeight;
    }
    cmds.push('ET');
    const stream = cmds.join('\n');
    addObject(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
  });

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [encoder.encode('%PDF-1.4\n')];
  let offset = chunks[0]!.length;

  objects.forEach((body, index) => {
    const id = index + 1;
    offsets[id] = offset;
    if (typeof body === 'string') {
      const bytes = encoder.encode(`${id} 0 obj\n${body}\nendobj\n`);
      chunks.push(bytes);
      offset += bytes.length;
    } else {
      const raw = body as unknown as Uint8Array;
      const prefix = encoder.encode(`${id} 0 obj\n`);
      const suffix = encoder.encode('\nendobj\n');
      chunks.push(prefix, raw, suffix);
      offset += prefix.length + raw.length + suffix.length;
    }
  });

  const xrefStart = offset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i += 1) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  xref += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  chunks.push(encoder.encode(xref));

  const total = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const out = new Uint8Array(total);
  let cursor = 0;
  for (const chunk of chunks) {
    out.set(chunk, cursor);
    cursor += chunk.length;
  }
  return out;
}

export async function telechargerRoiPdf(saisie: RoiSaisie, resultat: RoiResultat): Promise<void> {
  const dateLabel = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(new Date());
  let logo: PdfLogo | null = null;
  try {
    logo = await Promise.race([
      chargerLogoJpeg(),
      new Promise<null>((resolve) => {
        window.setTimeout(() => resolve(null), 1500);
      }),
    ]);
  } catch {
    logo = null;
  }
  const bytes = buildRoiPdfBytes(saisie, resultat, dateLabel, logo);
  const blob = new Blob([bytes.slice()], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'estimation-roi-formation-ia-btp.pdf';
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function chargerLogoJpeg(): Promise<PdfLogo | null> {
  const image = new Image();
  image.src = '/images/logo-laure-olivie-formation-ia-btp-source.png';
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 120;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', 0.9),
  );
  if (!blob) return null;
  return {
    bytes: new Uint8Array(await blob.arrayBuffer()),
    width: canvas.width,
    height: canvas.height,
  };
}
