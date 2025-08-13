import jsPDF from 'jspdf'
import JsBarcode from 'jsbarcode'

export function useBarcodePdf() {
  const generatePdf = (
    data,
    {
      mode = 'grid', // "grid" or "label"
      columns = 4,
      labelHeight = 30, // for label mode
      barcodeHeight = 25,
      topMargin = 15,
      bottomMargin = 15,
      horizontalMargin = 10
    } = {}
  ) => {
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.width
    const pageHeight = doc.internal.pageSize.height

    const scale = 3
    const fontSize = Math.max(8, barcodeHeight * 0.4)
    const nameHeight = 5

    const generateBarcodeImg = (text, width) => {
      const canvas = document.createElement('canvas')
      canvas.width = width * scale
      canvas.height = (barcodeHeight + 10) * scale
      JsBarcode(canvas, text, {
        format: 'EAN13',
        displayValue: true,
        fontSize: fontSize * scale,
        width: (width / 80) * scale,
        height: barcodeHeight * scale,
        margin: 0
      })
      return canvas.toDataURL('image/png')
    }

    if (mode === 'label') {
      // -------- Label printer style (single row per page width) --------
      const cellWidth = pageWidth - horizontalMargin * 2
      let y = topMargin

      data.forEach((item) => {
        if (y + labelHeight > pageHeight - bottomMargin) {
          doc.addPage()
          y = topMargin
        }

        doc.setFontSize(8)
        doc.text(truncateText(item.product_name, 30), pageWidth / 2, y, { align: 'center' })

        const img = generateBarcodeImg(item.product_barcode, cellWidth * 0.9)
        doc.addImage(img, 'PNG', horizontalMargin, y + nameHeight, cellWidth, barcodeHeight)

        // Cut line under each label
        doc.setDrawColor(150)
        doc.setLineWidth(0.1)
        // doc.line(horizontalMargin, y + labelHeight, pageWidth - horizontalMargin, y + labelHeight)

        y += labelHeight + 10
      })
    } else {
      // -------- Grid mode (multi-column) --------
      const cellWidth = (pageWidth - horizontalMargin * 2) / columns
      const barcodeWidth = cellWidth * 0.9
      const cellHeight = nameHeight + barcodeHeight + 5

      let x = horizontalMargin
      let y = topMargin
      // let currentPageRows = 0

      data.forEach((item, index) => {
        if (y + cellHeight > pageHeight - bottomMargin) {
          // drawCutLines(doc, columns, cellWidth, horizontalMargin, topMargin, pageHeight - bottomMargin, currentPageRows)
          doc.addPage()
          x = horizontalMargin
          y = topMargin
          // currentPageRows = 0
        }

        doc.setFontSize(8)
        doc.text(truncateText(item.product_name, 15), x + barcodeWidth / 2, y, { align: 'center' })

        const img = generateBarcodeImg(item.product_barcode, barcodeWidth)
        doc.addImage(img, 'PNG', x, y + nameHeight, barcodeWidth, barcodeHeight)

        x += cellWidth
        if ((index + 1) % columns === 0) {
          x = horizontalMargin
          y += cellHeight
          // currentPageRows++
        }
      })

      // drawCutLines(doc, columns, cellWidth, horizontalMargin, topMargin, pageHeight - bottomMargin, currentPageRows)
    }

    window.open(doc.output('bloburl'))
  }

  const truncateText = (text, maxChars) => {
    if (!text) return ''
    return text.length > maxChars ? text.slice(0, maxChars - 1) + '…' : text
  }

  // const drawCutLines = (doc, columns, cellWidth, marginX, startY, endY, rows) => {
  //   doc.setDrawColor(150)
  //   doc.setLineWidth(0.1)
  //   for (let i = 1; i < columns; i++) {
  //     const lineX = marginX + cellWidth * i
  //     doc.line(lineX, startY - 2, lineX, endY + 2)
  //   }
  //   for (let r = 1; r <= rows; r++) {
  //     const lineY = startY + ((endY - startY) / rows) * r
  //     doc.line(marginX - 2, lineY, marginX + cellWidth * columns + 2, lineY)
  //   }
  // }

  return { generatePdf }
}

