import jsPDF from 'jspdf'
// import autoTable from 'jspdf-autotable'

export function useJspdf() {

  const report = () => {

    const doc = new jsPDF()
    // Header
    var pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth()
    var center = pageWidth / 2
    var x = 20
    doc.setFontSize(16)
    doc.setFont('helvetica', 'bold')
    doc.text('MARIE KRISTINE NUEVAS, M.D.,D.P.P.S.', center, x, { align: 'center' })
    doc.setFontSize(13)
    doc.setFont('helvetica', 'normal')
    doc.text('PEDIATRICS', center, x += 6, { align: 'center' })

    var row1 = x
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.text('Chong Hua Hospital Mandaue', 50, row1 += 10, { align: 'center' })
    doc.text('Rm 642 Medical Arts Bldg.', 50, row1 += 3, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('Mondays to Thursdays and Saturdays 1:30 PM to 5:00 PM', 50, row1 += 3, { align: 'center' })
    doc.text('Friday (By Appointment) 1 PM to 3 PM', 50, row1 += 3, { align: 'center' })
    doc.text('0916 564 0654', 50, row1 += 3, { align: 'center' })

    doc.setFont('helvetica', 'bold')
    doc.text('Women\'s Ultrasound Center and', 50, row1 += 7, { align: 'center' })
    doc.text('Multispcecialty Clinic (mandaue)', 50, row1 += 3, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('Tuesdays - Thursdays - Saturdays 10:30 PM to 1 PM', 50, row1 += 3, { align: 'center' })
    doc.text('Friday (By Appointment) 12 NN to 1 PM', 50, row1 += 3, { align: 'center' })
    doc.text('0933 695 8984', 50, row1 += 3, { align: 'center' })

    var row2 = x
    doc.setFont('helvetica', 'bold')
    doc.text('Chong Hua Hospital Cebu City', 150, row2 += 10, { align: 'center' })
    doc.text('Rm 1106 Medical Mall Bldg.', 150, row2 += 3, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('Mondays to Wednesdays - Fridays 8 AM to 12 NN', 150, row2 += 3, { align: 'center' })
    doc.text('Tuesdays - Thursdays - Saturdays 8 AM to 10 NN', 150, row2 += 3, { align: 'center' })
    doc.text('0916 564 0654', 150, row2 += 3, { align: 'center' })

    doc.setFont('helvetica', 'bold')
    doc.text('', 150, row2 += 6, { align: 'center' })
    doc.text('Facebook Page: MARIE KRISTINE NUEVAS MD', 150, row2 += 3, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('https://mariekristinenuevasmd.com', 150, row2 += 3, { align: 'center' })
    doc.text('https://seriousmd.com/doc/marie-kristine-nuevas', 150, row2 += 3, { align: 'center' })
    doc.text('', 150, row2 += 3, { align: 'center' })

    x = row2

    // Horizontal line
    // doc.line(14, x += 10, 196, x)
    doc.setLineWidth(1)
    doc.line(14, x += 10, 196, x)
    doc.setLineWidth(0.2)

    const addLabelWithLine = (doc, label, x, y, lineWidth = 100) => {
      const textWidth = doc.getTextWidth(label)
      doc.text(label, x, y)
      doc.line(x + textWidth + 2, y + 1, x + textWidth + lineWidth, y + 1) // +1 for baseline
    }

    const addDynamicRightFooter = (doc, {
      entries = [], // Array of { label, value }
      marginRight = 70,
      marginBottom = 20,
      lineSpacing = 5,
      fontSize = 11
    } = {}) => {
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      doc.setFontSize(fontSize);

      // Bottom Y position
      const startY = pageHeight - marginBottom - ((entries.length - 1) * lineSpacing);

      entries.forEach((entry, index) => {
        var text = ''
        if (entry.label) {
          text = `${entry.label} ${entry.value}`;
        } else {
          text = `${entry.value}`;
        }
        const y = startY + (index * lineSpacing);

        // Align text so the right edge sits at (pageWidth - marginRight)
        doc.setFont('helvetica', entry.fontStyle)
        doc.text(text, pageWidth - marginRight, y, { align: 'left' });
      });
    };

    addLabelWithLine(doc, 'Patient:', 14, x += 10, 117)
    addLabelWithLine(doc, 'Age:', 145, x, 17)
    addLabelWithLine(doc, 'Sex:', 170, x, 17)

    addLabelWithLine(doc, 'Address:', 14, x += 10, 117)
    addLabelWithLine(doc, 'Date:', 145, x, 41)

    addDynamicRightFooter(doc, {
      entries: [
        { label: '', value: 'Marie Kristine A. Nuevas', fontStyle: 'bold', fontSize: 12 },
        { label: 'Lic. No.', value: '117163', fontStyle: 'normal', fontSize: 11 },
        { label: 'S2 No.', value: '___________________', fontStyle: 'normal', fontSize: 11 }
      ]
    });

    // doc.save('prescription.pdf')
    window.open(doc.output('bloburl'))
  }

  return {
    report
  }
}
