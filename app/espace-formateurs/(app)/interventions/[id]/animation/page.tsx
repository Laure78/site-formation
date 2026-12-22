import Link from 'next/link';
import { notFound } from 'next/navigation';
import { loadTrainerLinkedSession } from '@/lib/extranet-formateurs/linked-session';
import { TrainerAnimationClient } from '@/components/espace-formateurs/TrainerAnimationClient';
import { LINKS } from '@/lib/internal-links';

export default async function EspaceFormateurAnimationPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ projection?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const loaded = await loadTrainerLinkedSession(id);
  if (!loaded.ok || !loaded.mission) notFound();

  return (
    <div className="space-y-4">
      <Link
        href={`${LINKS.espaceFormateursInterventions}/${id}`}
        className="text-sm font-medium text-[#377CF3] hover:underline"
      >
        Retour à l’intervention
      </Link>
      <TrainerAnimationClient
        mission={loaded.mission}
        version={loaded.version}
        resources={loaded.resources}
        participants={loaded.participants}
        publishedResources={loaded.publishedResources}
        sheets={loaded.sheets}
        projection={sp.projection === '1'}
      />
    </div>
  );
}
