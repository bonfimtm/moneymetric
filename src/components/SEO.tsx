import { Helmet } from 'react-helmet-async';

const SITE_URL =
  import.meta.env.VITE_SITE_URL || 'https://moneymetric-f7c47.web.app';

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
}

const DEFAULT_TITLE = 'Calculadora de hipoteca — Amortización francesa';
const DEFAULT_DESCRIPTION =
  'Calcula las cuotas mensuales y los intereses totales de tu hipoteca con el sistema de amortización francés. Gratis, rápido y fácil de usar.';

export function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = '/',
}: SEOProps) {
  const url = `${SITE_URL.replace(/\/$/, '')}${path}`;
  const fullTitle =
    title === DEFAULT_TITLE ? title : `${title} | Calculadora de hipoteca`;

  return (
    <Helmet>
      <html lang="es" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:locale" content="es_ES" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Calculadora de hipoteca" />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Calculadora de hipoteca',
          description: DEFAULT_DESCRIPTION,
          url,
          inLanguage: 'es-ES',
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'Any',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
          },
        })}
      </script>
    </Helmet>
  );
}
