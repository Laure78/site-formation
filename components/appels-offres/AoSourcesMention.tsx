import Link from 'next/link';
import { aoPathSources } from '@/lib/ao/routes';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

export function AoSourcesMention() {
  return (
    <p className="text-xs leading-relaxed text-slate-500">
      Sources : BOAMP (DILA), TED (Office des publications de l’UE), DECP (data.gouv.fr).{' '}
      <Link href={aoPathSources()} className={OFC_LINK}>
        Licences et avertissements
      </Link>
      . Informations indicatives : seul l’avis officiel fait foi.
    </p>
  );
}
