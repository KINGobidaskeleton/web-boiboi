# Xem các đơn hàng đã lưu trong data\tocmay.db
# Chạy: powershell -ExecutionPolicy Bypass -File scripts\xem-don-hang.ps1 [-Top 20] [-Code TM261213-ABCDE]
param(
    [int]$Top = 20,
    [string]$Code = ""
)
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$root = Split-Path -Parent $PSScriptRoot
. (Join-Path $PSScriptRoot "orders-lib.ps1")

$db = Open-OrderDb -Root $root
try {
    if ($Code) {
        $orders = $db.Query("SELECT * FROM orders WHERE order_code = ?", @($Code))
    } else {
        $orders = $db.Query("SELECT * FROM orders ORDER BY id DESC LIMIT ?", @($Top))
    }
    if ($orders.Count -eq 0) { Write-Output "Chưa có đơn hàng nào."; return }
    foreach ($o in $orders) {
        Write-Output ("=" * 60)
        Write-Output ("{0}  |  {1}  |  {2:N0}đ  |  trạng thái: {3}  |  email: {4}" -f $o.order_code, $o.created_at, $o.total, $o.status, $o.email_status)
        Write-Output ("Khách: {0} - {1} - {2}" -f $o.customer_name, $o.phone, $o.email)
        Write-Output ("Địa chỉ: {0}" -f $o.address)
        if ($o.note) { Write-Output ("Ghi chú: {0}" -f $o.note) }
        if ($o.email_error) { Write-Output ("Lỗi mail: {0}" -f $o.email_error) }
        foreach ($it in $db.Query("SELECT * FROM order_items WHERE order_id = ?", @($o.id))) {
            $color = if ($it.color) { " (" + $it.color + ")" } else { "" }
            Write-Output ("   - {0}{1} x{2} = {3:N0}đ" -f $it.product_name, $color, $it.quantity, $it.line_total)
        }
    }
} finally {
    $db.Dispose()
}
