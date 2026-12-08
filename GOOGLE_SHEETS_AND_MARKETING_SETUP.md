# Google Sheets Leads, WhatsApp Redirect & Marketing Setup

No database is needed. All editable contact, WhatsApp, Google Sheets, and ad-tracking settings live in **one file** inside your private GitHub repository:

- **`config/site-settings.ts`**

Whenever you update `config/site-settings.ts` and push/commit to GitHub, Vercel automatically redeploys and updates the entire site.

---

## 1. Connect Google Sheets (Zero Database)

### Step A — Create your Google Sheet
1. Create a Google Sheet (for example, `Kahkashan Leads`).
2. Copy its full URL from the browser bar (e.g., `https://docs.google.com/spreadsheets/d/1ABC.../edit`).

### Step B — Deploy the Apps Script Bridge (Once)
1. Inside any Google Sheet owned by your Google account, click **Extensions → Apps Script**.
2. Delete any default code and paste this script:

```javascript
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var data = JSON.parse(e.postData.contents || "{}");

    var ss = data.sheetUrl
      ? SpreadsheetApp.openByUrl(data.sheetUrl)
      : SpreadsheetApp.getActiveSpreadsheet();

    var tabName = data.sheetTabName || "Leads";
    var sheet = ss.getSheetByName(tabName) || ss.insertSheet(tabName);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Full Name",
        "Phone / WhatsApp",
        "Email",
        "Service",
        "Calculator Scope",
        "Message",
        "Source Form",
        "UTM Source",
        "UTM Medium",
        "UTM Campaign",
        "UTM Term",
        "GCLID",
        "FBCLID",
        "Landing Page",
        "Page URL",
        "Referrer"
      ]);
    }

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.fullName || "",
      data.phone || "",
      data.email || "",
      data.service || "",
      data.calculatorSummary || "",
      data.message || "",
      data.sourceForm || "",
      data.utm_source || "",
      data.utm_medium || "",
      data.utm_campaign || "",
      data.utm_term || "",
      data.gclid || "",
      data.fbclid || "",
      data.landingPage || "",
      data.pageUrl || "",
      data.referrer || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

3. Click **Deploy → New deployment**.
4. Select **Type: Web app**.
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. Authorize the script when prompted and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

### Step C — Paste into `config/site-settings.ts`
Open **`config/site-settings.ts`** in GitHub and update:
- `googleSheets.sheetUrl`: paste your Google Sheet link.
- `googleSheets.webhookUrl`: paste the Apps Script Web App URL.

> **Switching Google Sheets later:** Because the script uses `SpreadsheetApp.openByUrl(data.sheetUrl)`, whenever you want to switch to a brand-new Google Sheet in the future (owned by or shared with that same Google account), just replace `googleSheets.sheetUrl` in `config/site-settings.ts` and commit!

---

## 2. Change Email, Phone, or WhatsApp Redirect Anytime

In **`config/site-settings.ts`**:
- `contact.mobile` & `contact.whatsappNumber`: Updates all phone links, Local SEO schema, floating WhatsApp button, homepage desk CTA, and post-form WhatsApp links across the entire site.
- `contact.email`: Updates all visible emails and structured schema across the site.
- `leadCapture.whatsappAfterSubmit`:
  - `"button"` — Shows a **Continue on WhatsApp** button after saving the lead to Google Sheets.
  - `"auto"` — Automatically opens WhatsApp with pre-filled lead details right after saving.
  - `"none"` — Only shows the thank-you confirmation.

---

## 3. Connect Ad Tracking & Analytics (Optional)

In **`config/site-settings.ts`** under `tracking`:
- `gtmId`: Google Tag Manager ID (`GTM-XXXXXXX`)
- `ga4Id`: Google Analytics 4 ID (`G-XXXXXXXXXX`)
- `googleAdsId` & `googleAdsLeadLabel`: For Google Ads conversion tracking (`generate_lead`)
- `metaPixelId`: For Meta / Instagram Ads (`Lead` and `Contact` events)
- `clarityId`: Microsoft Clarity ID for heatmaps and session recordings

All forms and WhatsApp/phone clicks automatically push `generate_lead`, `whatsapp_click`, and `phone_call_click` events plus capture `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `gclid`, and `fbclid`.
