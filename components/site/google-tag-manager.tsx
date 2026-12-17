import Script from 'next/script'

const GTM_ID = 'GTM-MKR4L6LP'

/**
 * Regions where opt-in consent is legally required before analytics or advertising storage
 * (EEA, United Kingdom, Switzerland). Everywhere else defaults to granted.
 */
const OPT_IN_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV',
  'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
]

/**
 * Consent Mode v2 defaults are queued before gtm.js is requested, so every tag in the container
 * sees them on first evaluation. A consent banner can later call
 * gtag('consent', 'update', { ... }) to grant storage in opt-in regions.
 */
const GTM_BOOTSTRAP = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=window.gtag||gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',region:${JSON.stringify(OPT_IN_REGIONS)},wait_for_update:500});
gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted',functionality_storage:'granted',personalization_storage:'granted',security_storage:'granted'});
gtag('set','ads_data_redaction',true);
gtag('set','url_passthrough',false);
dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
(function(d){var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';d.head.appendChild(s);})(document);
`

export function GoogleTagManager() {
  return (
    <Script id="gtm-bootstrap" strategy="afterInteractive">
      {GTM_BOOTSTRAP}
    </Script>
  )
}

export function GoogleTagManagerNoScript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  )
}
