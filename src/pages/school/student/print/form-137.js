import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
// import autoTable from 'jspdf-autotable'
import _ from 'lodash'
// import moment from 'moment'
// import HEADER001 from 'src/pages/dashboard/over-all-logo.json'
// import HEADER002 from 'src/pages/dashboard/cebu-port-logo.json'

import DEPEDLOGO from 'src/pages/school/student/print/media/deped.json'
import DIVISIONLOGO from 'src/pages/school/student/print/media/division.json'
// import BORDERIMG from 'src/pages/school/student/print/border/1.json'

import { useFont } from 'src/pages/school/student/print/font/index'

import { useHelper } from 'src/composables/useAPI'
export function useForm137() {
  const { moment } = useHelper()

  const multipleForm137 = (params) => {
    let doc = new jsPDF({
      orientation: 'portrait'
    })
    const { setting, student } = params
    _.each(student, (value, index) => {
      doc = form137({
        setting,
        student: value
      }, doc)
      if ((student.length - 1) > index) {
        console.log('multipleForm137')
        doc.addPage()
      }
    })

    window.open(doc.output('bloburl'))
  }

  const formatMessage = (doc, text, position) => {
    doc.setFontSize(10);

    const x = 10;            // left margin
    let y = position;        // starting y-position
    const maxWidth = 190;    // max line width
    const lineHeight = 7;
    const indentWidth = 15;  // indent for first line

    // Parse text for **bold** parts
    const regex = /\*\*(.+?)\*\*/g;
    let lastIndex = 0;
    const chunks = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
      chunks.push({ text: text.substring(lastIndex, match.index), style: "normal" });
      }
      chunks.push({ text: match[1], style: "bold" });
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < text.length) {
      chunks.push({ text: text.substring(lastIndex), style: "normal" });
    }

    // Split into paragraphs at explicit newlines
    const paragraphs = text.split(/\n+/);

    paragraphs.forEach((para) => {
      // Re-parse each paragraph for bold chunks
      let localChunks = [];
      let localLastIndex = 0;
      regex.lastIndex = 0; // reset regex state for each paragraph
      while ((match = regex.exec(para)) !== null) {
        if (match.index > localLastIndex) {
          localChunks.push({ text: para.substring(localLastIndex, match.index), style: "normal" });
        }
        localChunks.push({ text: match[1], style: "bold" });
        localLastIndex = match.index + match[0].length;
      }
      if (localLastIndex < para.length) {
        localChunks.push({ text: para.substring(localLastIndex), style: "normal" });
      }

      let currentX = x + indentWidth;
      let isFirstLine = true;

      localChunks.forEach(chunk => {
        doc.setFont('helvetica', chunk.style);
        const words = chunk.text.split(/(\s+)/); // split by words + spaces

        words.forEach(word => {
          const wordWidth = doc.getTextWidth(word);

          if (currentX + wordWidth > x + maxWidth) {
            y += lineHeight;
            if (isFirstLine) {
              currentX = x;        // remove indent after first line
              isFirstLine = false;
            } else {
              currentX = x;
            }
          }

          doc.text(word, currentX, y);
          currentX += wordWidth;
        });
      });

      // after finishing a paragraph, move to next line with spacing
      y += lineHeight * 1.5;
    });
    return {
      doc,
      y
    }
  }

  const form137 = (params, _doc) => {
    console.log(params)
    const { setting, student } = params

    // var b = setting.background_color
    // var f = setting.fore_color
    // _doc.setTextColor(f[0], f[1], f[2])
    // _doc.setFillColor(b[0], b[1], b[2])
    // _doc.rect(0, 0, 300, 210, 'F')
    // if (setting.is_frame) {
    //   var BORDER = setting.frame ? setting.frame : BORDERIMG[0].border
    //   if (BORDER) {
    //     _doc.addImage(BORDER, 'PNG', 0, 0, 297, 210)
    //   }
    // }

    const {
      old_english,
      bookManBoldFont
    } = useFont()

    
    var isEmpty = (p) => {
      if (p) {
        return p
      }
      return ''
    }

    var depedLogoPotistionX = 15
    
    var DLOGO = DEPEDLOGO[0].link
    if (DLOGO) {
      _doc.addImage(DLOGO, 'JPEG', 15, 9, 25, 25, { align: 'center' })
      // _doc.addImage(DIVISIONLOGO, 'JPEG', 240, 9, 50, 50)
    }
    var DIVLOGO = DIVISIONLOGO[0].link
    if (DIVLOGO) {
      _doc.addImage(DIVLOGO, 'JPEG', 168, 9, 25, 25, { align: 'center' })
    }

    var pageWidth = _doc.internal.pageSize.width || _doc.internal.pageSize.getWidth()
    var center = pageWidth / 2
    _doc = old_english(_doc, 14)
    _doc.text('Republic of the Philippines', center, depedLogoPotistionX, { align: 'center' })

    _doc = old_english(_doc, 18)
    _doc.text('Department of Education', center, depedLogoPotistionX += 7, { align: 'center' })

    _doc = bookManBoldFont(_doc, 11)
    _doc.text('REGION VII', center, depedLogoPotistionX += 6, { align: 'center' })

    _doc = bookManBoldFont(_doc, 11)
    _doc.text('DIVISION OF ' + isEmpty(setting.school_division), center, depedLogoPotistionX += 6, { align: 'center' })

    _doc = bookManBoldFont(_doc, 14)
    _doc.text(setting.name, center, depedLogoPotistionX += 10, { align: 'center' })

    depedLogoPotistionX += 5
    _doc.setLineWidth(0.5)
    _doc.line(8, depedLogoPotistionX, 202, depedLogoPotistionX)

    _doc.setFont('helvetica', 'bold')
    _doc.setFontSize(16)
    _doc.text(`SECONDARY SCHOOL STUDENT'S PERMANENT RECORD`, center, depedLogoPotistionX += 10, { align: 'center' })

    _doc.setFont('helvetica', 'normal')
    _doc.setFontSize(10)
    _doc.text('Name: _________________________________________________', 9, depedLogoPotistionX += 10)
    _doc.text(student.format_name ? student.format_name : '', 23, depedLogoPotistionX)
    _doc.text('Date of Birth: ________________ ', 119, depedLogoPotistionX)
    _doc.text(student.format_birth_date ? student.format_birth_date : '', 142, depedLogoPotistionX)
    _doc.text('Gender: _______', 174.5, depedLogoPotistionX)
    _doc.text(student.gender ? student.gender : '', 192, depedLogoPotistionX)

    _doc.text('Parent or Guardian: ________________________________________________', 9, depedLogoPotistionX += 5)
    _doc.text(student.guardian_name ? student.guardian_name : '', 45, depedLogoPotistionX)
    _doc.text('Occupation: _______________________ ', 137, depedLogoPotistionX)

    _doc.text('Address of Parent or Guardian: _________________________________________________________________________', 9, depedLogoPotistionX += 5)

    _doc.text('Intermediate course complete (School): _______________________________', 9, depedLogoPotistionX += 5)
    _doc.text('Year: ________', 135, depedLogoPotistionX)
    _doc.text('General Average: ______', 161.5, depedLogoPotistionX)

    var loopx = depedLogoPotistionX

    // var nestedTableHeight = 100
    for (var loop = 0; loop < 4; loop++) {
      autoTable(_doc, {
        theme: 'grid',
        head: [],
        body: [
          [
            { content: 'Subject', rowSpan: 2, styles: { halign: 'center', valign: 'middle', fontStyle: 'bold' } },
            { content: 'Periodical Rating', colSpan: 4, rowSpan: 1, styles: { halign: 'center', valign: 'middle', fontStyle: 'bold' } },
            { content: 'Final Rating', rowSpan: 2, styles: { halign: 'center', valign: 'middle', fontStyle: 'bold' } },
            { content: 'Action Taken', rowSpan: 2, styles: { halign: 'center', valign: 'middle', fontStyle: 'bold' } },
            { content: 'Units Earn', rowSpan: 2, styles: { halign: 'center', valign: 'middle', fontStyle: 'bold' } },
            { content: 'Extra-Curriculum\nActivities', rowSpan: 2, styles: { halign: 'center', valign: 'middle', fontStyle: 'bold' } }
          ],
          [
            { content: 1, styles: { halign: 'center', valign: 'middle' } },
            { content: 2, styles: { halign: 'center', valign: 'middle' } },
            { content: 3, styles: { halign: 'center', valign: 'middle' } },
            { content: 4, styles: { halign: 'center', valign: 'middle' } }
          ],
          [
            { content: 'Filipino', styles: { fontStyle: 'bold' } }
          ],
          [
            { content: 'English', styles: { fontStyle: 'bold' } }
          ],
          [
            { content: 'Mathematics', styles: { fontStyle: 'bold' } }
          ],
          [
            { content: 'Science', styles: { fontStyle: 'bold' } }
          ],
          [
            { content: 'Araling Panlipunan', styles: { fontStyle: 'bold' } }
          ],
          [
            { content: 'EsP', styles: { fontStyle: 'bold' } }
          ],
          [
            { content: 'EPP/TLE', styles: { fontStyle: 'bold' } }
          ],
          [
            { content: 'MAPEH', styles: { fontStyle: 'bold' } }
          ],
          [
            { content: '    Music', styles: { fontStyle: 'italic' } }
          ],
          [
            { content: '    Arts', styles: { fontStyle: 'italic' } }
          ],
          [
            { content: '    PE', styles: { fontStyle: 'italic' } }
          ],
          [
            { content: '    Health', styles: { fontStyle: 'italic' } }
          ]
        ],
        startY: loopx += 5,
        margin: 8,
        headStyles: { fillColor: 'fff' },
        columnStyles: {
          0: { cellWidth: 35 },
          1: { cellWidth: 18 },
          2: { cellWidth: 18 },
          3: { cellWidth: 18 },
          4: { cellWidth: 18 },
          5: { cellWidth: 20 },
          6: { cellWidth: 20 },
          7: { cellWidth: 20 }
        },
        styles: {
          fillColor: [255, 255, 255],
          textColor: 'black',
          fontSize: 7,
          lineColor: [0, 0, 0],
          tableLineWidth: 0.2,
          cellPadding: 0.7
        }
      })

      autoTable(_doc, {
        theme: 'grid',
        head: [],
        body: [
          [
            { content: '', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Jun', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Jul', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Aug', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Sep', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Oct', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Nov', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Dec', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Jan', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Feb', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Mar', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Apr', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'May', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } },
            { content: 'Total', styles: { halign: 'center', valign: 'middle', fontStyle: 'normal' } }
          ],
          [
            { content: 'Days of School', styles: { fontStyle: 'normal' } }
          ],
          [
            { content: 'Days Present', styles: { fontStyle: 'normal' } }
          ]
        ],
        startY: _doc.lastAutoTable.finalY + 2,
        margin: 8,
        headStyles: { fillColor: 'fff' },
        columnStyles: {
          0: { cellWidth: 35 },
          1: { cellWidth: 9 },
          2: { cellWidth: 9 },
          4: { cellWidth: 9 },
          3: { cellWidth: 9 },
          5: { cellWidth: 9 },
          6: { cellWidth: 9 },
          7: { cellWidth: 9 },
          8: { cellWidth: 9 },
          9: { cellWidth: 10 },
          10: { cellWidth: 10 },
          11: { cellWidth: 10 },
          12: { cellWidth: 10 }
        },
        styles: {
          fillColor: [255, 255, 255],
          textColor: 'black',
          fontSize: 7,
          lineColor: [0, 0, 0],
          tableLineWidth: 0.2,
          cellPadding: 0.7
        }
      })

      _doc.setFont('helvetica', 'normal')
      _doc.setFontSize(7)
      var bottom = _doc.lastAutoTable.finalY
      _doc.text('Has Advance Units in ', 9, bottom += 3)
      _doc.text('Lack Units in ', 9, bottom += 3)
      _doc.text('To be Classified as ', 9, bottom += 3)
      _doc.text('________________________________________', 70, bottom, { align: 'center' })
      _doc.text('(Cur. Year)', 70, bottom + 3, { align: 'center' })
      _doc.text('Total number of years in School to date _____________________', 130, bottom)
      
      loopx = bottom + 5

      if (((loop + 1) % 2) === 0) {
        if (loop + 1 !== 4) {
          loopx = 20
          _doc.addPage()
        }
      }
    }

    var date = setting.date ? setting.date : moment()
    var d = {
      day: moment(date),
      month: moment(date).format('MMMM, YYYY'),
      year: moment(date).format('YYYY')
    }

    var text = '          I certify that this a true of **' + student.format_name + '**. This student is, on this  **' + moment(d.day).format('Do') + '** day of **' + d.month + '** eligible For admission TO COLLEGE year as regular/an irregular student, and has no property responsibility in this school.'
    const fMessage = formatMessage(_doc, text, loopx += 19)

    _doc = fMessage.doc
    loopx = fMessage.y

    _doc.setFont('helvetica', 'bold')
      .setFontSize(10)
    _doc.text(isEmpty(setting.principal), 170, loopx += 20, { align: 'center' })
    _doc.setFont('helvetica', 'normal')
      .setFontSize(10)
    _doc.text('Principal', 170, loopx += 4, { align: 'center' })
    
    return _doc
  }

  return {
    multipleForm137,
    formatMessage
  }
}