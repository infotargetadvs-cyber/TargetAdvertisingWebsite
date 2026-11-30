// Complete Route Database for Target Advertising (151 Services, 55 Industries, 64 Blogs, 12 Guides)
(function () {
  const servicesSlugs = [
    "whatsapp-service-provider-vadodara","whatsapp-service-provider-delhi","whatsapp-marketing-software-mumbai",
    "whatsapp-chatbot-solutions-bangalore","whatsapp-api-services-hyderabad","whatsapp-business-solutions-chennai",
    "whatsapp-service-provider-kolkata","whatsapp-service-provider-pune","whatsapp-service-provider-ahmedabad",
    "whatsapp-service-provider-surat","whatsapp-service-provider-noida","whatsapp-service-provider-lucknow",
    "whatsapp-solutions-kanpur","whatsapp-service-provider-nagpur","whatsapp-service-provider-indore",
    "whatsapp-service-provider-bhopal","whatsapp-ai-chatbot-builder","whatsapp-ai-agent-customer-support",
    "whatsapp-ai-bot","whatsapp-smart-lead-qualification","whatsapp-ai-product-recommendation",
    "whatsapp-no-code-workflow-builder","whatsapp-drag-drop-flow-creator","whatsapp-shared-team-inbox",
    "whatsapp-broadcast-campaign-manager","whatsapp-api-for-web-apps","whatsapp-webhook-integration-engine",
    "whatsapp-api-for-software-developers","whatsapp-crm-smart-automation","whatsapp-integration-for-shopify",
    "whatsapp-automation-for-woocommerce","whatsapp-crm-connector-zoho-hubspot","whatsapp-official-green-tick-verification",
    "whatsapp-click-to-chat-ads-automation","whatsapp-interactive-catalog-solutions","bulk-sms-services-in-india",
    "whatsapp-api-service-provider","bulk-sms-rates-in-india","india-bulk-sms","rcs-service-provider",
    "bulk-message-in-india","whatsapp-marketing-in-india","best-sms-provider-in-india","ivr-services-in-india",
    "ivr-virtual-number","missed-call-alert-service","voice-chatbot-ai-bot","missed-call-service-provider",
    "smart-ivr-solutions","click-to-call-solutions","voice-broadcasting","cpaas-solutions","cpaas-provider",
    "cpaas-api-provider-india","omnichannel-marketing","omni-channel-in-retail-industry","cpaas-companies-in-india",
    "whatsapp-business-api","customer-engagement-platform","cloud-telephony","pan-india-coverage",
    "bulk-sms-service-provider-in-india","best-sms-service-provider-in-india","bulk-message-service-india",
    "nationwide-delivery-network","multi-language-messaging","enterprise-grade-infrastructure","dlt-compliant-gateway",
    "ai-voice-bot","click-to-call-api","cloud-call-center-software","cloud-ivr-system","otp-voice-fallback",
    "outbound-dialer-system","real-time-call-analytics","toll-free-number-services","virtual-phone-number",
    "voice-broadcasting-solution","voice-call-api-for-developers","voice-ivr-api-services-hyderabad",
    "voice-ivr-business-solutions-chennai","voice-ivr-marketing-software-mumbai","voice-ivr-service-provider-ahmedabad",
    "voice-ivr-service-provider-bhopal","voice-ivr-service-provider-delhi","voice-ivr-service-provider-indore",
    "voice-ivr-service-provider-kolkata","voice-ivr-service-provider-lucknow","voice-ivr-service-provider-nagpur",
    "voice-ivr-service-provider-noida","voice-ivr-service-provider-pune","voice-ivr-service-provider-surat",
    "voice-ivr-service-provider-vadodara","voice-ivr-solutions-bangalore","voice-ivr-solutions-kanpur",
    "dlt-registration-assistance","high-volume-otp-gateway","promotional-sms-gateway","shortcode-longcode-services",
    "sms-api-for-developers","sms-api-services-hyderabad","sms-business-solutions-chennai","sms-campaign-analytics",
    "sms-consent-manager","sms-gateway-api","sms-gateway-solutions-bangalore","sms-marketing-software-mumbai",
    "sms-marketing-software","sms-service-provider-ahmedabad","sms-service-provider-bhopal","sms-service-provider-delhi",
    "sms-service-provider-indore","sms-service-provider-kolkata","sms-service-provider-lucknow","sms-service-provider-nagpur",
    "sms-service-provider-noida","sms-service-provider-pune","sms-service-provider-surat","sms-service-provider-vadodara",
    "sms-solutions-kanpur","sms-webhook-integration-engine","transactional-sms-routes","unicode-multilanguage-sms",
    "rcs-analytics-performance-reports","rcs-api-for-developers","rcs-api-services-hyderabad","rcs-broadcast-campaign-manager",
    "rcs-business-messaging-api","rcs-business-solutions-chennai","rcs-carousel-messages","rcs-chatbot-builder",
    "rcs-chatbot-solutions-bangalore","rcs-customer-feedback-csat-survey","rcs-ecommerce-catalog-solutions",
    "rcs-interactive-rich-cards","rcs-marketing-software-mumbai","rcs-otp-transactional-alerts","rcs-service-provider-ahmedabad",
    "rcs-service-provider-bhopal","rcs-service-provider-delhi","rcs-service-provider-indore","rcs-service-provider-kolkata",
    "rcs-service-provider-lucknow","rcs-service-provider-nagpur","rcs-service-provider-noida","rcs-service-provider-pune",
    "rcs-service-provider-surat","rcs-service-provider-vadodara","rcs-solutions-kanpur","rcs-verified-sender-profile",
    "rcs-webhook-integration-engine"
  ];

  const industriesSlugs = [
    "whatsapp-api-for-hospitals","whatsapp-api-for-banks","whatsapp-api-for-ecommerce","whatsapp-api-for-real-estate",
    "whatsapp-api-for-education","whatsapp-api-for-travel","whatsapp-api-for-restaurants","whatsapp-api-for-insurance",
    "whatsapp-api-for-automobile","whatsapp-api-for-government","sms-for-banks","sms-for-hospitals","sms-for-ecommerce",
    "sms-for-education","sms-for-logistics","sms-for-retail","sms-for-fmcg","sms-for-political-campaigns",
    "sms-for-fitness","sms-for-ngo","voice-ai-for-insurance","ivr-for-hospitals","voice-ai-for-banking",
    "ivr-for-telecom","voice-ai-for-ecommerce","ivr-for-hotels","voice-ai-for-hr","ivr-for-utility",
    "voice-ai-for-real-estate","ivr-for-transport","rcs-for-retail","rcs-for-banks","rcs-for-travel",
    "rcs-for-food-delivery","rcs-for-automobile","rcs-for-pharma","rcs-for-electronics","rcs-for-media",
    "rcs-for-real-estate","rcs-for-edtech","cpaas-for-logistics","cpaas-for-fintech","cpaas-for-saas",
    "cpaas-for-healthcare","cpaas-for-manufacturing","cpaas-for-gaming","cpaas-for-agriculture","cpaas-for-legal",
    "cpaas-for-events","cpaas-for-coworking","ai-chatbot-for-jewellery","ai-chatbot-for-coaching",
    "ai-chatbot-for-salon","ai-chatbot-for-matrimony","ai-chatbot-for-stock-trading"
  ];

  const blogSlugs = [
    "future-of-rcs-messaging","whatsapp-business-api-integration","bulk-sms-campaigns-best-practices",
    "ai-powered-chatbots-customer-service","native-crm-integrations-workflow","multi-channel-messaging-strategy",
    "interactive-product-catalogs","dynamic-image-personalization","in-chat-forms-data-capture",
    "regulatory-compliance-pii-security","what-is-a-messaging-api-and-how-do-you-send-sms-whatsapp-and-rcs-from-one-place",
    "how-do-you-add-sms-otp-and-whatsapp-to-your-app-a-developer-s-guide-rest-smpp-and-sdks",
    "what-is-a-webhook-and-how-is-it-different-from-an-api-in-plain-english",
    "how-do-you-integrate-whatsapp-with-shopify-woocommerce-and-your-crm",
    "what-is-whatsapp-automation-and-how-do-you-set-it-up-without-code",
    "how-do-you-get-orders-and-recover-carts-from-whatsapp-for-an-e-commerce-business",
    "how-do-you-reduce-appointment-no-shows-with-whatsapp-and-sms-reminders",
    "which-is-the-best-otp-provider-and-how-do-banks-send-instant-secure-alerts",
    "which-is-the-best-whatsapp-business-api-provider-in-india-what-to-actually-look-for",
    "do-you-really-need-omnichannel-messaging-what-the-data-says-about-whatsapp-sms-rcs",
    "what-is-dlt-registration-and-why-do-so-many-business-messages-fail-to-deliver",
    "how-do-you-get-a-whatsapp-business-api-account-and-how-long-does-it-take",
    "what-support-should-you-expect-from-a-whatsapp-cpaas-provider-in-india",
    "how-do-you-get-the-whatsapp-green-tick-and-why-does-verified-messaging-matter",
    "rcs-vs-sms-vs-whatsapp-vs-voice-which-messaging-channel-should-you-use",
    "how-do-you-connect-google-sheets-to-whatsapp-custom-google-oauth-vs-zapier-vs-a-chatbot-builder",
    "how-does-a-whatsapp-chatbot-manage-multiple-webhooks-to-pull-live-api-data-into-automated-chats",
    "how-do-you-automate-whatsapp-replies-with-ai-using-the-text-message-api",
    "how-to-send-webengage-campaigns-on-whatsapp-via-target-advertising",
    "how-to-deliver-clevertap-campaigns-on-whatsapp-sms-and-rcs-via-target-advertising",
    "how-to-deliver-moengage-journeys-on-whatsapp-via-target-advertising",
    "whatsapp-order-and-shipping-alerts-for-shopify-via-target-advertising",
    "woocommerce-cart-recovery-on-whatsapp-with-target-advertising",
    "connect-any-app-to-whatsapp-with-zapier-and-target-advertising",
    "pabbly-connect-to-whatsapp-automations-via-target-advertising",
    "make-integromat-whatsapp-scenarios-via-target-advertising",
    "how-to-send-whatsapp-from-google-sheets-with-target-advertising",
    "zoho-crm-whatsapp-notifications-via-target-advertising",
    "hubspot-workflows-to-whatsapp-with-target-advertising",
    "freshsales-lead-alerts-on-whatsapp-via-target-advertising",
    "freshdesk-ticket-updates-on-whatsapp-via-target-advertising",
    "extend-intercom-conversations-to-whatsapp-via-target-advertising",
    "jira-alerts-on-whatsapp-via-target-advertising",
    "zoho-projects-updates-on-whatsapp-via-target-advertising",
    "normal-bulk-sms-vs-target-advertising-rcs-messaging",
    "telecalling-team-vs-target-advertising-voice-bot",
    "different-software-portals-vs-target-advertising-unified-omni-dashboard",
    "free-whatsapp-business-app-vs-target-advertising-official-whatsapp-api",
    "simple-automated-chatbot-vs-target-advertising-smart-ai-chatbot",
    "excel-sheets-data-sync-vs-target-advertising-real-time-crm-integration",
    "otp-delivery-failures-vs-target-advertising-smart-otp-routing",
    "manual-dlt-registration-vs-target-advertising-managed-compliance-support",
    "spam-bulk-broadcast-vs-target-advertising-personalized-triggered-messaging",
    "office-telephone-lines-vs-target-advertising-cloud-ivr-system",
    "traditional-phone-calls-vs-target-advertising-webrtc-browser-calling",
    "normal-customer-support-calls-vs-target-advertising-in-app-voice-ai",
    "manual-lead-qualification-vs-target-advertising-lead-filtering",
    "customer-support-email-vs-target-advertising-whatsapp-chat-support",
    "press-1-press-2-ivr-vs-target-advertising-conversational-voice-ivr",
    "manual-follow-up-calls-vs-target-advertising-automated-whatsapp-reminders",
    "standard-telecom-routing-vs-target-advertising-real-time-voice-synthesis",
    "paper-token-system-vs-target-advertising-whatsapp-appointment-booking",
    "international-sms-roaming-cost-vs-target-advertising-global-whatsapp-messaging",
    "disconnected-sales-data-vs-target-advertising-live-campaign-analytics-dashboard"
  ];

  const guideSlugs = [
    "integrations/shopify/guides/whatsapp-automation",
    "integrations/shopify/guides/shopify-flow",
    "integrations/shopify/guides/shopify-webpush",
    "integrations/zapier/guides/google-forms-to-whatsapp",
    "integrations/zapier/guides/google-sheets-to-whatsapp",
    "integrations/pabbly/guides/google-forms-to-whatsapp-to-sheets",
    "integrations/pabbly/guides/google-sheets-to-whatsapp",
    "integrations/zoho/guides/zoho-crm-lead-alerts",
    "integrations/googlesheet/guides/google-sheets-bulk-send",
    "integrations/clevertap/guides/clevertap-push-setup",
    "integrations/moengage/guides/moengage-rcs-connector",
    "integrations/webengage/guides/webengage-webhook-setup"
  ];

  const acronyms = {
    sms:'SMS', rcs:'RCS', ivr:'IVR', api:'API', otp:'OTP', dlt:'DLT', crm:'CRM',
    cpaas:'CPaaS', erp:'ERP', ums:'UMS', bfsi:'BFSI', hr:'HR', ngo:'NGO', fmcg:'FMCG',
    pii:'PII', sdk:'SDK', sdks:'SDKs', rest:'REST', smpp:'SMPP', csat:'CSAT', webrtc:'WebRTC',
    whatsapp:'WhatsApp', shopify:'Shopify', woocommerce:'WooCommerce', zoho:'Zoho', hubspot:'HubSpot'
  };

  function slugToTitle(slug) {
    const clean = slug.split('/').pop()
      .replace(/ai-chatbot/g, 'automated-chatbot')
      .replace(/ai-agent/g, 'automated-solution')
      .replace(/ai-voice-bot/g, 'automated-voice-bot')
      .replace(/voice-ai/g, 'cloud-voice')
      .replace(/target-advertising/g, 'target-advertising')
      .replace(/icpaas/g, 'target-advertising');
    return clean.split('-').map(w => acronyms[w.toLowerCase()] || (w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
  }

  window.TARGET_ROUTES = {
    services: servicesSlugs.map(s => ({ slug: s, title: slugToTitle(s) })),
    industries: industriesSlugs.map(s => ({ slug: s, title: slugToTitle(s) })),
    blogs: blogSlugs.map(s => ({ slug: s, title: slugToTitle(s) })),
    guides: guideSlugs.map(s => ({ slug: s, title: slugToTitle(s) }))
  };
})();
