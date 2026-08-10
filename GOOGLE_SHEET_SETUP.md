# Google Sheets Lead Capture Integration Guide

VCODEPRO Academy is built to capture student leads and save them directly to a Google Sheet using a free, serverless **Google Apps Script Web App**.

Follow these simple steps to configure your Google Sheet backend:

---

## Step 1: Prepare Your Google Sheet
1. Create a new Google Sheet.
2. Rename the active sheet tab to `Leads` (or leave it as `Sheet1`).
3. Add the following column headers in Row 1:
   - **Column A:** `Timestamp`
   - **Column B:** `Name`
   - **Column C:** `Email`
   - **Column D:** `Phone`
   - **Column E:** `Course`
   - **Column F:** `Message`

---

## Step 2: Create the Google Apps Script
1. In your Google Sheet, click on **Extensions** -> **Apps Script** in the top menu.
2. Delete any default code in the editor and paste the following script:

```javascript
function doPost(e) {
  try {
    // Open the active spreadsheet
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getSheetByName("Leads") || doc.getSheets()[0];
    
    // Parse the incoming JSON post payload
    var data = JSON.parse(e.postData.contents);
    
    // Extract variables
    var name = data.name || "";
    var email = data.email || "";
    var phone = data.phone || "";
    var course = data.course || "";
    var message = data.message || "";
    var timestamp = new Date();
    
    // Append the row to Google Sheet
    sheet.appendRow([timestamp, name, email, phone, course, message]);
    
    // Return success response to client
    return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle preflight CORS requests automatically
function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}
```

3. Click the **Save** icon (disk icon) or press `Ctrl + S`.

---

## Step 3: Deploy the Script as a Web App
1. Click the **Deploy** button at the top-right and select **New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Fill in the configuration:
   - **Description:** `VCODEPRO Leads Webhook`
   - **Execute as:** `Me (your-google-account@gmail.com)`
   - **Who has access:** `Anyone` (This is critical so your website frontend can post data to it).
4. Click **Deploy**.
5. Google will ask you to authorize access. Click **Authorize Access**, select your Google account, click **Advanced**, and then click **Go to Untitled project (unsafe)** to grant permissions.
6. Once deployed, copy the **Web app URL** (e.g., `https://script.google.com/macros/s/AKfycby.../exec`).

---

## Step 4: Link Web App URL to Website Frontend
1. Open the [LeadForm.jsx](file:///c:/Users/hp/Downloads/Anti%20Projects/VCODEPRO%20ACADEMY/src/components/LeadForm.jsx) file.
2. Locate the line:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby-YOUR-SCRIPT-ID-HERE/exec';
   ```
3. Replace `'https://script.google.com/macros/s/AKfycby-YOUR-SCRIPT-ID-HERE/exec'` with your copied **Web app URL** string.
4. Save the file.
