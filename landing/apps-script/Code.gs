/**
 * Kalibra waitlist → Google Sheet
 *
 * Cara pasang (sekali aja):
 * 1. Bikin Google Sheet baru, kasih nama "Waitlist Kalibra".
 * 2. Menu Extensions → Apps Script. Hapus isi Code.gs, tempel semua isi file ini, Save.
 * 3. (Opsional tapi disarankan) Project Settings → Script Properties → tambah
 *    SECRET = <teks acak>. Isi teks yang sama di env Vercel WAITLIST_SECRET.
 * 4. Deploy → New deployment → tipe "Web app".
 *    Execute as: Me. Who has access: Anyone. Deploy, lalu izinkan aksesnya.
 * 5. Salin URL web app (berakhiran /exec) → tempel di env Vercel WAITLIST_WEBHOOK_URL.
 * 6. Redeploy project di Vercel.
 *
 * Kalau script-nya dibikin terpisah (bukan dari menu Extensions di Sheet), tambah juga
 * Script Property SHEET_ID = ID Sheet (bagian URL di antara /d/ dan /edit).
 *
 * Kalau kode ini diubah, Deploy → Manage deployments → Edit → Version: New version.
 */

var SHEET_NAME = "Waitlist";
var HEADERS = ["createdAt", "email", "plan", "source"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    var secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (secret && data.secret !== secret) {
      return json_({ status: "forbidden" });
    }

    var email = String(data.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return json_({ status: "invalid" });
    }

    var sheet = getSheet_();
    var last = sheet.getLastRow();
    if (last > 1) {
      var emails = sheet.getRange(2, 2, last - 1, 1).getValues();
      for (var i = 0; i < emails.length; i++) {
        if (String(emails[i][0]).toLowerCase() === email) {
          return json_({ status: "exists" });
        }
      }
    }

    sheet.appendRow([
      new Date(),
      safe_(email),
      safe_(String(data.plan || "")),
      safe_(String(data.source || "")),
    ]);
    return json_({ status: "ok" });
  } catch (err) {
    return json_({ status: "error", message: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Buka URL /exec di browser buat ngecek script-nya udah ke-deploy.
function doGet() {
  return json_({ status: "ready", service: "kalibra-waitlist" });
}

// Jalanin sekali dari editor (Run → testSetup) buat ngasih izin + bikin tab "Waitlist".
function testSetup() {
  var sheet = getSheet_();
  Logger.log("OK, tab '" + sheet.getName() + "' siap. Baris terisi: " + sheet.getLastRow());
}

// Cegah isi sel kebaca sebagai rumus (=, +, -, @) waktu dibuka di Sheets.
function safe_(v) {
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function getSheet_() {
  // Script yang nempel di Sheet pakai Sheet itu; script terpisah pakai Script Property SHEET_ID.
  var id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
  var ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
