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
    doc.text('Chong Hua Hospital Mandaue', 50, row1 += 7, { align: 'center' })
    doc.text('Rm 642 Medical Arts Bldg.', 50, row1 += 3, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('Mondays to Thursdays and Saturdays 1:30 PM to 5:00 PM', 50, row1 += 3, { align: 'center' })
    doc.text('Friday (By Appointment) 1 PM to 3 PM', 50, row1 += 3, { align: 'center' })
    doc.text('0916 564 0654', 50, row1 += 3, { align: 'center' })

    var row2 = x
    doc.setFont('helvetica', 'bold')
    doc.text('Chong Hua Hospital Mandaue', 150, row2 += 10, { align: 'center' })
    doc.text('Rm 642 Medical Arts Bldg.', 150, row2 += 3, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('Mondays to Thursdays and Saturdays 1:30 PM to 5:00 PM', 150, row2 += 3, { align: 'center' })
    doc.text('Friday (By Appointment) 1 PM to 3 PM', 150, row2 += 3, { align: 'center' })
    doc.text('0916 564 0654', 150, row2 += 3, { align: 'center' })

    doc.setFont('helvetica', 'bold')
    doc.text('Chong Hua Hospital Mandaue', 150, row2 += 6, { align: 'center' })
    doc.text('Rm 642 Medical Arts Bldg.', 150, row2 += 3, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('Mondays to Thursdays and Saturdays 1:30 PM to 5:00 PM', 150, row2 += 3, { align: 'center' })
    doc.text('Friday (By Appointment) 1 PM to 3 PM', 150, row2 += 3, { align: 'center' })
    doc.text('0916 564 0654', 150, row2 += 3, { align: 'center' })

    // // Horizontal line
    // doc.line(14, x += 10, 196, x)

    // // Patient Info
    // doc.setFontSize(12)
    // doc.text('Patient Name: John Doe', 14, x += 10)
    // doc.text('Age: 35', 14, x += 6)
    // doc.text('Date: ' + new Date().toLocaleDateString(), 14, x += 6)

    // // Prescription Table
    // autoTable(doc, {
    //   startY: x += 10,
    //   head: [['Medicine', 'Dosage', 'Frequency', 'Duration']],
    //   body: [
    //     ['Amoxicillin', '500mg', '3 times/day', '7 days'],
    //     ['Ibuprofen', '200mg', 'as needed', '5 days'],
    //     ['Vitamin D', '1000 IU', '1/day', '30 days']
    //   ],
    //   styles: { fontSize: 10 },
    //   headStyles: { fillColor: [0, 123, 255] }, // Optional color styling
    // })

    // // Footer / Signature
    // const finalY = doc.lastAutoTable.finalY + 20
    // doc.text('Doctor Signature: ______________________', 14, finalY)
    // doc.text('Stay hydrated and follow up in one week.', 14, finalY + 10)

    // doc.save('prescription.pdf')
    window.open(doc.output('bloburl'))
  }

  return {
    report
  }
}
