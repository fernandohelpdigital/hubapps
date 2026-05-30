import { Helmet } from "react-helmet-async";

const SITE_URL = "https://apps.helpdigitalti.com.br";
const SITE_NAME = "HelpDigital App Hub";

interface RouteSEOProps {
  /** Full <title> tag content (already including brand suffix if desired). */
  title: string;
  /** Meta description, max ~160 chars. */
  description: string;
  /** Path starting with "/" — combined with SITE_URL for canonical + og:url. */
  path: string;
  /** Path under /public (e.g. "/og-ninjaone.png"). Defaults to the hub OG. */
  ogImage?: string;
  /** Override og:type (default: website). Use "article" for content pages. */
  ogType?: "website" | "article" | "product";
  /** Alt text for the OG image. */
  ogImageAlt?: string;
}

/**
 * Per-route SEO / OpenGraph tags. Differentiates each subpage from the
 * hub landing so WhatsApp / LinkedIn / X previews show the right title,
 * description and image instead of the generic hub card.
 */
const RouteSEO = ({
  title,
  description,
  path,
  ogImage = "/og-image.png",
  ogType = "website",
  ogImageAlt,
}: RouteSEOProps) => {
  const url = `${SITE_URL}${path}`;
  const imageUrl = `${SITE_URL}${ogImage}`;
  const altText = ogImageAlt ?? title;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:secure_url" content={imageUrl} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={altText} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={altText} />
    </Helmet>
  );
};

export default RouteSEO;
