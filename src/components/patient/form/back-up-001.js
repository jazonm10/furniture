import jsPDF from 'jspdf'
// import autoTable from 'jspdf-autotable'
import { useJspdf, useJspdfFormat  } from 'src/composables/jspdf'

export function userReport() {

  const medicalCertificate = () => {

    const {
      addLabelWithLine,
      addDynamicRightFooter,
      paragraph,
      paragraphIndent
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

    addLabelWithLine(doc, {
      labels: ['Patient', 'Age', 'Sex'],
      data: {
        'Patient': 'Jason',
        'Age': '20',
        'Sex': 'Male' // Empty value for Date, line will auto-expand
      },
      customColumnWidths: {
        'Age': 30,
        'Sex': 30,
        // 'License No': 70  // fixed column width
      },
      customLineWidths: {
        'Age': 24,
        'Sex': 24,
        // fixed line width
        // 'License No' auto expands line
        // 'Date' auto expands column and line
      },
      fontSize: 11,
      y: y += 10
    })

    addLabelWithLine(doc, {
      labels: ['Address', 'Date'],
      data: {
        'Address': 'Umapad Mandaue City',
        'Date': '04-13-2025'
      },
      customColumnWidths: {
        'Date': 65
        // 'License No': 70  // fixed column width
      },
      customLineWidths: {
        'Date': 58
        // fixed line width
        // 'License No' auto expands line
        // 'Date' auto expands column and line
      },
      fontSize: 11,
      y: y += 10
    })
    // addLabelWithLine(doc, 'Age:', 145, x, 17)
    // addLabelWithLine(doc, 'Sex:', 170, x, 17)

    // addLabelWithLine(doc, 'Address:', 14, x += 10, 117)
    // addLabelWithLine(doc, 'Date:', 145, x, 41)

    let nextY = y += 20;

    nextY = paragraph(doc, {
      indent: 5,
      label: 'This is to certify that I have seen:',
      startY: nextY,
      text: 'Jason Escoton'
    });

    nextY = paragraphIndent(doc, {
      indent: 30,
      label: 'Diagnosis:',
      startY: nextY += 10,
      fontSize: 12,
      text: 'The patient presents with acute pharyngitis and fever., The patient presents with acute pharyngitis and fever., The patient presents with acute pharyngitis and fever.'
    });

    nextY = paragraphIndent(doc, {
      indent: 30,
      label: 'Remarks:',
      startY: nextY += 10,
      fontSize: 12,
      text: `It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`
    });

    nextY = paragraphIndent(doc, {
      indent: 30,
      label: 'Other',
      fontSize: 12,
      startY: nextY += 10,
      text: ''
    });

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
