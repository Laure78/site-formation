'use client';

import dynamic from 'next/dynamic';

const FormationsCatalogueMobileBar = dynamic(
  () =>
    import('@/components/formations/catalogue-2027/FormationsCatalogueMobileBar').then((mod) => ({
      default: mod.FormationsCatalogueMobileBar,
    })),
  { ssr: false },
);

/** Barre sticky mobile — hors chemin critique (catalogue uniquement). */
export function FormationsCatalogueMobileBarDeferred() {
  return <FormationsCatalogueMobileBar />;
}