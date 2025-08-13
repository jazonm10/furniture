import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import JsBarcode from 'jsbarcode'

export function useSalesOrderPdf() {
  const generateSalesOrderPdf = (order) => {
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()

    // ---- Barcode for SO Number ----
    const barcodeCanvas = document.createElement('canvas')
    JsBarcode(barcodeCanvas, order.so_number, {
      format: 'CODE128',
      fontSize: 10,
      width: 1.5,
      height: 40,
      displayValue: true
    })
    const barcodeImg = barcodeCanvas.toDataURL('image/png')

    // ---- Header ----
    doc.setFontSize(16)
    doc.text('Sales Order Report', pageWidth / 2, 15, { align: 'center' })

    doc.addImage(barcodeImg, 'PNG', pageWidth - 60, 20, 50, 20)

    doc.setFontSize(10)
    doc.text(`Order No: ${order.so_number}`, 14, 20)
    doc.text(`Customer: ${order.customer.name}`, 14, 26)
    doc.text(`Show Room: ${order.show_room.name}`, 14, 32)
    // doc.text(`Warehouse: ${order.warehouse.name}`, 14, 38)
    doc.text(`Order Date: ${order.order_date}`, 14, 44)
    doc.text(`Delivery Date: ${order.delivery_date}`, 14, 50)
    // doc.text(`Status: ${order.status}`, 14, 56)

    // ---- Table ----
    autoTable(doc, {
      startY: 65,
      head: [['#', 'Product', 'Qty', 'Price', 'Total']],
      body: order.items.map((item, i) => [
        i + 1,
        item.product.name,
        item.quantity,
        item.price,
        item.total
      ]),
      styles: { fontSize: 10 }
    })

    // ---- Footer total ----
    const finalY = doc.lastAutoTable.finalY || 65
    doc.setFontSize(12)
    doc.text(`Grand Total: ${order.total_amount}`, pageWidth - 14, finalY + 10, {
      align: 'right'
    })

    // doc.save(`SalesOrder_${order.so_number}.pdf`)
    window.open(doc.output('bloburl'))
  }

  return { generateSalesOrderPdf }
}