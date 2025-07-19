import JsPDF from 'jspdf'
// import autoTable from 'jspdf-autotable'
import _ from 'lodash'
// import moment from 'moment'
// import HEADER001 from 'src/pages/dashboard/over-all-logo.json'
// import HEADER002 from 'src/pages/dashboard/cebu-port-logo.json'

import DEPEDLOGO from 'src/pages/school/student/print/media/deped.json'
import DIVISIONLOGO from 'src/pages/school/student/print/media/division.json'
// import BORDERIMG from 'src/pages/school/student/print/border/1.json'

import { useFont } from 'src/pages/school/student/print/font/index'

// import { useHelper } from 'src/composables/useAPI'
export function useGoodMoral() {
  // const { moment } = useHelper()

  const multipleCertificate = (params) => {
    let doc = new JsPDF({
      orientation: 'portrait'
    })
    const { setting, student } = params
    _.each(student, (value, index) => {
      doc = goodMoral({
        setting,
        student: value
      }, doc)
      if ((student.length - 1) > index) {
        console.log('multipleCertificate')
        doc.addPage()
      }
    })

    window.open(doc.output('bloburl'))
  }

  const formatMessage = (doc, text, position) => {
    doc.setFontSize(12);

    const x = 14;            // left margin
    let y = position;        // starting y-position
    const maxWidth = 180;    // max line width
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

  const goodMoral = (params, _doc) => {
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

    _doc.setFont('helvetica', 'bold')
    _doc.setFontSize(16)
    _doc.text('CERTIFICATE OF GOOD MORAL CHARACTER', center, depedLogoPotistionX += 10, { align: 'center' })

    _doc.setFont('helvetica', 'normal')
        .setFontSize(12)
    _doc.text('TO WHOM IT MAY CONCERN: ', 20, depedLogoPotistionX += 20)

    // _doc = bookManBoldFont(_doc, 18)
    // _doc.text(student.format_name, center, depedLogoPotistionX += 10, { align: 'center' })
    // _doc = bookManRegularFont(_doc, 10)
    // _doc.text('Learner Referrence Number (LRN): ' + isEmpty(student.lrn_number), center, depedLogoPotistionX += 5, { align: 'center' })

    const fMessage = formatMessage(_doc, student.body, depedLogoPotistionX += 20)

    _doc = fMessage.doc
    depedLogoPotistionX = fMessage.y

    _doc.setFont('helvetica', 'bold')
      .setFontSize(10)
    _doc.text(isEmpty(setting.principal), 170, depedLogoPotistionX += 25, { align: 'center' })
    _doc.setFont('helvetica', 'normal')
      .setFontSize(10)
    _doc.text('Principal', 170, depedLogoPotistionX += 4, { align: 'center' })

    
    _doc.text('Not valid without seal', 25, depedLogoPotistionX += 30)

    console.log('student.body', student.body)

    // _doc.html(student.body, {
    //   callback: () => {
    //   }
    // })

    // _doc = formatMessage(_doc,
    //   'This is certify that **' + student.format_name + '** is officially enrolled as **GRADE 10 Senior High School** student of this school, **SY 2021-2022**.',
    //   depedLogoPotistionX += 20
    // )

    // _doc = formatMessage(_doc,
    //   'This further certifies that he/she is of good moral character having not subjected to disciplinary action while a student in this school.',
    //   depedLogoPotistionX += 20
    // )

    // _doc = formatMessage(_doc,
    //   'Issued upon request of the interested party for whatever legal purpose it may server him/her.',
    //   depedLogoPotistionX += 20
    // )

    depedLogoPotistionX += 10

    // _doc = bookManRegularFont(_doc, 11)
    // _doc.text('ay kasiya-siyang nakatupad sa mga kailangan sa Kurikulum ng Junior High School na itinakda para sa', center, depedLogoPotistionX += 8, { align: 'center' })
    // _doc = bookManItalicFont(_doc, 9)
    // _doc.text('has satisfactorily completed the requirement of the Junior High School Curriculum prescribed for', center, depedLogoPotistionX += 5, { align: 'center' })

    // _doc = bookManRegularFont(_doc, 11)
    // _doc.text('Mataas na Paaralan ng Kagawaran ng Edukasyon, kaya pinagkalooban siya nitong', center, depedLogoPotistionX += 8, { align: 'center' })
    // _doc = bookManItalicFont(_doc, 9)
    // _doc.text('Secondary School of the Department of Education and is therefore awarded this', center, depedLogoPotistionX += 5, { align: 'center' })

    // _doc = bookManBoldFont(_doc, 18)
    // _doc.text('KATUNAYAN', center, depedLogoPotistionX += 11, { align: 'center' })
    // _doc = bookManBoldItalicFont(_doc, 11)
    // _doc.text('CERTIFICATE', center, depedLogoPotistionX += 5, { align: 'center' })

    // var date = setting.issue_date ? setting.issue_date : moment()
    // var d = {
    //   day: moment(date),
    //   month: moment(date).format('MMMM'),
    //   year: moment(date).format('YYYY')
    // }

    // _doc = bookManRegularFont(_doc, 11)
    // _doc.text('Nilagdaan sa ' + isEmpty(setting.address) + ', Pilipinas nitong ika-' + moment(d.day).format('D') + ' ng ' + monthTagalog(d.month) + ', ' + d.year, center, depedLogoPotistionX += 8, { align: 'center' })
    // _doc = bookManItalicFont(_doc, 9)
    // _doc.text('Sign in ' + isEmpty(setting.address) + ', Philippines on the ' + moment(d.day).format('Do') + ' day of ' + d.month + ', ' + d.year, center, depedLogoPotistionX += 5, { align: 'center' })

    // _doc = bookManBoldFont(_doc, 11)
    // _doc.text(isEmpty(setting.principal), 90, depedLogoPotistionX += 15, { align: 'center' })
    // // _doc.text('|', 90, depedLogoPotistionX + 30, { align: 'center' })
    // _doc = bookManBoldFont(_doc, 11)
    // _doc.text(isEmpty(setting.school_division_superintendent), 212, depedLogoPotistionX, { align: 'center' })
    // // _doc.text('|', 212, depedLogoPotistionX + 30, { align: 'center' })

    // _doc = bookManRegularFont(_doc, 11)
    // _doc.text('Punong Guro', 90, depedLogoPotistionX += 5, { align: 'center' })
    // _doc = bookManRegularFont(_doc, 11)
    // _doc.text('Pansangay ng Tagapamanihala ng mga Paaralan', 212, depedLogoPotistionX, { align: 'center' })

    // _doc = bookManItalicFont(_doc, 9)
    // _doc.text('Principal', 90, depedLogoPotistionX += 5, { align: 'center' })
    // _doc = bookManItalicFont(_doc, 9)
    // _doc.text('Schools Division Superintendent', 212, depedLogoPotistionX, { align: 'center' })
    return _doc
    // const pageWidth = doc.internal.pageSize.getWidth()
    // doc.setFontSize(25)
    // doc.setFont('helvetica', 'bold')
    // let title = 'Sales Report'
    // let textWidth = doc.getTextWidth(title)
    // doc.text(title, (pageWidth - textWidth) / 2, 25)
  }

  return {
    multipleCertificate
  }
}
