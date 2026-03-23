import { jsPDF } from "jspdf"

function formatLineAmount(amount) {
  return Number(amount || 0).toLocaleString()
}

function triggerAdminUploads(payment) {
  const uploads = payment?.adminResponseUploads || []
  if (!uploads.length) return

  uploads.forEach((file, i) => {
    setTimeout(() => {
      const a = document.createElement("a")
      a.href = file.url
      a.download = file.name || `admin-response-file-${i + 1}`
      a.rel = "noopener noreferrer"
      a.target = "_blank"
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }, (i + 1) * 300)
  })
}

function baseFilename(payment) {
  return (payment?.transactionId || "export").toString().replace(/\s+/g, "-")
}

function writeDetailLines(doc, payment, yStart) {
  let y = yStart
  doc.setFontSize(11)
  doc.setFont("helvetica", "normal")
  doc.text(`Invoice ID: ${payment.transactionId}`, 14, y)
  y += 6
  doc.text(`Sent On: ${payment.date}`, 14, y)
  y += 6
  doc.text(`Description: ${payment.description}`, 14, y)
  y += 6
  doc.text(`Amount: ₦${formatLineAmount(payment.amount)}`, 14, y)
  y += 6
  doc.text(`Status: ${payment.status}`, 14, y)
  return y
}

/** Client-side invoice PDF (same content as Invoice Details → Download Invoice). */
export function downloadBulkInvoicePdf(payment) {
  if (!payment) return

  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })
  let y = 18

  doc.setFontSize(18)
  doc.setFont("helvetica", "bold")
  doc.text("INVOICE", 14, y)
  y += 8

  writeDetailLines(doc, payment, y)
  doc.save(`invoice-${baseFilename(payment)}.pdf`)
  triggerAdminUploads(payment)
}

/** Client-side receipt PDF (same content as Invoice Details → Download Receipt). */
export function downloadBulkReceiptPdf(payment) {
  if (!payment) return

  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })
  let y = 18

  doc.setFontSize(18)
  doc.setFont("helvetica", "bold")
  doc.text("PAYMENT RECEIPT", 14, y)
  y += 8

  writeDetailLines(doc, payment, y)
  doc.save(`receipt-${baseFilename(payment)}.pdf`)
  triggerAdminUploads(payment)
}
