# ============================================================
# ĐƠN HÀNG: CSDL SQL (SQLite có sẵn trong Windows) + EMAIL XÁC NHẬN
# Được nạp bởi server.ps1 và scripts\xem-don-hang.ps1.
# CSDL nằm ở data\tocmay.db (thư mục data\ không đẩy lên Git).
# ============================================================

if (-not ("TocMay.SqliteDb" -as [type])) {
    Add-Type -TypeDefinition @"
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;

namespace TocMay {
    // Bọc tối giản quanh winsqlite3.dll (SQLite đi kèm Windows 10/11), không cần cài thêm gì.
    public sealed class SqliteDb : IDisposable {
        const string Dll = "winsqlite3.dll";
        const int SQLITE_OK = 0, SQLITE_ROW = 100, SQLITE_DONE = 101;
        const int T_INTEGER = 1, T_FLOAT = 2, T_TEXT = 3, T_NULL = 5;
        static readonly IntPtr TRANSIENT = new IntPtr(-1);

        [DllImport(Dll, CharSet = CharSet.Unicode)] static extern int sqlite3_open16(string file, out IntPtr db);
        [DllImport(Dll)] static extern int sqlite3_close_v2(IntPtr db);
        [DllImport(Dll)] static extern int sqlite3_busy_timeout(IntPtr db, int ms);
        [DllImport(Dll)] static extern IntPtr sqlite3_errmsg16(IntPtr db);
        [DllImport(Dll, CharSet = CharSet.Unicode)] static extern int sqlite3_prepare16_v2(IntPtr db, string sql, int nBytes, out IntPtr stmt, IntPtr tail);
        [DllImport(Dll)] static extern int sqlite3_step(IntPtr stmt);
        [DllImport(Dll)] static extern int sqlite3_finalize(IntPtr stmt);
        [DllImport(Dll)] static extern int sqlite3_bind_null(IntPtr stmt, int i);
        [DllImport(Dll)] static extern int sqlite3_bind_int64(IntPtr stmt, int i, long v);
        [DllImport(Dll)] static extern int sqlite3_bind_double(IntPtr stmt, int i, double v);
        [DllImport(Dll, CharSet = CharSet.Unicode)] static extern int sqlite3_bind_text16(IntPtr stmt, int i, string v, int n, IntPtr destructor);
        [DllImport(Dll)] static extern int sqlite3_column_count(IntPtr stmt);
        [DllImport(Dll)] static extern IntPtr sqlite3_column_name16(IntPtr stmt, int i);
        [DllImport(Dll)] static extern int sqlite3_column_type(IntPtr stmt, int i);
        [DllImport(Dll)] static extern long sqlite3_column_int64(IntPtr stmt, int i);
        [DllImport(Dll)] static extern double sqlite3_column_double(IntPtr stmt, int i);
        [DllImport(Dll)] static extern IntPtr sqlite3_column_text16(IntPtr stmt, int i);
        [DllImport(Dll)] static extern long sqlite3_last_insert_rowid(IntPtr db);
        [DllImport(Dll)] static extern int sqlite3_changes(IntPtr db);

        IntPtr db;

        public SqliteDb(string path) {
            if (sqlite3_open16(path, out db) != SQLITE_OK) {
                string msg = Error();
                sqlite3_close_v2(db);
                db = IntPtr.Zero;
                throw new Exception("Không mở được CSDL: " + msg);
            }
            sqlite3_busy_timeout(db, 5000);
            Execute("PRAGMA foreign_keys = ON;");
        }

        string Error() { return db == IntPtr.Zero ? "" : Marshal.PtrToStringUni(sqlite3_errmsg16(db)); }

        IntPtr Prepare(string sql, object[] args) {
            IntPtr stmt;
            if (sqlite3_prepare16_v2(db, sql, -1, out stmt, IntPtr.Zero) != SQLITE_OK) {
                throw new Exception("Lỗi SQL: " + Error());
            }
            if (args != null) {
                for (int i = 0; i < args.Length; i++) {
                    object a = args[i];
                    int idx = i + 1;
                    if (a == null || a is DBNull) sqlite3_bind_null(stmt, idx);
                    else if (a is int || a is long || a is short || a is byte || a is bool) sqlite3_bind_int64(stmt, idx, Convert.ToInt64(a));
                    else if (a is decimal) sqlite3_bind_int64(stmt, idx, Convert.ToInt64(a));
                    else if (a is double || a is float) sqlite3_bind_double(stmt, idx, Convert.ToDouble(a));
                    else sqlite3_bind_text16(stmt, idx, a.ToString(), -1, TRANSIENT);
                }
            }
            return stmt;
        }

        public int Execute(string sql, params object[] args) {
            IntPtr stmt = Prepare(sql, args);
            try {
                int rc;
                while ((rc = sqlite3_step(stmt)) == SQLITE_ROW) { }
                if (rc != SQLITE_DONE) throw new Exception("Lỗi SQL: " + Error());
                return sqlite3_changes(db);
            } finally {
                sqlite3_finalize(stmt);
            }
        }

        public List<Dictionary<string, object>> Query(string sql, params object[] args) {
            var rows = new List<Dictionary<string, object>>();
            IntPtr stmt = Prepare(sql, args);
            try {
                int n = sqlite3_column_count(stmt);
                int rc;
                while ((rc = sqlite3_step(stmt)) == SQLITE_ROW) {
                    var row = new Dictionary<string, object>(StringComparer.OrdinalIgnoreCase);
                    for (int i = 0; i < n; i++) {
                        string name = Marshal.PtrToStringUni(sqlite3_column_name16(stmt, i));
                        switch (sqlite3_column_type(stmt, i)) {
                            case T_INTEGER: row[name] = sqlite3_column_int64(stmt, i); break;
                            case T_FLOAT: row[name] = sqlite3_column_double(stmt, i); break;
                            case T_NULL: row[name] = null; break;
                            default: row[name] = Marshal.PtrToStringUni(sqlite3_column_text16(stmt, i)); break;
                        }
                    }
                    rows.Add(row);
                }
                if (rc != SQLITE_DONE) throw new Exception("Lỗi SQL: " + Error());
            } finally {
                sqlite3_finalize(stmt);
            }
            return rows;
        }

        public long LastInsertId { get { return sqlite3_last_insert_rowid(db); } }

        public void Dispose() {
            if (db != IntPtr.Zero) { sqlite3_close_v2(db); db = IntPtr.Zero; }
        }
    }
}
"@
}

function Open-OrderDb {
    param([string]$Root)
    $dir = Join-Path $Root "data"
    if (-not (Test-Path $dir -PathType Container)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
    $db = New-Object TocMay.SqliteDb((Join-Path $dir "tocmay.db"))
    [void]$db.Execute(@"
CREATE TABLE IF NOT EXISTS orders (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    order_code      TEXT    NOT NULL UNIQUE,
    created_at      TEXT    NOT NULL,
    customer_name   TEXT    NOT NULL,
    phone           TEXT    NOT NULL,
    email           TEXT    NOT NULL,
    address         TEXT    NOT NULL,
    note            TEXT,
    payment_method  TEXT    NOT NULL DEFAULT 'COD',
    subtotal        INTEGER NOT NULL,
    shipping_fee    INTEGER NOT NULL,
    total           INTEGER NOT NULL,
    status          TEXT    NOT NULL DEFAULT 'moi',
    email_status    TEXT    NOT NULL DEFAULT 'chua_gui',
    email_error     TEXT
)
"@)
    [void]$db.Execute(@"
CREATE TABLE IF NOT EXISTS order_items (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id      INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id    TEXT    NOT NULL,
    product_name  TEXT    NOT NULL,
    color         TEXT,
    unit_price    INTEGER NOT NULL,
    quantity      INTEGER NOT NULL,
    line_total    INTEGER NOT NULL
)
"@)
    [void]$db.Execute("CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id)")
    return $db
}

function Get-SmtpConfig {
    param([string]$Root)
    $envMap = Read-DotEnv -BaseDir $Root
    $get = {
        param($k, $def)
        if ($envMap.ContainsKey($k) -and -not [string]::IsNullOrWhiteSpace($envMap[$k])) { return $envMap[$k].Trim() }
        return $def
    }
    $user = & $get "SMTP_USER" ""
    $pass = & $get "SMTP_PASS" ""
    $port = 587
    $portRaw = & $get "SMTP_PORT" "587"
    if ($portRaw -match "^\d+$") { $port = [int]$portRaw }
    return [pscustomobject]@{
        Host       = & $get "SMTP_HOST" "smtp.gmail.com"
        Port       = $port
        User       = $user
        Pass       = ($pass -replace "\s", "")
        From       = & $get "SMTP_FROM" $user
        FromName   = & $get "SMTP_FROM_NAME" "Tóc Mây"
        ShopEmail  = & $get "SHOP_NOTIFY_EMAIL" ""
        Configured = (-not [string]::IsNullOrWhiteSpace($user) -and -not [string]::IsNullOrWhiteSpace($pass) -and $pass -notmatch "^x+$")
    }
}

function Build-OrderEmailHtml {
    param([object]$Order, [object[]]$Items, [object]$Contact)
    $h = { param($s) [System.Net.WebUtility]::HtmlEncode([string]$s) }
    $phone = if ($Contact -and $Contact.phone) { [string]$Contact.phone } else { "0900 000 000" }
    $mail = if ($Contact -and $Contact.email) { [string]$Contact.email } else { "tocmayanhdao@gmail.com" }
    $hours = if ($Contact -and $Contact.hours) { [string]$Contact.hours } else { "" }
    $qty = 0
    foreach ($it in $Items) { $qty += [int]$it.qty }
    $rows = foreach ($it in $Items) {
        $colorLine = if ($it.color) { "<div style='color:#8A7468;font-size:13px;padding-top:3px'>Màu: $(& $h $it.color)</div>" } else { "" }
        "<tr><td style='padding:14px 0;border-bottom:1px solid #F1E6DA;font-size:15px;color:#4A3B35'><strong>$(& $h $it.name)</strong>$colorLine</td>" +
        "<td style='padding:14px 10px;border-bottom:1px solid #F1E6DA;text-align:center;font-size:14px;color:#8A7468'>x$($it.qty)</td>" +
        "<td style='padding:14px 0;border-bottom:1px solid #F1E6DA;text-align:right;white-space:nowrap;font-size:15px;color:#4A3B35'>$(Format-Vnd $it.lineTotal)</td></tr>"
    }
    $shipText = if ($Order.shipping -eq 0) { "Miễn phí" } else { Format-Vnd $Order.shipping }
    $infoRow = {
        param($label, $value)
        "<tr><td valign='top' style='padding:5px 0;width:92px;font-size:13px;color:#8A7468'>$label</td><td style='padding:5px 0;font-size:14px;line-height:1.5;color:#4A3B35'>$value</td></tr>"
    }
    $step = {
        param($n, $title, $text)
        "<tr><td valign='top' style='width:34px;padding:0 0 14px'><div style='width:26px;height:26px;line-height:26px;border-radius:13px;background:#F8E3D2;color:#8E542C;font-size:13px;font-weight:bold;text-align:center'>$n</div></td>" +
        "<td valign='top' style='padding:0 0 14px;font-size:14px;line-height:1.55;color:#4A3B35'><strong>$title</strong><br><span style='color:#8A7468'>$text</span></td></tr>"
    }
    $info = (& $infoRow "Người nhận" (& $h $Order.name)) + (& $infoRow "Điện thoại" (& $h $Order.phone)) + (& $infoRow "Địa chỉ" (& $h $Order.address))
    if ($Order.note) { $info += (& $infoRow "Ghi chú" (& $h $Order.note)) }
    $info += (& $infoRow "Thanh toán" "Khi nhận hàng (COD)")
    $steps = (& $step 1 "Tụi mình gọi xác nhận" "Tóc Mây sẽ gọi tới $(& $h $Order.phone) để xác nhận đơn trước khi giao.") +
             (& $step 2 "Đóng gói và giao hàng" "Đơn được chuẩn bị cẩn thận và gửi tới địa chỉ của bạn.") +
             (& $step 3 "Nhận hàng và thanh toán" "Bạn kiểm tra sản phẩm rồi thanh toán cho người giao hàng.")
    $hoursText = if ($hours) { " ($(& $h $hours))" } else { "" }
    $telHref = (& $h ($phone -replace '\s', ''))
    return @"
<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Xác nhận đơn hàng $(& $h $Order.code)</title></head>
<body style="margin:0;padding:0;background:#FFF8F0;font-family:Arial,Helvetica,sans-serif;color:#4A3B35">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">Tóc Mây đã nhận đơn $(& $h $Order.code) của bạn. Tổng thanh toán $(Format-Vnd $Order.total).</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8F0"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td align="center" style="padding:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:28px;letter-spacing:.04em;color:#8E542C">Tóc Mây</td></tr>
<tr><td style="background:#FFFCF8;border:1px solid #EFE4D8;border-radius:20px;overflow:hidden">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
  <tr><td style="background:#F8E3D2;padding:30px 32px 26px;text-align:center">
    <div style="width:46px;height:46px;line-height:46px;border-radius:23px;background:#C57D4E;color:#fff;font-size:24px;margin:0 auto 14px">&#10003;</div>
    <h1 style="margin:0 0 8px;font-size:23px;line-height:1.3;color:#4A3B35">Tụi mình đã nhận đơn của bạn</h1>
    <p style="margin:0;font-size:14px;color:#8E542C">Mã đơn <strong style="letter-spacing:.06em">$(& $h $Order.code)</strong></p>
  </td></tr>
  <tr><td style="padding:28px 32px 8px">
    <p style="margin:0 0 20px;font-size:15px;line-height:1.65">Chào $(& $h $Order.name), cảm ơn bạn đã tin chọn Tóc Mây. Dưới đây là chi tiết đơn hàng gồm $qty sản phẩm của bạn.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #F1E6DA">$($rows -join '')</table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px">
      <tr><td style="padding:4px 0;font-size:14px;color:#8A7468">Tạm tính</td><td style="padding:4px 0;text-align:right;font-size:14px">$(Format-Vnd $Order.subtotal)</td></tr>
      <tr><td style="padding:4px 0;font-size:14px;color:#8A7468">Phí giao hàng</td><td style="padding:4px 0;text-align:right;font-size:14px">$shipText</td></tr>
      <tr><td style="padding:12px 0 0;border-top:1px solid #F1E6DA;font-size:16px"><strong>Tổng thanh toán</strong></td><td style="padding:12px 0 0;border-top:1px solid #F1E6DA;text-align:right;font-size:20px;color:#8E542C"><strong>$(Format-Vnd $Order.total)</strong></td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:18px 32px 6px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FDF3EA;border-radius:14px"><tr><td style="padding:18px 20px">
      <div style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#C57D4E;padding-bottom:8px"><strong>Thông tin nhận hàng</strong></div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">$info</table>
    </td></tr></table>
  </td></tr>
  <tr><td style="padding:22px 32px 8px">
    <div style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#C57D4E;padding-bottom:12px"><strong>Bước tiếp theo</strong></div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">$steps</table>
  </td></tr>
  <tr><td style="padding:10px 32px 30px">
    <p style="margin:0;font-size:13px;line-height:1.65;color:#8A7468">Cần đổi thông tin hoặc huỷ đơn? Chỉ cần trả lời email này hoặc gọi <a href="tel:$telHref" style="color:#8E542C">$(& $h $phone)</a>$hoursText. Nếu bạn không đặt đơn này, hãy bỏ qua email hoặc báo để tụi mình huỷ giúp bạn.</p>
  </td></tr>
  </table>
</td></tr>
<tr><td align="center" style="padding:20px 10px 0;font-size:12px;line-height:1.7;color:#8A7468">Tóc Mây · <a href="mailto:$(& $h $mail)" style="color:#8A7468">$(& $h $mail)</a><br>Email này được gửi tự động vì bạn vừa đặt hàng tại Tóc Mây.</td></tr>
</table></td></tr></table></body></html>
"@
}

function Send-OrderEmail {
    param([object]$Smtp, [object]$Order, [object[]]$Items, [object]$Contact)
    $msg = New-Object System.Net.Mail.MailMessage
    $client = $null
    try {
        $msg.From = New-Object System.Net.Mail.MailAddress($Smtp.From, $Smtp.FromName, [System.Text.Encoding]::UTF8)
        $msg.To.Add((New-Object System.Net.Mail.MailAddress($Order.email, $Order.name, [System.Text.Encoding]::UTF8)))
        if ($Smtp.ShopEmail) { $msg.Bcc.Add($Smtp.ShopEmail) }
        $msg.Subject = "Tóc Mây — Xác nhận đơn hàng $($Order.code)"
        $msg.SubjectEncoding = [System.Text.Encoding]::UTF8
        $msg.Body = Build-OrderEmailHtml -Order $Order -Items $Items -Contact $Contact
        $msg.BodyEncoding = [System.Text.Encoding]::UTF8
        $msg.IsBodyHtml = $true

        $client = New-Object System.Net.Mail.SmtpClient($Smtp.Host, $Smtp.Port)
        $client.EnableSsl = $true
        $client.Timeout = 20000
        $client.DeliveryMethod = [System.Net.Mail.SmtpDeliveryMethod]::Network
        $client.UseDefaultCredentials = $false
        $client.Credentials = New-Object System.Net.NetworkCredential($Smtp.User, $Smtp.Pass)
        $client.Send($msg)
    } finally {
        if ($client) { $client.Dispose() }
        $msg.Dispose()
    }
}

function New-OrderCode {
    $alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    $bytes = New-Object byte[] 5
    [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
    $suffix = -join ($bytes | ForEach-Object { $alphabet[$_ % $alphabet.Length] })
    return "TM" + (Get-Date -Format "yyMMdd") + "-" + $suffix
}

function Test-OrderRateLimit {
    param([hashtable]$Shared, [string]$ClientIp)
    $now = [DateTime]::UtcNow
    [System.Threading.Monitor]::Enter($Shared.OrderLock)
    try {
        if (-not $Shared.OrderRateMap.ContainsKey($ClientIp)) {
            $Shared.OrderRateMap[$ClientIp] = New-Object 'System.Collections.Generic.List[DateTime]'
        }
        $list = $Shared.OrderRateMap[$ClientIp]
        for ($i = $list.Count - 1; $i -ge 0; $i--) {
            if ($list[$i] -lt $now.AddMinutes(-10)) { $list.RemoveAt($i) }
        }
        if ($list.Count -ge 5) { return $false }
        $list.Add($now)
        return $true
    } finally {
        [System.Threading.Monitor]::Exit($Shared.OrderLock)
    }
}

function Handle-OrderRequest {
    param(
        [System.Net.HttpListenerContext]$Ctx,
        [hashtable]$Shared
    )
    $req = $Ctx.Request
    $res = $Ctx.Response
    $fail = {
        param($code, $text)
        Send-JsonResponse -Response $res -StatusCode $code -Payload ([ordered]@{ ok = $false; error = $text })
    }

    if ($req.HttpMethod -ne "POST") { & $fail 405 "Chỉ hỗ trợ phương thức POST."; return }

    $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
    $rawBody = $reader.ReadToEnd()
    $reader.Dispose()
    if ([string]::IsNullOrWhiteSpace($rawBody) -or $rawBody.Length -gt 50000) { & $fail 400 "Dữ liệu đơn hàng không hợp lệ."; return }

    try { $body = $rawBody | ConvertFrom-Json } catch { & $fail 400 "Dữ liệu đơn hàng không đúng định dạng."; return }

    # --- Kiểm tra thông tin khách ---
    $name = ([string]$body.customer.name).Trim()
    $phone = ([string]$body.customer.phone) -replace "[\s.\-()]", ""
    $email = ([string]$body.customer.email).Trim()
    $address = ([string]$body.customer.address).Trim()
    $note = ([string]$body.customer.note).Trim()
    $errors = [ordered]@{}
    if ($name.Length -lt 2 -or $name.Length -gt 80) { $errors.name = "Tên cần từ 2 đến 80 ký tự." }
    if ($phone -notmatch "^(?:0\d{9,10}|\+84\d{9,10})$") { $errors.phone = "Số điện thoại chưa đúng." }
    if ($email.Length -gt 120 -or $email -notmatch "^[^\s@]+@[^\s@]+\.[^\s@]{2,}$") { $errors.email = "Email chưa đúng." }
    if ($address.Length -lt 10 -or $address.Length -gt 300) { $errors.address = "Địa chỉ cần chi tiết hơn." }
    if ($note.Length -gt 500) { $errors.note = "Ghi chú tối đa 500 ký tự." }
    if ($errors.Count -gt 0) {
        Send-JsonResponse -Response $res -StatusCode 400 -Payload ([ordered]@{ ok = $false; error = "Thông tin chưa hợp lệ."; fields = $errors })
        return
    }

    # --- Tính lại giá từ knowledge.json (không tin giá gửi từ trình duyệt) ---
    $bundle = Get-KnowledgeBundle -Shared $Shared
    if ($null -eq $bundle) { & $fail 500 "Máy chủ chưa có danh mục sản phẩm (knowledge.json)."; return }
    $catalog = @{}
    foreach ($p in $bundle.Data.products) { $catalog[[string]$p.id] = $p }

    $rawItems = @($body.items)
    if ($rawItems.Count -lt 1) { & $fail 400 "Giỏ hàng đang trống."; return }
    if ($rawItems.Count -gt 30) { & $fail 400 "Giỏ hàng có quá nhiều sản phẩm."; return }

    $items = New-Object System.Collections.ArrayList
    $subtotal = 0L
    foreach ($ri in $rawItems) {
        $prodId = [string]$ri.id
        if (-not $catalog.ContainsKey($prodId)) { & $fail 400 "Có sản phẩm không còn trong danh mục. Bạn tải lại trang giúp tụi mình nhé."; return }
        $p = $catalog[$prodId]
        $qty = 0
        if (-not [int]::TryParse([string]$ri.qty, [ref]$qty) -or $qty -lt 1 -or $qty -gt 10) { & $fail 400 "Số lượng mỗi sản phẩm từ 1 đến 10."; return }
        $color = ([string]$ri.color).Trim()
        $allowed = @($p.colors | Where-Object { $_ })
        if ($allowed.Count -gt 0) {
            if (-not $color) { $color = [string]$allowed[0] }
            if ($allowed -notcontains $color) { & $fail 400 "Màu đã chọn cho $($p.name) không có sẵn."; return }
        } else {
            $color = ""
        }
        $unit = [long]$p.price
        $line = $unit * $qty
        $subtotal += $line
        [void]$items.Add([pscustomobject]@{ id = $prodId; name = [string]$p.name; color = $color; unitPrice = $unit; qty = $qty; lineTotal = $line })
    }

    $fee = 30000L; $freeFrom = 2000000L
    if ($bundle.Data.shipping) {
        if ($bundle.Data.shipping.fee -ne $null) { $fee = [long]$bundle.Data.shipping.fee }
        if ($bundle.Data.shipping.freeFrom -ne $null) { $freeFrom = [long]$bundle.Data.shipping.freeFrom }
    }
    $shipping = if ($subtotal -ge $freeFrom) { 0L } else { $fee }
    $total = $subtotal + $shipping

    $clientIp = if ($req.RemoteEndPoint) { $req.RemoteEndPoint.Address.ToString() } else { "unknown" }
    if (-not (Test-OrderRateLimit -Shared $Shared -ClientIp $clientIp)) { & $fail 429 "Bạn vừa đặt nhiều đơn liên tiếp. Thử lại sau ít phút nhé."; return }

    # --- Ghi vào CSDL trong một transaction ---
    $order = $null
    [System.Threading.Monitor]::Enter($Shared.OrderLock)
    $db = $null
    try {
        $db = Open-OrderDb -Root $Shared.Root
        $code = $null
        for ($try = 0; $try -lt 5 -and -not $code; $try++) {
            $candidate = New-OrderCode
            if ($db.Query("SELECT 1 AS x FROM orders WHERE order_code = ?", @($candidate)).Count -eq 0) { $code = $candidate }
        }
        $createdAt = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        [void]$db.Execute("BEGIN IMMEDIATE")
        try {
            [void]$db.Execute(
                "INSERT INTO orders (order_code, created_at, customer_name, phone, email, address, note, payment_method, subtotal, shipping_fee, total) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
                @($code, $createdAt, $name, $phone, $email, $address, $(if ($note) { $note } else { $null }), "COD", $subtotal, $shipping, $total))
            $orderId = $db.LastInsertId
            foreach ($it in $items) {
                [void]$db.Execute(
                    "INSERT INTO order_items (order_id, product_id, product_name, color, unit_price, quantity, line_total) VALUES (?,?,?,?,?,?,?)",
                    @($orderId, $it.id, $it.name, $(if ($it.color) { $it.color } else { $null }), $it.unitPrice, $it.qty, $it.lineTotal))
            }
            [void]$db.Execute("COMMIT")
        } catch {
            try { [void]$db.Execute("ROLLBACK") } catch {}
            throw
        }
        $order = [pscustomobject]@{
            dbId = $orderId; code = $code; createdAt = $createdAt; name = $name; phone = $phone; email = $email
            address = $address; note = $note; subtotal = $subtotal; shipping = $shipping; total = $total
        }
    } catch {
        Write-ServerLog -Shared $Shared -Message "[Don hang] Loi ghi CSDL: $($_.Exception.Message)"
        & $fail 500 "Không lưu được đơn hàng. Bạn thử lại sau ít phút nhé."
        return
    } finally {
        if ($db) { $db.Dispose() }
        [System.Threading.Monitor]::Exit($Shared.OrderLock)
    }
    Write-ServerLog -Shared $Shared -Message "[Don hang] Da luu $($order.code) | $($items.Count) san pham | $($order.total)d"

    # --- Gửi email xác nhận (đơn vẫn được lưu kể cả khi gửi mail lỗi) ---
    $smtp = Get-SmtpConfig -Root $Shared.Root
    $emailStatus = "chua_cau_hinh"
    $emailError = $null
    if ($smtp.Configured) {
        try {
            Send-OrderEmail -Smtp $smtp -Order $order -Items $items.ToArray() -Contact $bundle.Data.contact
            $emailStatus = "da_gui"
        } catch {
            $emailStatus = "loi"
            $emailError = $_.Exception.GetBaseException().Message
            Write-ServerLog -Shared $Shared -Message "[Don hang] Gui mail $($order.code) loi: $emailError"
        }
    } else {
        Write-ServerLog -Shared $Shared -Message "[Don hang] Chua cau hinh SMTP trong .env nen chua gui mail cho $($order.code)"
    }
    [System.Threading.Monitor]::Enter($Shared.OrderLock)
    try {
        $db = Open-OrderDb -Root $Shared.Root
        try { [void]$db.Execute("UPDATE orders SET email_status = ?, email_error = ? WHERE id = ?", @($emailStatus, $emailError, $order.dbId)) } finally { $db.Dispose() }
    } catch {} finally {
        [System.Threading.Monitor]::Exit($Shared.OrderLock)
    }

    Send-JsonResponse -Response $res -StatusCode 200 -Payload ([ordered]@{
        ok          = $true
        orderCode   = $order.code
        createdAt   = $order.createdAt
        subtotal    = $subtotal
        shipping    = $shipping
        total       = $total
        email       = $email
        emailSent   = ($emailStatus -eq "da_gui")
        emailStatus = $emailStatus
    })
}
