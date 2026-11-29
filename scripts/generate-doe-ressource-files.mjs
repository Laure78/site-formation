/**
 * Génère les livrables DOE : Word, PDF exemple, Excel checklist, prompt TXT.
 * Usage : node scripts/generate-doe-ressource-files.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { deflateSync, strToU8, zipSync } from 'fflate';
import PDFDocument from 'pdfkit';
import {
  AlignmentType,
  Document,
  Footer,
  Header,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
} from 'docx';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'ressources', 'doe');

const DISCLAIMER =
  "Modèle indicatif à adapter aux pièces contractuelles, à la nature des ouvrages et aux exigences du maître d'ouvrage.";

const PROMPT_IA = `Tu es un assistant documentaire pour une entreprise du BTP en France.
Je constitue le DOE (dossier des ouvrages exécutés) du chantier suivant :
- Nom du chantier : [À COMPLÉTER]
- Lot(s) concerné(s) : [À COMPLÉTER]
- Type de marché : public (CCAG Travaux) / privé
- Références contractuelles : [CCTP / CCAP / clauses MOE — extraits non confidentiels uniquement]

À partir des pièces que je fournis (sans inventer de contenu) :
1. Propose un sommaire DOE aligné sur les exigences indiquées.
2. Classe chaque pièce par chapitre et par lot ; signale les pièces manquantes ou sans indice de révision.
3. Liste les spécifications de pose, notices de maintenance et justificatifs déchets si le marché les exige.
4. Signale les éléments utiles au DIUO sans confondre DOE et DIUO.
5. Ne présente pas le PV de réception comme une pièce à intégrer avant la réception.
6. Rédige une page de garde factuelle (chantier, entreprise titulaire, date, liste des annexes).

${DISCLAIMER}

Je relis et valide chaque élément avant remise.`;

function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: opts.after ?? 160 },
    children: [
      new TextRun({
        text,
        bold: opts.bold,
        italics: opts.italics,
        size: opts.size ?? 22,
      }),
    ],
  });
}

function bullet(text) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 80 },
    children: [new TextRun({ text, size: 22 })],
  });
}

async function writeModeleWord() {
  const doc = new Document({
    sections: [
      {
        properties: {},
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'OFC Création d’Entreprise · Laure Olivié',
                    size: 18,
                    color: '377CF3',
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [p(DISCLAIMER, { size: 16, italics: true })],
          }),
        },
        children: [
          new Paragraph({
            heading: HeadingLevel.TITLE,
            children: [new TextRun({ text: 'DOSSIER DES OUVRAGES EXÉCUTÉS (DOE)', bold: true })],
          }),
          p('Chantier : [À COMPLÉTER]', { bold: true }),
          p('Maître d’ouvrage : [À COMPLÉTER]'),
          p('Maître d’œuvre : [À COMPLÉTER]'),
          p('Entreprise titulaire : [À COMPLÉTER]'),
          p('Date de remise : [À COMPLÉTER]'),
          p('Références marché : [CCAP / CCTP / contrat — selon cas]'),
          p('Type de marché : ☐ Public (CCAG Travaux)   ☐ Privé'),
          p('', { after: 200 }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun('Sommaire type (à adapter)')],
          }),
          bullet('1. Présentation du chantier et des intervenants'),
          bullet('2. Plans et schémas conformes à l’exécution (récolement)'),
          bullet('3. Spécifications de pose et fiches de mise en œuvre'),
          bullet('4. Fiches techniques produits et matériaux'),
          bullet('5. Procès-verbaux d’essais et de mise en service (si exigés)'),
          bullet('6. Notices d’utilisation, entretien et maintenance'),
          bullet('7. Garanties, certificats et attestations demandées'),
          bullet('8. Justificatifs d’évacuation / traçabilité des déchets (si applicable)'),
          bullet('9. Éléments utiles au DIUO (repérage — dossier SPS distinct)'),
          bullet('10. Liste des annexes et index des révisions'),
          p('', { after: 240 }),
          p(DISCLAIMER, { italics: true, bold: true }),
          p(
            'Marché public : vérifiez CCAG Travaux 2021 art. 40.1, 40.2 et calendrier CCAP/CCP. Art. 19.3 : réception.',
            { size: 20 },
          ),
        ],
      },
    ],
  });
  const buf = await Packer.toBuffer(doc);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'modele-doe-batiment.docx'), buf);
}

function writeExemplePdf() {
  return new Promise((resolve, reject) => {
    const file = path.join(OUT_DIR, 'exemple-doe-lot-etancheite-bardage.pdf');
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const stream = fs.createWriteStream(file);
    doc.pipe(stream);
    doc.fontSize(18).fillColor('#377CF3').text('Exemple indicatif — DOE lot étanchéité et bardage', { align: 'left' });
    doc.moveDown();
    doc.fontSize(11).fillColor('#000000');
    doc.text(DISCLAIMER, { align: 'left' });
    doc.moveDown();
    const sections = [
      '1. Plans de récolement toiture-terrasse et façades',
      '2. Fiches systèmes d’étanchéité et de bardage',
      '3. Spécifications de pose et tolerances contractuelles',
      '4. PV d’essais d’étanchéité (si prévus au marché)',
      '5. Notices d’entretien et prescriptions de maintenance',
      '6. Garanties fabricants et attestations demandées',
      '7. Bordereau de suivi des révisions de plans',
      '8. Éléments repérés utiles au DIUO (coordination SPS)',
    ];
    doc.text('Structure pédagogique :', { underline: true });
    doc.moveDown(0.5);
    sections.forEach((s) => doc.text(`• ${s}`));
    doc.moveDown();
    doc.text(
      'Le procès-verbal de réception des travaux n’est pas une pièce à intégrer au DOE avant la réception elle-même.',
    );
    doc.end();
    stream.on('finish', resolve);
    stream.on('error', reject);
  });
}

/** XLSX minimal (Office Open XML) sans dépendance exceljs */
function writeChecklistXlsx() {
  const rows = [
    ['Lot', 'Pièce attendue', 'Reçue (O/N)', 'Indice révision', 'Date', 'Remarque'],
    ['Étanchéité', 'Plans récolement toiture', '', '', '', ''],
    ['Étanchéité', 'Fiches système + pose', '', '', '', ''],
    ['Étanchéité', 'PV essais (si marché)', '', '', '', ''],
    ['Étanchéité', 'Notices maintenance', '', '', '', ''],
    ['Bardage', 'Plans récolement façade', '', '', '', ''],
    ['Bardage', 'Fiches produits', '', '', '', ''],
    ['Commun', 'Garanties fabricants', '', '', '', ''],
    ['Commun', 'Justificatifs déchets (si applicable)', '', '', '', ''],
    ['Commun', 'Éléments repérage DIUO', '', '', '', ''],
  ];

  function escapeXml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  const sheetRows = rows
    .map(
      (row, ri) =>
        `<row r="${ri + 1}">${row
          .map((cell, ci) => {
            const ref = String.fromCharCode(65 + ci) + (ri + 1);
            return `<c r="${ref}" t="inlineStr"><is><t>${escapeXml(cell)}</t></is></c>`;
          })
          .join('')}</row>`,
    )
    .join('');

  const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<sheetData>${sheetRows}</sheetData>
</worksheet>`;

  const files = {
    '[Content_Types].xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`,
    '_rels/.rels': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`,
    'xl/workbook.xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets><sheet name="Checklist DOE" sheetId="1" r:id="rId1"/></sheets>
</workbook>`,
    'xl/_rels/workbook.xml.rels': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
</Relationships>`,
    'xl/worksheets/sheet1.xml': sheetXml,
  };

  const zipEntries = {};
  for (const [name, content] of Object.entries(files)) {
    zipEntries[name] = [deflateSync(strToU8(content), { level: 9 })];
  }
  const xlsx = zipSync(zipEntries, { level: 9 });
  fs.writeFileSync(path.join(OUT_DIR, 'checklist-doe-batiment.xlsx'), Buffer.from(xlsx));
}

function writePromptTxt() {
  const content = `${PROMPT_IA}\n\n---\nSource : laureolivie.fr — ${DISCLAIMER}\n`;
  fs.writeFileSync(path.join(OUT_DIR, 'prompt-ia-doe-batiment.txt'), content, 'utf8');
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  await writeModeleWord();
  await writeExemplePdf();
  writeChecklistXlsx();
  writePromptTxt();
  console.log('[doe-ressource] Fichiers générés dans public/ressources/doe/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});