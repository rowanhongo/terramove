/**
 * TerraMove Tours: saves the website's forms into this Google Sheet.
 *
 * Tabs are created automatically: "Feedback", "Bookings" and "Requests".
 * A new column is added by itself whenever the website sends a new field.
 *
 * Setup (once): see README.md -> "Forms (Google Sheets)".
 */

/** Optional: email address(es) to notify on every new submission, comma-separated. Leave "" for none. */
const NOTIFY_EMAIL = "";

const TABS = {
  "trip-feedback": "Feedback",
  "trip-booking": "Bookings",
  "trip-request": "Requests",
};

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const form = data["form-name"];
    const tab = TABS[form];
    if (!tab) return reply({ ok: false, error: "Unknown form" });
    // Honeypot: real people never fill this hidden field, bots do.
    if (data["bot-field"]) return reply({ ok: true });
    delete data["form-name"];
    delete data["bot-field"];

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = ss.getSheetByName(tab) || ss.insertSheet(tab);
      const headers =
        sheet.getLastColumn() > 0
          ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].filter(String)
          : [];
      if (headers.length === 0) headers.push("Submitted");
      Object.keys(data).forEach(function (k) {
        if (headers.indexOf(k) === -1) headers.push(k);
      });
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
      sheet.setFrozenRows(1);
      sheet.appendRow(
        headers.map(function (h) {
          return h === "Submitted" ? new Date() : clean(data[h]);
        })
      );
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) {
      const body = Object.keys(data)
        .map(function (k) { return k + ": " + data[k]; })
        .join("\n");
      MailApp.sendEmail(NOTIFY_EMAIL, "New " + tab.toLowerCase() + " from the TerraMove website", body);
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

/** Opening the web app link in a browser shows this, to confirm it is running. */
function doGet() {
  return ContentService.createTextOutput("TerraMove forms endpoint is running.");
}

/** Plain text only: stops a submission being run as a spreadsheet formula. */
function clean(value) {
  const s = String(value == null ? "" : value).slice(0, 5000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
