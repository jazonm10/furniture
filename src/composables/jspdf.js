
import _ from 'lodash'

export function useJspdf() {

  const addLabelWithLine = (doc, {
    labels = [],           // e.g., ['License No', 'S2 No']
    data = {},             // e.g., { 'License No': '123456' }
    y = 100,
    x = 14,
    totalWidth = 180,
    fontSize = 10,
    labelFontStyle = 'bold',
    lineWeight = 0.3,
    gapBetween = 5,
    customColumnWidths = {},   // Optional widths per label
    customLineWidths = {}      // Optional line widths
  }) => {
    doc.setFontSize(fontSize);
    doc.setFont(undefined, labelFontStyle);

    const fixedWidth = Object.values(customColumnWidths).reduce((a, b) => a + b, 0);
    const flexibleLabels = labels.filter(label => !(label in customColumnWidths));
    const flexibleWidth = (totalWidth - fixedWidth - gapBetween * (labels.length - 1)) / flexibleLabels.length;

    let cursorX = x;

    labels.forEach(label => {
      const columnWidth = customColumnWidths[label] ?? flexibleWidth;
      const labelText = `${label}: `;
      const labelWidth = doc.getTextWidth(labelText);

      // Label
      doc.text(labelText, cursorX, y);

      // Line start (after label)
      const lineStartX = cursorX + labelWidth;
      const lineY = y + 1;

      // Line width (custom or fill column)
      const lineWidth = customLineWidths[label] ?? (columnWidth - labelWidth);

      // Line
      doc.setLineWidth(lineWeight);
      doc.line(lineStartX, lineY, lineStartX + lineWidth, lineY);

      // Data
      const value = data[label] ?? '';
      const valueWidth = doc.getTextWidth(value);
      const valueX = lineStartX + (lineWidth - valueWidth) / 2; // center
      doc.setFont(undefined, 'normal');
      if (value) doc.text(value, valueX, y);

      cursorX += columnWidth + gapBetween;
    });

    return y + fontSize + 3;
  };

  const addDynamicRightFooter = (doc, {
    entries = [], // Array of { label, value }
    marginRight = 70,
    marginBottom = 20,
    lineSpacing = 5,
    fontSize = 11
  } = {}) => {
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()

    doc.setFontSize(fontSize)

    // Bottom Y position
    const startY = pageHeight - marginBottom - ((entries.length - 1) * lineSpacing)

    entries.forEach((entry, index) => {
      var text = ''
      if (entry.label) {
        text = `${entry.label} ${entry.value}`
      } else {
        text = `${entry.value}`
      }
      const y = startY + (index * lineSpacing)

      // Align text so the right edge sits at (pageWidth - marginRight)
      doc.setFont('helvetica', entry.fontStyle)
      doc.text(text, pageWidth - marginRight, y, { align: 'left' })
    })
  }

  const paragraph = (doc, {
    label = '',
    text = '',
    startX = 14,
    startY = 100,
    maxWidth = 180,
    lineHeight = 7,
    fontSize = 12,
    labelFontStyle = 'bold',
    indent = 5
  }) => {
    doc.setFontSize(fontSize);
  
    // Draw label
    doc.setFont(undefined, labelFontStyle);
    doc.text(`${label}`, startX, startY);
  
    const labelWidth = doc.getTextWidth(label + ' ');
  
    doc.setFont(undefined, 'normal');
  
    const words = text.split(' ');
    let x = startX + labelWidth + indent; // Start after label + indent
    let y = startY;
    let lineStartX = x; // Start line after label
  
    words.forEach((word, idx) => {
      const spaced = idx < words.length - 1 ? word + ' ' : word;
      const wordWidth = doc.getTextWidth(spaced);
  
      if (x + wordWidth > startX + maxWidth) {
        // Underline only under text, not under label
        doc.setLineWidth(0.3);
        doc.line(lineStartX, y + 1.5, startX + maxWidth, y + 1.5);
  
        // Move to next line
        y += lineHeight;
        x = startX;
        lineStartX = x; // Reset line start for non-label lines
      }
  
      doc.text(spaced, x, y);
      x += wordWidth;
    });
  
    // Final underline only under text portion
    doc.setLineWidth(0.3);
    doc.line(lineStartX, y + 1.5, startX + maxWidth, y + 1.5);
  
    return y + lineHeight;
  };

  const paragraphIndent = (doc, {
    label = '',
    text = '',
    startX = 14,
    startY = 100,
    maxWidth = 180,
    lineHeight = 7,
    fontSize = 12,
    labelFontStyle = 'bold',
    indent = 20,
    placeholderLines = 3,
  }) => {
    doc.setFontSize(fontSize);

    // Draw label
    doc.setFont(undefined, labelFontStyle);
    doc.text(label, startX, startY);

    const paraX = startX + indent;
    const availableWidth = maxWidth - (paraX - startX);

    doc.setFont(undefined, 'normal');
    text = text.replace('\n', ' ')
    var words = text.trim() ? text.trim().split(' ') : [];

    let y = startY;
    let lineWords = [];

    const flushLine = (lineX, wordsInLine) => {
      const lineText = wordsInLine.join(' ');
      if (lineText) {
        doc.text(lineText, lineX, y);
      }
      doc.setLineWidth(0.3);
      doc.line(lineX, y + 1.5, startX + maxWidth, y + 1.5);
    };

    if (words.length === 0) {
      // Empty input: draw placeholder lines
      for (let i = 0; i < placeholderLines; i++) {
        doc.setLineWidth(0.3);
        doc.line(paraX, y + 1.5, startX + maxWidth, y + 1.5);
        y += lineHeight;
      }
    } else {
      words.forEach(word => {
        const testLine = [...lineWords, word].join(' ');
        const testWidth = doc.getTextWidth(testLine);

        if (testWidth > availableWidth) {
          flushLine(paraX, lineWords);
          y += lineHeight;
          lineWords = [word];
        } else {
          lineWords.push(word);
        }
      });

      // Final line
      if (lineWords.length) {
        flushLine(paraX, lineWords);
      }
    }

    return y + lineHeight;
  };

  // const addParagraph = (doc, label, text, x = 14, y) => {
  const addParagraph = (doc, {
    label = '',
    text = '',
    x = 14,
    y
  }) => {
    doc.setFontSize(14)
    doc.setFont(undefined, 'bold');
    doc.text(`${label}`, x, y);
    y += 7;
    doc.setFontSize(12)
    doc.setFont(undefined, 'normal');
    const lines = doc.splitTextToSize(text || '__________________________', 180);
    lines.forEach(line => {
      doc.text(`    ${line}`, x, y); // Indent paragraph
      y += 5;
    });

    return y + 2;
  };

  const addLabel = (doc, {
    label = 'MEDICAL CERTIFICATE',
    y,
    x = 14,
    align = 'center'
  }) => {
    if (align === 'center') {
      var pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth()
      var center = pageWidth / 2
      doc.setFontSize(16)
      doc.setFont('helvetica', 'bold')
      doc.text(label, center, y, { align })
    } else {
      doc.setFontSize(16)
      doc.setFont('helvetica', 'bold')
      doc.text(label, x, y, { align })
    }
    

    return y + 2;
  };

  const addLabelWithLineAndData = (doc, {
    label = '',
    value = '',
    x = 14,
    y = 100,
    labelFont = 'bold',
    valueFont = 'normal',
    fontSize = 11,
    totalWidth = 70,
    lineWeight = 0.3,
    align = 'center' // or 'left' or 'right'
  }) => {
    doc.setFontSize(fontSize);
  
    // Draw label
    doc.setFont(undefined, labelFont);
    const labelText = `${label}:`;
    doc.text(labelText, x, y);
  
    const labelWidth = doc.getTextWidth(labelText);
    const lineX = x + labelWidth + 2;
    const lineY = y + 1;
    const lineWidth = totalWidth - labelWidth;
  
    // Draw line
    doc.setLineWidth(lineWeight);
    doc.line(lineX, lineY, lineX + lineWidth, lineY);
  
    // Draw value on line
    if (value) {
      doc.setFont(undefined, valueFont);
      const valueWidth = doc.getTextWidth(value);
      let valueX;
  
      if (align === 'center') {
        valueX = lineX + (lineWidth - valueWidth) / 2;
      } else if (align === 'right') {
        valueX = lineX + lineWidth - valueWidth - 1;
      } else {
        valueX = lineX + 1;
      }
  
      doc.text(value, valueX, y);
    }
  
    return y + fontSize + 2;
  };

  const addRequestForLaboratory = (doc, {
    boxSize = 4,
    gapY = 8,
    gapX = 14,
    requests = [],
    y,
    fontSize = 12,
    fontStyle = 'bold'
  }) => {
    console.log('requests', requests)
    const labOptions = [
      'CBC', 'Urinalysis',
      'Stool Exam', 'Chest X-ray',
      'Others'
    ];

    doc.setFontSize(fontSize)
    doc.setFont('helvetica', fontStyle)

    _.each(labOptions, (val) => {
      // doc.text(val, gapX + 6, y);
      console.log('filter', requests.filter((res) => {
        return res.label === val && res.value
      }))
      if (val === 'Others') {
        var other = requests.filter((res) => {
          return res.label === val && res.value
        })
        if (!_.isEmpty(other)) {
          paragraphIndent(doc, {
            indent: 17,
            label: 'Others:',
            startX: gapX + 6,
            startY: y,
            fontSize: 12,
            maxWidth: 140,
            labelFontStyle: 'normal',
            text: other[0].remarks
          });
        }
      } else {
        doc.text(val, gapX + 6, y);
      }
      if (!_.isEmpty(requests.filter((res) => {
        return res.label === val && res.value
      }))) {
        doc.rect(gapX, y - boxSize + 1, boxSize, boxSize, 'FD');
      } else {
        doc.rect(gapX, y - boxSize + 1, boxSize, boxSize);
      }
      y += gapY;
    })

    return y;
  }

  return {
    addLabel,
    addLabelWithLine,
    addDynamicRightFooter,
    paragraph,
    paragraphIndent,
    addParagraph,
    addLabelWithLineAndData,
    addRequestForLaboratory
  }
}


export function useJspdfFormat() {
  const header = (doc, {
    y,
    lineSpacing = 4
  }) => {
    var pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth()
    var center = pageWidth / 2
    doc.setFontSize(16)
    doc.setFont('helvetica', 'bold')
    doc.text('MARIE KRISTINE NUEVAS, M.D.,D.P.P.S.', center, y, { align: 'center' })
    doc.setFontSize(13)
    doc.setFont('helvetica', 'normal')
    doc.text('PEDIATRICS', center, y += 6, { align: 'center' })

    var row1 = y
    doc.setFontSize(9)
    doc.setFont('helvetica', 'bold')
    doc.text('Chong Hua Hospital Mandaue', 50, row1 += 10, { align: 'center' })
    doc.text('Rm 642 Medical Arts Bldg.', 50, row1 += lineSpacing, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('Mondays to Thursdays and Saturdays 1:30 PM to 5:00 PM', 50, row1 += lineSpacing, { align: 'center' })
    doc.text('Friday (By Appointment) 1 PM to 3 PM', 50, row1 += lineSpacing, { align: 'center' })
    doc.text('0916 564 0654', 50, row1 += lineSpacing, { align: 'center' })

    doc.setFont('helvetica', 'bold')
    doc.text('Women\'s Ultrasound Center and', 50, row1 += 7, { align: 'center' })
    doc.text('Multispcecialty Clinic (mandaue)', 50, row1 += lineSpacing, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('Tuesdays - Thursdays - Saturdays 10:30 PM to 1 PM', 50, row1 += lineSpacing, { align: 'center' })
    doc.text('Friday (By Appointment) 12 NN to 1 PM', 50, row1 += lineSpacing, { align: 'center' })
    doc.text('0933 695 8984', 50, row1 += lineSpacing, { align: 'center' })

    var row2 = y
    doc.setFont('helvetica', 'bold')
    doc.text('Chong Hua Hospital Cebu City', 155, row2 += 10, { align: 'center' })
    doc.text('Rm 1106 Medical Mall Bldg.', 155, row2 += lineSpacing, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('Mondays to Wednesdays - Fridays 8 AM to 12 NN', 155, row2 += lineSpacing, { align: 'center' })
    doc.text('Tuesdays - Thursdays - Saturdays 8 AM to 10 NN', 155, row2 += lineSpacing, { align: 'center' })
    doc.text('0916 564 0654', 155, row2 += lineSpacing, { align: 'center' })

    doc.setFont('helvetica', 'bold')
    doc.text('', 155, row2 += 6, { align: 'center' })
    doc.text('Facebook Page: MARIE KRISTINE NUEVAS MD', 155, row2 += lineSpacing, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('https://mariekristinenuevasmd.com', 155, row2 += lineSpacing, { align: 'center' })
    doc.text('https://seriousmd.com/doc/marie-kristine-nuevas', 155, row2 += lineSpacing, { align: 'center' })
    doc.text('', 150, row2 += lineSpacing, { align: 'center' })

    return row2
  }

  return {
    header
  }
}
