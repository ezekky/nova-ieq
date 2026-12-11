import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { App } from './App';
import { CHURCH_INFO } from './data/churchData';
import { SITE_PAGES, SITE_URL } from './data/sitePages';

const homeUrl = `${SITE_URL}/`;
const website = { '@id': `${homeUrl}#website` };
const organization = { '@id': `${homeUrl}#organization` };
const church = { '@id': `${homeUrl}#church` };
const siteName = 'Igreja Quadrangular Campo Largo';
const imageUrl = `${SITE_URL}/images/og-fachada.jpg`;
const imageAlt = 'Fachada da Igreja Quadrangular Campo Largo ao entardecer';
const address = {
  '@type': 'PostalAddress',
  streetAddress: CHURCH_INFO.address.street,
  addressLocality: CHURCH_INFO.address.city,
  addressRegion: CHURCH_INFO.address.state,
  postalCode: CHURCH_INFO.address.postalCode,
  addressCountry: 'BR',
};

const siteEntities = [
  {
    ...website,
    '@type': 'WebSite',
    url: homeUrl,
    name: siteName,
    alternateName: CHURCH_INFO.shortName,
    inLanguage: 'pt-BR',
    publisher: organization,
  },
  {
    ...organization,
    '@type': 'Organization',
    url: homeUrl,
    name: CHURCH_INFO.name,
    alternateName: CHURCH_INFO.shortName,
    logo: `${SITE_URL}/images/og-emblema.png`,
    description: CHURCH_INFO.institutional.aboutLead,
    address,
    email: CHURCH_INFO.contact.email,
    telephone: `+${CHURCH_INFO.contact.phoneRaw}`,
    sameAs: [CHURCH_INFO.social.instagram, CHURCH_INFO.social.facebook],
    taxID: CHURCH_INFO.cnpj,
    location: church,
  },
  {
    ...church,
    '@type': 'Church',
    name: siteName,
    url: homeUrl,
    address,
    image: imageUrl,
    hasMap: CHURCH_INFO.maps.googleMapsSearchUrl,
  },
];

type SitePage = (typeof SITE_PAGES)[keyof typeof SITE_PAGES];

function PageHead({ page }: { page: SitePage }) {
  const url = `${SITE_URL}${page.path}`;
  const isHome = page.path === '/';
  const pageEntity = {
    '@type': isHome ? 'WebPage' : 'ContactPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'pt-BR',
    isPartOf: website,
    about: organization,
  };
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': isHome ? [...siteEntities, pageEntity] : [pageEntity],
  };

  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={imageAlt} />
      {isHome && (
        <link
          rel="preload"
          as="image"
          href="/images/fachada.webp"
          imageSrcSet="/images/fachada-960.webp 960w, /images/fachada.webp 1672w"
          imageSizes="100vw"
          type="image/webp"
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
    </>
  );
}

export function renderPages(template: string): { file: string; html: string }[] {
  const headMarker = '<!--page-head-->';
  const rootMarker = '<div id="root"></div>';
  if (!template.includes(headMarker) || !template.includes(rootMarker)) {
    throw new Error('The built HTML is missing a prerender marker.');
  }

  return Object.values(SITE_PAGES).map((page) => ({
    file: page.file,
    html: template
      .replace(headMarker, () => renderToStaticMarkup(<PageHead page={page} />))
      .replace(rootMarker, () => {
        const content = renderToString(<App isBio={page.path === SITE_PAGES.bio.path} />);
        return `<div id="root">${content}</div>`;
      }),
  }));
}
