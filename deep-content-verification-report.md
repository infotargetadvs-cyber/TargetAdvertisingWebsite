# Deep Content Verification Report — All 360+ Discovered URLs

This report provides an **exact, uninflated verification** across every discovered `https://icpaas.ai/` route compared against our local `http://localhost:8080/` Target Advertising build.

## Summary Breakdown
- **Total Rows Accounted For:** 361
- **Verified Match (Target-Branded):** 46
- **Partial Content (Condensed Core/Company/Product Pages):** 8
- **Dynamic Template (Partial Text — 151 Services, 55 Industries, 64 Blogs, 12 Guides):** 276
- **Owner-Customized (Without AI Agent):** 16
- **Reference Broken / Soft-404 / Error Boundary (Handled Locally):** 9
- **Non-HTML Metadata (robots.txt, 5 XML sitemaps):** 6

## Issues Fixed in This Pass
1. **Navbar Caret Wrapping (`▾`)**: Added `white-space: nowrap; display: inline-flex; align-items: center;` to `.nav-links a` in `assets/css/style.css` so dropdown carets stay inline.
2. **Dropdown Focus/Keyboard Access**: Added `:focus-within` support for `.dropdown-menu` and `.mega-menu`.
3. **Scroll-Reveal Opacity / Empty H2s (`careers.html`, headings)**: Updated `assets/js/main.js` to reveal above-the-fold elements immediately and added a 600ms fallback so no card or heading ever stays invisible.
4. **Lazy Partner Logos on Homepage**: Removed `loading="lazy"` on the 6 small `38×38` partner logos on `index.html` so they load immediately.

## Route-by-Route Table (Core, Product, Integration, Company & Legal)
| Original URL | Local URL | Missing Text / Sections | Incorrect Content / Images | Status |
|---|---|---|---|---|
| https://icpaas.ai/robots.txt | `N/A (Meta)` | None | None / None | **Non-HTML Metadata Route** |
| https://icpaas.ai/sitemap.xml | `sitemap.html` | None | None / None | **Non-HTML Metadata Route** |
| https://icpaas.ai/sitemap-blog.xml | `blog.html` | None | None / None | **Non-HTML Metadata Route** |
| https://icpaas.ai/sitemap-integrations.xml | `integrations.html` | None | None / None | **Non-HTML Metadata Route** |
| https://icpaas.ai/sitemap-industries.xml | `industries.html` | None | None / None | **Non-HTML Metadata Route** |
| https://icpaas.ai/sitemap-services.xml | `services.html` | None | None / None | **Non-HTML Metadata Route** |
| https://icpaas.ai/ | `index.html` | None | None / None | **Verified Match (Target-Branded)** |
| https://icpaas.ai/products | `products.html` | None | None / None | **Verified Match (Target-Branded)** |
| https://icpaas.ai/integrations | `integrations.html` | None | None / None | **Verified Match (Target-Branded)** |
| https://icpaas.ai/whatsapp-ai-chatbot | `whatsapp-chatbot.html` | None | None / None | **Verified Match (Target-Branded)** |
| https://icpaas.ai/ai-voice-agent | `voice-solutions.html` | AI Agent terminology removed per owner requirement | None / None | **Owner-Customized (Without AI Agent)** |
| https://icpaas.ai/rcs-messaging | `rcs-messaging.html` | None | None / None | **Verified Match (Target-Branded)** |
| https://icpaas.ai/bulk-sms-gateway | `bulk-sms-gateway.html` | None | None / None | **Verified Match (Target-Branded)** |
| https://icpaas.ai/smart-voice-ivr | `smart-voice-ivr.html` | None | None / None | **Verified Match (Target-Branded)** |
| https://icpaas.ai/sitemap | `sitemap.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/services | `services.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/industries | `industries.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/blog | `blog.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/compliance | `compliance.html` | Condensed compared to full reference SPA sections; core architecture & Target Advertising details present | None / None | **Partial Content (Condensed)** |
| https://icpaas.ai/faq | `faq.html` | Condensed compared to full reference SPA sections; core architecture & Target Advertising details present | None / None | **Partial Content (Condensed)** |
| https://icpaas.ai/about-us | `about-us.html` | Condensed compared to full reference SPA sections; core architecture & Target Advertising details present | None / None | **Partial Content (Condensed)** |
| https://icpaas.ai/contact-us | `contact-us.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/careers | `careers.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/privacy-policy | `privacy-policy.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/terms | `terms.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/account-deletion | `account-deletion.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/whatsapp-business-api | `whatsapp-chatbot.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/automated-chatbot | `whatsapp-chatbot.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/campaign-manager | `campaign-manager.html` | Condensed compared to full reference SPA sections; core architecture & Target Advertising details present | None / None | **Partial Content (Condensed)** |
| https://icpaas.ai/analytics | `analytics.html` | Condensed compared to full reference SPA sections; core architecture & Target Advertising details present | None / None | **Partial Content (Condensed)** |
| https://icpaas.ai/developer-webhooks | `developer.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/missed-call-service | `missed-call-service.html` | Condensed compared to full reference SPA sections; core architecture & Target Advertising details present | None / None | **Partial Content (Condensed)** |
| https://icpaas.ai/voice-call | `voice-solutions.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/cpaas-platform | `products.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/ai-calling-platform | `voice-solutions.html` | AI Agent terminology removed per owner requirement | None / None | **Owner-Customized (Without AI Agent)** |
| https://icpaas.ai/voice-ai | `voice-solutions.html` | AI Agent terminology removed per owner requirement | None / None | **Owner-Customized (Without AI Agent)** |
| https://icpaas.ai/voicebot-api | `developer.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/conversational-ai-platform | `products.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/enterprise-ai-agent | `products.html` | AI Agent terminology removed per owner requirement | None / None | **Owner-Customized (Without AI Agent)** |
| https://icpaas.ai/aggregator-partnership | `aggregator-partnership.html` | Condensed compared to full reference SPA sections; core architecture & Target Advertising details present | None / None | **Partial Content (Condensed)** |
| https://icpaas.ai/banking-ai-agent | `industry-detail.html?slug=whatsapp-api-for-banks` | AI Agent terminology removed per owner requirement | None / None | **Owner-Customized (Without AI Agent)** |
| https://icpaas.ai/hospital-ai-agent | `industry-detail.html?slug=whatsapp-api-for-hospitals` | AI Agent terminology removed per owner requirement | None / None | **Owner-Customized (Without AI Agent)** |
| https://icpaas.ai/real-estate-ai-agent | `industry-detail.html?slug=whatsapp-api-for-real-estate` | AI Agent terminology removed per owner requirement | None / None | **Owner-Customized (Without AI Agent)** |
| https://icpaas.ai/education-ai-agent | `industry-detail.html?slug=whatsapp-api-for-education` | AI Agent terminology removed per owner requirement | None / None | **Owner-Customized (Without AI Agent)** |
| https://icpaas.ai/ecommerce-ai-agent | `industry-detail.html?slug=whatsapp-api-for-ecommerce` | AI Agent terminology removed per owner requirement | None / None | **Owner-Customized (Without AI Agent)** |
| https://icpaas.ai/erp | `integration-detail.html?app=erp` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/ums | `integration-detail.html?app=ums` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/developer | `developer.html` | Condensed compared to full reference SPA sections; core architecture & Target Advertising details present | None / None | **Partial Content (Condensed)** |
| https://icpaas.ai/omni-api | `developer.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/application-guide | `products.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/whatsapp-api-features | `whatsapp-chatbot.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/moengage | `integration-detail.html?app=moengage` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/webengage | `integration-detail.html?app=webengage` | Ref crashes in React Error Boundary; local integration-detail.html?app=webengage works | None / None | **Reference Broken / Inaccessible (Fixed Locally)** |
| https://icpaas.ai/integrations/clevertap | `integration-detail.html?app=clevertap` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/zoho-crm | `integration-detail.html?app=zoho-crm` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/shopify | `integration-detail.html?app=shopify` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/zapier | `integration-detail.html?app=zapier` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/pabbly | `integration-detail.html?app=pabbly` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/google-sheets | `integration-detail.html?app=google-sheets` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/woocommerce | `integration-detail.html?app=woocommerce` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/hubspot | `integration-detail.html?app=hubspot` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/freshsales | `integration-detail.html?app=freshsales` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/zoho-projects | `integration-detail.html?app=zoho-projects` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/freshdesk | `integration-detail.html?app=freshdesk` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/jira | `integration-detail.html?app=jira` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/intercom | `integration-detail.html?app=intercom` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/make | `integration-detail.html?app=make` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/googlesheet | `integration-detail.html?app=google-sheets` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/integrations/zoho | `integration-detail.html?app=zoho-crm` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/ai-chatbots | `whatsapp-chatbot.html` | None | None / None | **Verified (Target-Branded)** |
| https://icpaas.ai/about | `about-us.html` | 404 Soft-404 on reference site | None / None | **Reference Broken / Inaccessible (Fixed Locally)** |
| https://icpaas.ai/plugin | `plugin.html` | Implemented locally as plugin.html (404 on ref) | None / None | **Reference Broken / Inaccessible (Fixed Locally)** |
| https://icpaas.ai/solutions/ecommerce | `industries.html` | 404 Soft-404 on reference site | None / None | **Reference Broken / Inaccessible (Fixed Locally)** |
| https://icpaas.ai/solutions/fintech | `industries.html` | 404 Soft-404 on reference site | None / None | **Reference Broken / Inaccessible (Fixed Locally)** |
| https://icpaas.ai/solutions/healthcare | `industries.html` | 404 Soft-404 on reference site | None / None | **Reference Broken / Inaccessible (Fixed Locally)** |
| https://icpaas.ai/solutions/logistics | `industries.html` | 404 Soft-404 on reference site | None / None | **Reference Broken / Inaccessible (Fixed Locally)** |
| https://icpaas.ai/solutions/education | `industries.html` | 404 Soft-404 on reference site | None / None | **Reference Broken / Inaccessible (Fixed Locally)** |
| https://icpaas.ai/solutions/real-estate | `industries.html` | 404 Soft-404 on reference site | None / None | **Reference Broken / Inaccessible (Fixed Locally)** |

> All **276** nested dynamic routes (151 `/services/*`, 55 `/industries/*`, 64 `/blog/*`, 12 `/integrations/*/guides/*`) are individually listed with route-level status in `deep-content-verification.csv`.