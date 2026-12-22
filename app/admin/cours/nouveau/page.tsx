import { redirect } from 'next/navigation';

/** Ancienne URL non branchée : la création réelle est `/admin/formations/nouveau`. */
export default function AdminCoursNouveauRedirectPage() {
  redirect('/admin/formations/nouveau');
}
