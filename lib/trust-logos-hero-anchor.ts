/**
 * Trouve le bloc hero après lequel poser le bandeau logos.
 * Utilisé par le placement client des pages sans bandeau SSR.
 */

const HERO_BLOCK_SELECTOR = 'section, header';

function isAfter(base: Node, node: Node): boolean {
  return (base.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
}

function articleHeroAnchor(article: Element, h1: HTMLElement): Element {
  const mdx = article.querySelector('.article-mdx');
  if (mdx && isAfter(h1, mdx)) {
    return (mdx.previousElementSibling as Element | null) ?? h1;
  }

  const firstSection = [...article.querySelectorAll('section')].find((section) => isAfter(h1, section));
  if (firstSection) {
    return (firstSection.previousElementSibling as Element | null) ?? h1;
  }

  return h1.parentElement ?? h1;
}

/** Premier bloc hero du contenu principal, ou le fil d’Ariane s’il n’y a pas de H1. */
export function findTrustLogosHeroAnchor(main: HTMLElement): Element | null {
  const h1 = main.querySelector('h1');
  if (!h1) {
    return (
      main.querySelector('nav[aria-label*="Ariane"], nav[aria-label*="ariane"]') ??
      main.firstElementChild
    );
  }

  const labelled =
    h1.id &&
    main.querySelector(
      `section[aria-labelledby="${CSS.escape(h1.id)}"], header[aria-labelledby="${CSS.escape(h1.id)}"]`,
    );
  if (labelled) return labelled;

  const article = h1.closest('article');
  if (article && main.contains(article)) {
    return articleHeroAnchor(article, h1);
  }

  const semantic = h1.closest(HERO_BLOCK_SELECTOR);
  if (semantic && main.contains(semantic)) {
    const nestedSections = semantic.querySelectorAll(':scope > section');
    if (nestedSections.length > 1) {
      const inner = h1.closest(HERO_BLOCK_SELECTOR);
      if (inner && inner !== semantic) return inner;
    }
    return semantic;
  }

  return h1.parentElement;
}

export function pageAlreadyHasTrustLogos(main: HTMLElement): boolean {
  return Boolean(main.querySelector('[data-trust-logos-band], .clients-logos-marquee'));
}

export function trustLogosSlotNeedsBleed(anchor: Element): boolean {
  const parent = anchor.parentElement;
  if (!parent) return false;
  return parent.getBoundingClientRect().width < window.innerWidth - 8;
}
