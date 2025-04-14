import jsPDF from 'jspdf'
// import autoTable from 'jspdf-autotable'
import { useJspdf, useJspdfFormat  } from 'src/composables/jspdf'

export function useMedicalCertificate() {

  const medicalCertificate = (params) => {

    const {
      addLabel,
      addDynamicRightFooter,
      paragraphIndent,
      addLabelWithLineAndData
    } = useJspdf()
  
    // Header
    const {
      header
    } = useJspdfFormat()

    const doc = new jsPDF()
    // Header
    
    var y = 20
  
    y = header(doc, {
      y
    })

    // Horizontal line
    // doc.line(14, x += 10, 196, x)
    doc.setLineWidth(1)
    doc.line(14, y += 10, 196, y)
    doc.setLineWidth(0.2)
    // addLabelWithLine(doc, 'Age:', 145, x, 17)
    // addLabelWithLine(doc, 'Sex:', 170, x, 17)

    // addLabelWithLine(doc, 'Address:', 14, x += 10, 117)
    // addLabelWithLine(doc, 'Date:', 145, x, 41)
    // labelWithLine(doc, 'Date: 2020-01-01', 100, y += 10, 30)
    addLabelWithLineAndData(doc, {
      label: 'Date',
      value: params.format_created_at,
      x: 120,
      y: y += 20,
      totalWidth: 72,
      align: 'center',
      labelFont: 'normal'
    })

    addLabel(doc, { label: 'MEDICAL CERTIFICATE', y: y += 20 })

    addLabelWithLineAndData(doc, {
      label: 'This is to certify that I have seen',
      value: params.full_name,
      x: 14,
      y: y += 20,
      totalWidth: 178,
      align: 'center',
      labelFont: 'bold',
      fontSize: 12
    })

    let nextY = y += 10;

    nextY = paragraphIndent(doc, {
      indent: 30,
      label: 'Diagnosis:',
      startY: nextY += 10,
      fontSize: 12,
      text: params.diagnosis
    });

    nextY = paragraphIndent(doc, {
      indent: 30,
      label: 'Remarks:',
      startY: nextY += 10,
      fontSize: 12,
      text: params.remarks
    });

    // nextY = paragraphIndent(doc, {
    //   indent: 30,
    //   label: 'Other',
    //   fontSize: 12,
    //   startY: nextY += 10,
    //   text: ''
    // });

    addDynamicRightFooter(doc, {
      entries: [
        { label: '', value: 'Marie Kristine A. Nuevas', fontStyle: 'bold', fontSize: 12 },
        { label: 'Lic. No.', value: '117163', fontStyle: 'normal', fontSize: 11 },
        { label: 'S2 No.', value: '___________________', fontStyle: 'normal', fontSize: 11 }
      ]
    });

    console.log(nextY)

    // doc.save('prescription.pdf')
    window.open(doc.output('bloburl'))
  }

  return {
    medicalCertificate
  }
}
