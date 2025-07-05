import JsPDF from 'jspdf'
// import autoTable from 'jspdf-autotable'
import _ from 'lodash'
// import moment from 'moment'
// import HEADER001 from 'src/pages/dashboard/over-all-logo.json'
// import HEADER002 from 'src/pages/dashboard/cebu-port-logo.json'

import DEPEDLOGO from 'src/pages/school/student/print/media/deped.json'
import DIVISIONLOGO from 'src/pages/school/student/print/media/division.json'
import BORDERIMG from 'src/pages/school/student/print/border/1.json'

import { useFont } from 'src/pages/school/student/print/font/index'

import { useHelper } from 'src/composables/useAPI'
export function useCertificate() {
  const { monthTagalog, moment } = useHelper()

  const multipleCertificate = (params) => {
    let doc = new JsPDF({
      orientation: 'portrait'
    })
    const { setting, student } = params
    _.each(student, (value, index) => {
      doc = certificate({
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

  const certificate = (params, _doc) => {
    console.log(params)
    const { setting, student } = params

    var b = setting.background_color
    var f = setting.fore_color
    _doc.setTextColor(f[0], f[1], f[2])
    _doc.setFillColor(b[0], b[1], b[2])
    _doc.rect(0, 0, 300, 210, 'F')
    if (setting.is_frame) {
      var BORDER = setting.frame ? setting.frame : BORDERIMG[0].border
      if (BORDER) {
        _doc.addImage(BORDER, 'PNG', 0, 0, 297, 210)
      }
    }
    
    var header = 30
    var DLOGO = DEPEDLOGO[0].link
    if (DLOGO) {
      _doc.addImage(DLOGO, 'JPEG', 10 + header, 5 + header, 40, 40, { align: 'center' })
      // _doc.addImage(DIVISIONLOGO, 'JPEG', 240, 9, 50, 50)
    }
    var DIVLOGO = DIVISIONLOGO[0].link
    if (DIVLOGO) {
      _doc.addImage(DIVLOGO, 'JPEG', 245 - header, 5 + header, 40, 40, { align: 'center' })
    }

    var pageWidth = _doc.internal.pageSize.width || _doc.internal.pageSize.getWidth()
    var center = pageWidth / 2
    _doc = FONT.old_english(_doc, 14)
    _doc.text('Republic of the Philippines', center, depedLogoPotistionX, { align: 'center' })

    _doc = FONT.old_english(_doc, 18)
    _doc.text('Department of Education', center, depedLogoPotistionX += 7, { align: 'center' })

    _doc = FONT.bookManBoldFont(_doc, 11)
    _doc.text('REGION VII', center, depedLogoPotistionX += 6, { align: 'center' })

    _doc = FONT.bookManBoldFont(_doc, 11)
    _doc.text('DIVISION OF ' + isEmpty(settings.school_division), center, depedLogoPotistionX += 6, { align: 'center' })

    _doc = FONT.bookManBoldFont(_doc, 14)
    _doc.text('TOLEDO NATIONAL HIGH SCHOOL', center, depedLogoPotistionX += 10, { align: 'center' })

    var isEmpty = (p) => {
      if (p) {
        return p
      }
      return ''
    }

    const {
      old_english,
      bookManBoldFont,
      bookManBoldItalicFont,
      bookManRegularFont,
      bookManItalicFont
    } = useFont()

    var depedLogoPotistionX = 30
    var pageWidth = _doc.internal.pageSize.width || _doc.internal.pageSize.getWidth()
    var center = pageWidth / 2
    _doc = old_english(_doc, 14)
    _doc.text('Repulika ng Pilipinas', center, depedLogoPotistionX, { align: 'center' })
    _doc = old_english(_doc, 10)
    _doc.text('Republic of the Philippines', center, depedLogoPotistionX += 5, { align: 'center' })

    _doc = old_english(_doc, 16)
    _doc.text('Kagawaran ng Edukasyon', center, depedLogoPotistionX += 7, { align: 'center' })
    _doc = old_english(_doc, 10)
    _doc.text('Department of Education', center, depedLogoPotistionX += 5, { align: 'center' })

    _doc = bookManBoldFont(_doc, 11)
    _doc.text('REHIYON VII', center, depedLogoPotistionX += 7, { align: 'center' })
    _doc = bookManBoldItalicFont(_doc, 8)
    _doc.text('REGION VII', center, depedLogoPotistionX += 4, { align: 'center' })

    _doc = bookManBoldFont(_doc, 11)
    _doc.text('SANGAY NG ' + isEmpty(setting.school_division), center, depedLogoPotistionX += 7, { align: 'center' })
    _doc = bookManBoldItalicFont(_doc, 8)
    _doc.text('DIVISION OF ' + isEmpty(setting.school_division), center, depedLogoPotistionX += 4, { align: 'center' })

    _doc = bookManBoldFont(_doc, 14)
    _doc.text('TOLEDO NATIONAL HIGH SCHOOL', center, depedLogoPotistionX += 10, { align: 'center' })

    _doc = bookManRegularFont(_doc, 11)
    _doc.text('Pinatutunayan nito na si', center, depedLogoPotistionX += 10, { align: 'center' })
    _doc = bookManItalicFont(_doc, 9)
    _doc.text('This certifies that', center, depedLogoPotistionX += 4, { align: 'center' })

    _doc = bookManBoldFont(_doc, 18)
    _doc.text(student.format_name, center, depedLogoPotistionX += 10, { align: 'center' })
    _doc = bookManRegularFont(_doc, 10)
    _doc.text('Learner Referrence Number (LRN): ' + isEmpty(student.lrn_number), center, depedLogoPotistionX += 5, { align: 'center' })

    _doc = bookManRegularFont(_doc, 11)
    _doc.text('ay kasiya-siyang nakatupad sa mga kailangan sa Kurikulum ng Junior High School na itinakda para sa', center, depedLogoPotistionX += 8, { align: 'center' })
    _doc = bookManItalicFont(_doc, 9)
    _doc.text('has satisfactorily completed the requirement of the Junior High School Curriculum prescribed for', center, depedLogoPotistionX += 5, { align: 'center' })

    _doc = bookManRegularFont(_doc, 11)
    _doc.text('Mataas na Paaralan ng Kagawaran ng Edukasyon, kaya pinagkalooban siya nitong', center, depedLogoPotistionX += 8, { align: 'center' })
    _doc = bookManItalicFont(_doc, 9)
    _doc.text('Secondary School of the Department of Education and is therefore awarded this', center, depedLogoPotistionX += 5, { align: 'center' })

    _doc = bookManBoldFont(_doc, 18)
    _doc.text('KATUNAYAN', center, depedLogoPotistionX += 11, { align: 'center' })
    _doc = bookManBoldItalicFont(_doc, 11)
    _doc.text('CERTIFICATE', center, depedLogoPotistionX += 5, { align: 'center' })

    var date = setting.issue_date ? setting.issue_date : moment()
    var d = {
      day: moment(date),
      month: moment(date).format('MMMM'),
      year: moment(date).format('YYYY')
    }

    _doc = bookManRegularFont(_doc, 11)
    _doc.text('Nilagdaan sa ' + isEmpty(setting.address) + ', Pilipinas nitong ika-' + moment(d.day).format('D') + ' ng ' + monthTagalog(d.month) + ', ' + d.year, center, depedLogoPotistionX += 8, { align: 'center' })
    _doc = bookManItalicFont(_doc, 9)
    _doc.text('Sign in ' + isEmpty(setting.address) + ', Philippines on the ' + moment(d.day).format('Do') + ' day of ' + d.month + ', ' + d.year, center, depedLogoPotistionX += 5, { align: 'center' })

    _doc = bookManBoldFont(_doc, 11)
    _doc.text(isEmpty(setting.principal), 90, depedLogoPotistionX += 15, { align: 'center' })
    // _doc.text('|', 90, depedLogoPotistionX + 30, { align: 'center' })
    _doc = bookManBoldFont(_doc, 11)
    _doc.text(isEmpty(setting.school_division_superintendent), 212, depedLogoPotistionX, { align: 'center' })
    // _doc.text('|', 212, depedLogoPotistionX + 30, { align: 'center' })

    _doc = bookManRegularFont(_doc, 11)
    _doc.text('Punong Guro', 90, depedLogoPotistionX += 5, { align: 'center' })
    _doc = bookManRegularFont(_doc, 11)
    _doc.text('Pansangay ng Tagapamanihala ng mga Paaralan', 212, depedLogoPotistionX, { align: 'center' })

    _doc = bookManItalicFont(_doc, 9)
    _doc.text('Principal', 90, depedLogoPotistionX += 5, { align: 'center' })
    _doc = bookManItalicFont(_doc, 9)
    _doc.text('Schools Division Superintendent', 212, depedLogoPotistionX, { align: 'center' })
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
