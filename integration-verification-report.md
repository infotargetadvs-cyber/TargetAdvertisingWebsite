# Integration Content Verification Report

## 1. All 18 Integration Pages Inspected (`https://icpaas.ai/`)
1. `https://icpaas.ai/integrations/moengage` → `200 OK`
2. `https://icpaas.ai/integrations/webengage` → `200 OK` (renders React Error Boundary on reference site)
3. `https://icpaas.ai/integrations/clevertap` → `200 OK`
4. `https://icpaas.ai/integrations/pabbly` → `200 OK`
5. `https://icpaas.ai/integrations/zapier` → `200 OK`
6. `https://icpaas.ai/integrations/zoho-crm` → `200 OK`
7. `https://icpaas.ai/integrations/shopify` → `200 OK`
8. `https://icpaas.ai/integrations/woocommerce` → `200 OK`
9. `https://icpaas.ai/integrations/hubspot` → `200 OK`
10. `https://icpaas.ai/integrations/google-sheets` → `200 OK`
11. `https://icpaas.ai/integrations/freshsales` → `200 OK`
12. `https://icpaas.ai/zoho-projects` → `200 OK`
13. `https://icpaas.ai/freshdesk` → `200 OK`
14. `https://icpaas.ai/erp` → `200 OK`
15. `https://icpaas.ai/ums` → `200 OK`
16. `https://icpaas.ai/jira` → `200 OK`
17. `https://icpaas.ai/intercom` → `200 OK`
18. `https://icpaas.ai/make` → `200 OK`

## 2. Incorrect Sections Identified
- **`integration-detail.html` (previous version):** Contained a `payload` property across all 18 integration objects with fabricated `POST https://api.targetad.in/v1/connectors/...` JSON examples (including `orders/create`, `order_id`, etc.) even though **15 of the 18 reference pages do NOT contain any API payload or code block**.
- **`industry-detail.html` (previous version):** Contained a generic cURL code block in the right column.

## 3. Sections Corrected
- **Removed all fabricated `payload` strings** from `integration-detail.html` and removed the generic cURL block from `industry-detail.html`.
- **Preserved authentic API configuration examples ONLY where they genuinely exist on `icpaas.ai`:**
  - `moengage`: Shows `Endpoint (POST): https://api.targetad.in/v1/sms/send` and `{"to": "{{moe_phone}}", "sender": "TARGET", "message": "{{moe_message}}"}` matching the MoEngage Custom Provider Settings UI.
  - `clevertap`: Shows `Target Endpoint (POST): https://api.targetad.in/v1/sms/send` and `{"to": "{{profile.phone}}", "message": "Hi {{profile.name}}, your order is ready!", "service_type": "RCS"}` matching the CleverTap Webhook Setup UI.
  - `developer.html`: Preserves legitimate REST API & webhook documentation.
- **Replaced non-API integration pages with authentic reference content:** Each integration (`shopify`, `woocommerce`, `zoho-crm`, `zoho-flow`, `google-sheets`, `pabbly`, `zapier`, `hubspot`, `freshsales`, `zoho-projects`, `freshdesk`, `erp`, `ums`, `jira`, `intercom`, `make`, `webhook`, `automation`) now renders its own unique H1, description, capabilities, use-case pills, visual workflow steps, standard setup steps, and Playbook Guide links (`guide-detail.html?slug=...`).

## 4. Remaining Unverified Content
- **`/integrations/webengage`:** On `https://icpaas.ai/integrations/webengage`, the reference page crashes into a client-side React Error Boundary (`"Oops! Something went wrong."`), so its parent page body could not be observed directly. Its child guide (`/integrations/webengage/guides/webengage-webhook-setup`) was verified (`200 OK`) and is linked in our local `webengage` view.
