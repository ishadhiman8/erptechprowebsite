import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { COMPANY } from '../data/siteData';

const SITE_URL = 'https://www.gurudesi.com';
const ROORKEE_OFFICE = {
  streetAddress: 'Near Golden Future Library',
  addressLocality: 'Roorkee',
  addressDistrict: 'Haridwar',
  addressRegion: 'Uttarakhand',
  postalCode: '247667',
  addressCountry: 'IN',
  fullAddress: 'Near Golden Future Library, Roorkee, Haridwar, Uttarakhand - 247667',
  geoLat: '29.8543',
  geoLng: '77.8880',
};

const DEFAULT_KEYWORDS = [
  'ERP Tech Pro Roorkee',
  'Website Design in Roorkee',
  'Software Development in Roorkee',
  'Website SEO in Roorkee',
  'Application Development in Roorkee',
  'Web Design Company Roorkee Uttarakhand',
  'Best IT Company in Roorkee Haridwar',
  'www.gurudesi.com',
];

function buildRoorkeeBusinessSchema() {
  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#localbusiness`,
    name: COMPANY.name,
    alternateName: 'ERP Tech Pro Roorkee',
    slogan: COMPANY.tagline,
    description:
      'ERP Tech Pro (Near Golden Future Library, Roorkee, Haridwar, Uttarakhand - 247667) specializes in Website Design, Software Development, Website SEO, and Application Development.',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/logo.png`,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: ROORKEE_OFFICE.streetAddress,
      addressLocality: `${ROORKEE_OFFICE.addressLocality}, ${ROORKEE_OFFICE.addressDistrict}`,
      addressRegion: ROORKEE_OFFICE.addressRegion,
      postalCode: ROORKEE_OFFICE.postalCode,
      addressCountry: ROORKEE_OFFICE.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: ROORKEE_OFFICE.geoLat,
      longitude: ROORKEE_OFFICE.geoLng,
    },
    areaServed: [
      { '@type': 'City', name: 'Roorkee' },
      { '@type': 'AdministrativeArea', name: 'Haridwar' },
      { '@type': 'State', name: 'Uttarakhand' },
      { '@type': 'Country', name: 'India' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:30',
        closes: '18:30',
      },
    ],
    sameAs: [COMPANY.socials.facebook, COMPANY.socials.instagram, COMPANY.socials.youtube],
    serviceType: [
      'Website Design',
      'Software Development',
      'Website SEO',
      'Application Development',
    ],
  };
}

export default function SEO({
  title,
  description,
  keywords = [],
  image = '/logo.png',
  type = 'website',
  breadcrumbs,
  schema,
}) {
  const { pathname } = useLocation();
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_URL}${cleanPath}`;
  const fullTitle = title
    ? `${title} | ERP Tech Pro — Roorkee, Uttarakhand`
    : 'ERP Tech Pro — Website Design, Software Development & SEO in Roorkee, Uttarakhand';

  const baseDesc =
    description ||
    'ERP Tech Pro (Near Golden Future Library, Roorkee, Haridwar, Uttarakhand - 247667) offers Website Design, Software Development, Website SEO, and Application Development.';
  const metaDescription = baseDesc.toLowerCase().includes('roorkee')
    ? baseDesc
    : `${baseDesc} Head Office: ${ROORKEE_OFFICE.fullAddress}.`;

  const keywordList = Array.from(new Set([...(Array.isArray(keywords) ? keywords : []), ...DEFAULT_KEYWORDS]));
  const metaKeywords = keywordList.join(', ');

  const absoluteImage = image?.startsWith('http')
    ? image
    : `${SITE_URL}${image?.startsWith('/') ? image : `/${image || 'logo.png'}`}`;

  const graph = [buildRoorkeeBusinessSchema()];

  if (Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${SITE_URL}${crumb.path === '/' ? '/' : crumb.path}`,
      })),
    });
  }

  if (schema) {
    graph.push(schema);
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return (
    <Helmet htmlAttributes={{ lang: 'en' }}>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <meta name="author" content="ERP Tech Pro — Roorkee, Uttarakhand" />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />

      {/* Local Roorkee Address & Geo SEO Tags */}
      <meta name="geo.region" content="IN-UT" />
      <meta name="geo.placename" content={ROORKEE_OFFICE.fullAddress} />
      <meta name="geo.position" content={`${ROORKEE_OFFICE.geoLat};${ROORKEE_OFFICE.geoLng}`} />
      <meta name="ICBM" content={`${ROORKEE_OFFICE.geoLat}, ${ROORKEE_OFFICE.geoLng}`} />

      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="ERP Tech Pro — Roorkee, Uttarakhand" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:street-address" content={ROORKEE_OFFICE.streetAddress} />
      <meta property="og:locality" content="Roorkee" />
      <meta property="og:region" content="Uttarakhand" />
      <meta property="og:postal-code" content="247667" />
      <meta property="og:country-name" content="India" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={absoluteImage} />

      {/* Structured JSON-LD anchored to Roorkee Office */}
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
}
