const ACRONYMS = {
  sms: 'SMS', rcs: 'RCS', ivr: 'IVR', api: 'API', otp: 'OTP', dlt: 'DLT', crm: 'CRM',
  cpaas: 'CPaaS', erp: 'ERP', ums: 'UMS', bfsi: 'BFSI', hr: 'HR', ngo: 'NGO', fmcg: 'FMCG',
  pii: 'PII', sdk: 'SDK', sdks: 'SDKs', rest: 'REST', smpp: 'SMPP', csat: 'CSAT', webrtc: 'WebRTC',
  whatsapp: 'WhatsApp', shopify: 'Shopify', woocommerce: 'WooCommerce', zoho: 'Zoho', hubspot: 'HubSpot',
  moengage: 'MoEngage', webengage: 'WebEngage', clevertap: 'CleverTap', leadsquared: 'LeadSquared',
  freshdesk: 'Freshdesk', zapier: 'Zapier', pabbly: 'Pabbly', intercom: 'Intercom', jira: 'Jira'
};

function slugToTitle(slug) {
  const clean = String(slug || '').split('/').pop()
    .replace(/ai-chatbot/g, 'automated-chatbot')
    .replace(/ai-agent/g, 'automated-solution')
    .replace(/ai-voice-bot/g, 'automated-voice-bot')
    .replace(/voice-ai/g, 'cloud-voice')
    .replace(/icpaas/g, 'target-advertising');
  return clean
    .split('-')
    .filter(Boolean)
    .map(w => ACRONYMS[w.toLowerCase()] || (w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}

function getDetailMeta(url) {
  const path = url.pathname.replace(/\.html$/, '');
  const sp = url.searchParams;

  if (path === '/service-detail') {
    const slug = sp.get('slug');
    if (!slug) return null;
    const heading = slugToTitle(slug);
    return {
      canonical: `https://targetadv.in/service-detail?slug=${encodeURIComponent(slug)}`,
      title: `${heading} | Target Advertising`,
      desc: `Deploy ${heading} with Target Advertising — backed by 17+ years of campaign expertise, TRAI/DLT compliance, and 99.9% uptime SLA.`,
      heading,
      h1Selector: 'h1#srvTitle'
    };
  }

  if (path === '/industry-detail') {
    const slug = sp.get('slug');
    if (!slug) return null;
    const heading = slugToTitle(slug);
    return {
      canonical: `https://targetadv.in/industry-detail?slug=${encodeURIComponent(slug)}`,
      title: `${heading} | Target Advertising`,
      desc: `Discover how Indian businesses use ${heading} by Target Advertising to automate alerts, boost conversions, and capture leads 24/7.`,
      heading,
      h1Selector: 'h1#indTitle'
    };
  }

  if (path === '/blog-detail') {
    const slug = sp.get('slug');
    if (!slug) return null;
    const heading = slugToTitle(slug);
    return {
      canonical: `https://targetadv.in/blog-detail?slug=${encodeURIComponent(slug)}`,
      title: `${heading} | Target Advertising Blog`,
      desc: `Practical guide to ${heading} by Target Advertising — Official WhatsApp Business API, RCS Messaging, Bulk SMS & Cloud IVR.`,
      heading,
      h1Selector: 'h1#artTitle'
    };
  }

  if (path === '/guide-detail') {
    const slug = sp.get('slug');
    const app = sp.get('app');
    const guide = sp.get('guide');
    if (!slug && !app && !guide) return null;
    const raw = guide || slug || app;
    const heading = slugToTitle(raw);
    const qs = slug
      ? `slug=${encodeURIComponent(slug)}`
      : `app=${encodeURIComponent(app || '')}${guide ? '&guide=' + encodeURIComponent(guide) : ''}`;
    return {
      canonical: `https://targetadv.in/guide-detail?${qs}`,
      title: `${heading} | Integration Guide — Target Advertising`,
      desc: `${heading} — step-by-step setup guide to connect with Target Advertising WhatsApp Business API, RCS, and Bulk SMS.`,
      heading,
      h1Selector: 'h1#guideTitle'
    };
  }

  if (path === '/integration-detail') {
    const app = sp.get('app');
    if (!app) return null;
    const heading = slugToTitle(app);
    return {
      canonical: `https://targetadv.in/integration-detail?app=${encodeURIComponent(app.toLowerCase())}`,
      title: `${heading} Integration | Target Advertising`,
      desc: `Connect ${heading} with Target Advertising for Official WhatsApp Business API, RCS Messaging, Bulk SMS & Cloud IVR automation.`,
      heading: `${heading} Integration`,
      h1Selector: 'h1#intTitle'
    };
  }

  return null;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const meta = getDetailMeta(url);
  if (!meta) {
    return context.next();
  }

  const response = await context.next();
  const contentType = response.headers.get('Content-Type') || '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  return new HTMLRewriter()
    .on('link[rel="canonical"]', {
      element(el) { el.setAttribute('href', meta.canonical); }
    })
    .on('meta[property="og:url"]', {
      element(el) { el.setAttribute('content', meta.canonical); }
    })
    .on('meta[property="og:title"]', {
      element(el) { el.setAttribute('content', meta.title); }
    })
    .on('meta[name="description"]', {
      element(el) { el.setAttribute('content', meta.desc); }
    })
    .on('meta[property="og:description"]', {
      element(el) { el.setAttribute('content', meta.desc); }
    })
    .on('title', {
      element(el) { el.setInnerContent(meta.title); }
    })
    .on(meta.h1Selector, {
      element(el) { el.setInnerContent(meta.heading); }
    })
    .transform(response);
}
