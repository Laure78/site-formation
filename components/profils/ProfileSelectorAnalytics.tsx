'use client';

import { useEffect } from 'react';
import { trackProfilEvent } from '@/lib/ga4-profils';

/** Mesure la vue de section et les clics cartes — sans donnée personnelle. */
export function ProfileSelectorAnalytics() {
  useEffect(() => {
    const section = document.getElementById('accueil-profils');
    if (!section) return;

    let viewed = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (viewed) return;
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.35)) {
          viewed = true;
          trackProfilEvent('profile_section_view', { src: 'accueil-profils' });
          observer.disconnect();
        }
      },
      { threshold: [0.35] },
    );
    observer.observe(section);

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const card = target.closest<HTMLAnchorElement>('a[data-profil-card]');
      if (!card) return;
      const profile = card.dataset.profilCard;
      if (!profile) return;
      trackProfilEvent('profile_card_click', {
        profile,
        src: 'accueil-profils',
        cta: 'card',
      });
    };
    section.addEventListener('click', onClick);

    return () => {
      observer.disconnect();
      section.removeEventListener('click', onClick);
    };
  }, []);

  return null;
}
