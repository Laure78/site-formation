/**
 * Provisionne l’espace extranet Christophe DELGERY + dépose les pièces.
 *
 * Usage :
 *   node --env-file=.env.local scripts/provision-christophe-delgery.mjs
 *   node --env-file=.env.local scripts/provision-christophe-delgery.mjs --invite
 */
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const DOCS_ROOT = join(ROOT, '.private/christophe-delgery');
const BUCKET = 'extranet-formateurs';
const INVITE = process.argv.includes('--invite');

const EMAIL = 'chrisdelgery@gmail.com';
const PROFILE = {
  first_name: 'Christophe',
  last_name: 'DELGERY',
  phone: '06 51 05 18 42',
  specialty: 'Appels d’offres, conformité, CCTP, logistique chantier, IA & automatisation BTP',
  siret: '13363753800017',
  siren: '133637538',
  company_name: 'DELGERY Christophe (EI)',
  nda_number: null,
  nda_status: 'submitted_pending',
  status: 'onboarding',
  requires_urssaf_vigilance: false,
  requires_rc_pro: true,
  requires_qualiopi_certificate: false,
  requires_pedagogy_proof: true,
  btp_experience_years: 13,
  btp_experience_summary:
    'Plus de 13 ans d’expérience B2B / terrain BTP : manager logistique Vinci Construction & Bouygues Bâtiment (Bateg), supply chain, conformité.',
  ia_tools_summary:
    'IA générative (ChatGPT, Claude), automatisation (n8n), NotebookLM, formation Académie Millenium / Theyo.',
  pedagogy_summary:
    'Coach RNCP, certificat formateur UNOW / ISFORM, attestation sur l’honneur d’expérience de formateur.',
  admin_validation_status: 'in_review',
  admin_notes:
    'Dossier importé depuis Drive (18/12/2026). NDA : déclaration déposée le 04/12/2026 (SRC IDF), numéro NDA en attente.',
};

/** @type {{ path: string, doc_type: string }[]} */
const DOC_MAP = [
  { path: 'Administratif/CV_Formateur-IA_C.Delgery_BTP.pdf', doc_type: 'cv' },
  {
    path: 'Administratif/Export_Portail_Data_DELGERY_Du_15-12-2026.pdf',
    doc_type: 'siret_proof',
  },
  {
    path: 'Administratif/Avis_de_situation_13363753800017_15_12_2026 13_13_08.pdf',
    doc_type: 'other',
  },
  { path: 'Experience-BTP/CERTIFICAT TRAVAIL-Bateg.pdf', doc_type: 'btp_experience' },
  { path: 'Experience-BTP/Paie mai-09.pdf', doc_type: 'other' },
  { path: 'Experience-BTP/Paie mai-10.pdf', doc_type: 'other' },
  {
    path: "Administratif/Attestation sur l'honneur – Expérience de formateur.pdf",
    doc_type: 'pedagogy_proof',
  },
  { path: 'Formations/Diplome-Ingenieur-C.DELGERY.pdf', doc_type: 'diploma_or_cert' },
  { path: 'Formations/Certificat ISFORM M. Delgery.pdf', doc_type: 'other' },
  { path: 'Formations/MHD Titre RNCP C.Delgery.pdf', doc_type: 'other' },
  {
    path: 'Formations/certificat-millenium-christophe-delgery.pdf',
    doc_type: 'other',
  },
  {
    path: 'Formations/Certificat-unow-Formateur-168323620028985399.pdf',
    doc_type: 'other',
  },
  { path: "Administratif/Outils d'IA maîtrisés.pdf", doc_type: 'ia_competencies' },
  { path: 'Administratif/Accusé enregistrement NDA.pdf', doc_type: 'nda_proof' },
  { path: 'Administratif/RIB-CDE-2025.pdf', doc_type: 'other' },
  { path: 'Administratif/Memento-fiscal.png', doc_type: 'other' },
];

const MIME = {
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error('❌ NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY requis.');
  process.exit(1);
}

const admin = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

function resolveDocPath(rel) {
  const direct = join(DOCS_ROOT, rel);
  try {
    statSync(direct);
    return direct;
  } catch {
    // NFD/NFC filename variants (Accusé, Expérience…)
    const dir = join(DOCS_ROOT, rel.split('/').slice(0, -1).join('/'));
    const wanted = basename(rel);
    const files = readdirSync(dir);
    const match = files.find(
      (f) =>
        f === wanted ||
        f.normalize('NFC') === wanted.normalize('NFC') ||
        f.normalize('NFD') === wanted.normalize('NFD') ||
        f.includes(wanted.slice(0, 20)) ||
        wanted.includes(f.slice(0, 20))
    );
    if (match) return join(dir, match);
    throw new Error(`Fichier introuvable : ${rel}`);
  }
}

async function findUserByEmail(email) {
  let page = 1;
  for (;;) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const found = data.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
    if (found) return found;
    if (data.users.length < 200) return null;
    page += 1;
    if (page > 50) return null;
  }
}

async function ensureAuth() {
  let user = await findUserByEmail(EMAIL);
  if (user) {
    console.log(`ℹ️  Auth existant : ${user.id}`);
    return user;
  }
  if (!INVITE) {
    console.log('ℹ️  Pas de compte Auth (relancer avec --invite pour envoyer l’invitation).');
    return null;
  }
  const { data, error } = await admin.auth.admin.inviteUserByEmail(EMAIL, {
    data: { full_name: 'Christophe DELGERY' },
  });
  if (error) throw error;
  console.log('✅ Invitation Auth envoyée à', EMAIL);
  return data.user;
}

async function ensureProfile(userId) {
  if (!userId) return;
  const { data: existing } = await admin
    .from('profiles')
    .select('id, role')
    .eq('id', userId)
    .maybeSingle();
  if (!existing) {
    const { error } = await admin.from('profiles').insert({
      id: userId,
      email: EMAIL,
      full_name: 'Christophe DELGERY',
      role: 'formateur',
      updated_at: new Date().toISOString(),
    });
    if (error) throw error;
    console.log('✅ Profil formateur créé');
    return;
  }
  if (existing.role !== 'admin' && existing.role !== 'formateur') {
    const { error } = await admin
      .from('profiles')
      .update({ role: 'formateur', email: EMAIL, full_name: 'Christophe DELGERY' })
      .eq('id', userId);
    if (error) throw error;
    console.log('✅ Profil promu formateur');
  } else {
    console.log(`ℹ️  Profil OK (rôle ${existing.role})`);
  }
}

async function ensureTrainer(userId) {
  const { data: row, error: selErr } = await admin
    .from('extranet_trainers')
    .select('id, user_id, status')
    .eq('email', EMAIL)
    .maybeSingle();
  if (selErr) throw selErr;

  const payload = {
    ...PROFILE,
    email: EMAIL,
    user_id: userId ?? row?.user_id ?? null,
    activated_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  if (!row) {
    const { data, error } = await admin
      .from('extranet_trainers')
      .insert(payload)
      .select('id')
      .single();
    if (error) throw error;
    console.log('✅ Dossier extranet créé :', data.id);
    await admin.from('extranet_audit_log').insert({
      trainer_id: data.id,
      actor_id: userId,
      action: 'trainer_invited',
      details: { email: EMAIL, source: 'provision-christophe-delgery.mjs' },
    });
    return data.id;
  }

  const { error } = await admin.from('extranet_trainers').update(payload).eq('id', row.id);
  if (error) throw error;
  console.log('✅ Dossier extranet mis à jour :', row.id);
  return row.id;
}

async function uploadDoc(trainerId, absPath, docType) {
  const filename = basename(absPath);
  const ext = extname(filename).toLowerCase();
  const mime = MIME[ext] || 'application/octet-stream';
  const buffer = readFileSync(absPath);

  const { data: prev } = await admin
    .from('extranet_trainer_documents')
    .select('id, version')
    .eq('trainer_id', trainerId)
    .eq('doc_type', docType)
    .neq('status', 'superseded')
    .order('version', { ascending: false })
    .limit(1)
    .maybeSingle();

  // Pour "other", on empile sans superseder la dernière pièce "other"
  const isOther = docType === 'other';
  const nextVersion = isOther ? (prev?.version ?? 0) + 1 : (prev?.version ?? 0) + 1;
  const path = `${trainerId}/${docType}/v${nextVersion}-${randomUUID()}${ext || '.bin'}`;

  const { error: upErr } = await admin.storage.from(BUCKET).upload(path, buffer, {
    contentType: mime,
    upsert: false,
  });
  if (upErr) throw new Error(`Storage ${filename}: ${upErr.message}`);

  const { data: inserted, error: insErr } = await admin
    .from('extranet_trainer_documents')
    .insert({
      trainer_id: trainerId,
      doc_type: docType,
      storage_path: path,
      original_filename: filename.slice(0, 255),
      mime_type: mime,
      file_size_bytes: buffer.length,
      version: nextVersion,
      status: 'pending',
    })
    .select('id')
    .single();
  if (insErr || !inserted) throw new Error(`DB ${filename}: ${insErr?.message}`);

  if (!isOther && prev?.id) {
    await admin
      .from('extranet_trainer_documents')
      .update({ status: 'superseded', superseded_by: inserted.id })
      .eq('id', prev.id);
  }

  await admin.from('extranet_document_events').insert({
    document_id: inserted.id,
    trainer_id: trainerId,
    event_type: !isOther && prev?.id ? 'replaced' : 'uploaded',
    actor_id: null,
    payload: { doc_type: docType, version: nextVersion, source: 'drive-import' },
  });

  console.log(`  ✓ ${docType} ← ${filename}`);
}

async function main() {
  console.log(`\n—— Provision Christophe DELGERY (${EMAIL}) ——\n`);
  console.log('Docs locaux :', DOCS_ROOT);

  const user = await ensureAuth();
  await ensureProfile(user?.id ?? null);
  const trainerId = await ensureTrainer(user?.id ?? null);

  console.log('\nDépôt des documents…');
  for (const item of DOC_MAP) {
    try {
      const abs = resolveDocPath(item.path);
      await uploadDoc(trainerId, abs, item.doc_type);
    } catch (err) {
      console.error(`  ✗ ${item.path} :`, err instanceof Error ? err.message : err);
    }
  }

  const { count } = await admin
    .from('extranet_trainer_documents')
    .select('id', { count: 'exact', head: true })
    .eq('trainer_id', trainerId)
    .neq('status', 'superseded');

  console.log(`\n✅ Terminé — dossier ${trainerId}`);
  console.log(`   Pièces actives : ${count ?? '?'}`);
  console.log('   Admin : /admin/formateurs/' + trainerId);
  console.log('   Connexion formateur : /espace-formateurs/connexion');
}

main().catch((err) => {
  console.error('❌', err instanceof Error ? err.message : err);
  process.exit(1);
});
