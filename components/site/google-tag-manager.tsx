import Script from 'next/script'
import { CONSENT_COOKIE, CONSENT_VERSION } from '@/lib/consent'

const GTM_ID = 'GTM-MKR4L6LP'

/**
 * Basic Consent Mode v2: every non-essential purpose defaults to denied worldwide, and gtm.js is not
 * requested at all until the visitor grants analytics or marketing consent. A returning visitor's
 * stored choice is applied before GTM loads. The consent banner calls window.__soinixLoadGtm()
 * after a new grant. There is intentionally no <noscript> GTM iframe: it would load without consent.
 */
const GTM_BOOTSTRAP = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=window.gtag||gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted'});
gtag('set','ads_data_redaction',true);
gtag('set','url_passthrough',false);
window.__soinixLoadGtm=function(){
if(window.__soinixGtmLoaded)return;
window.__soinixGtmLoaded=true;
dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';document.head.appendChild(s);
};
(function(){try{
var m=document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=([^;]*)/);if(!m)return;
var c=JSON.parse(decodeURIComponent(m[1]));if(c.v!==${CONSENT_VERSION})return;
var a=c.a===1?'granted':'denied',k=c.m===1?'granted':'denied';
gtag('consent','update',{analytics_storage:a,ad_storage:k,ad_user_data:k,ad_personalization:k});
dataLayer.push({event:'consent_update',consent_analytics:a,consent_marketing:k});
if(c.a===1||c.m===1)window.__soinixLoadGtm();
}catch(e){}})();
`

export function GoogleTagManager() {
  return (
    <Script id="gtm-bootstrap" strategy="afterInteractive">
      {GTM_BOOTSTRAP}
    </Script>
  )
}
