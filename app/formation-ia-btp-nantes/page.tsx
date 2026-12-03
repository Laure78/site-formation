import { MetroFormationLandingPage } from '@/components/formation-geo/MetroFormationLandingPage';
import { buildMetroFormationMetadata } from '@/lib/metro-formation-metadata';
import { SERVICE_AREAS } from '@/lib/service-areas';

export const revalidate = 3600;

const AREA = SERVICE_AREAS.nantes;

export const metadata = buildMetroFormationMetadata(AREA);

export default function FormationIaBtpNantesPage() {
  return <MetroFormationLandingPage area={AREA} />;
}