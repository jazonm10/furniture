import jsPDF from 'jspdf'
// import autoTable from 'jspdf-autotable'
import { useJspdf, useJspdfFormat } from 'src/composables/jspdf'

export function usePrecription() {

  const prescription = (params) => {

    const {
      addLabelWithLine,
      addParagraph,
      addDynamicRightFooter
    } = useJspdf()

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
        'Patient': params.full_name,
        'Age': params.format_age,
        'Sex': params.gender // Empty value for Date, line will auto-expand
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
        'Address': params.address,
        'Date': params.format_created_at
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

    const medications = [
      'Paracetamol 500mg',
      'Paracetamol 500mg',
      'Paracetamol 500mg'
    ]
    const lineGap = 6;
  
    y = addParagraph(doc, {
      label: 'Diagnosis:',
      text: 'The patient presents with acute pharyngitis and fever., The patient presents with acute pharyngitis and fever., The patient presents with acute pharyngitis and fever.',
      x: 14,
      y: y += 20
    });

    // Prescription (Rx)
    doc.setFont(undefined, 'bold');
    doc.setFontSize(14)
    doc.text('Rx:', 14, y += 10);
    y += 6;

    doc.setFont(undefined, 'normal');
    doc.setFontSize(12)
    if (medications.length === 0) {
      doc.text('- ________________________________________', 18, y);
      y += lineGap;
    } else {
      medications.forEach(med => {
        doc.text(`- ${med}`, 18, y);
        y += lineGap;
      });
    }

    y = addParagraph(doc, {
      label: 'Remarks:',
      text: 'The patient presents with acute pharyngitis and fever., The patient presents with acute pharyngitis and fever., The patient presents with acute pharyngitis and fever.',
      x: 14,
      y: y += 10
    });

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
    prescription
  }
}
