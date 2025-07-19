import parisienneFont from 'src/pages/school/student/print/font/parisienne.json'
import tahomaFont from 'src/pages/school/student/print/font/tahoma.json'
import oldEglishFont from 'src/pages/school/student/print/font/oldenglish.json'
import bookManBoldFontFile from 'src/pages/school/student/print/font/bookmanoldstyle-bold.json'
import bookManBoldItalicFontFile from 'src/pages/school/student/print/font/bookmanoldstyle-bold-italic.json'
import bookManRegularFontFile from 'src/pages/school/student/print/font/bookmanoldstyle-regular.json'
import bookManItalicFontFile from 'src/pages/school/student/print/font/bookmanoldstyle-italic.json'
// import oldEglishItalicFont from 'src/pages/student/report/font/oldenglish-italic.json'
export function useFont() {
  const parisienne = (doc, size) => {
    doc.addFileToVFS('parisienne.regular.ttf', parisienneFont[0].font)
    doc.addFont('parisienne.regular.ttf', 'parisienne', 'normal')
    doc.setFont('parisienne')
    doc.setFontSize(size)
    return doc
  }
  const tahoma = (doc, size) => {
    doc.addFileToVFS('tahoma.regular.ttf', tahomaFont[0].font)
    doc.addFont('tahoma.regular.ttf', 'tahoma', 'normal')
    doc.setFont('tahoma')
    doc.setFontSize(size)
    return doc
  }
  const old_english = (doc, size) => {
    doc.addFileToVFS('OLDENGL.ttf', oldEglishFont[0].font)
    doc.addFont('OLDENGL.ttf', 'OLDENGL', 'normal')
    doc.setFont('OLDENGL')
    doc.setFontSize(size)
    return doc
  }
  const bookManBoldFont = (doc, size) => {
    doc.addFileToVFS('bookosb.ttf', bookManBoldFontFile[0].font)
    doc.addFont('bookosb.ttf', 'BookMan Bold', 'normal')
    doc.setFont('BookMan Bold')
    doc.setFontSize(size)
    return doc
  }
  const bookManBoldItalicFont = (doc, size) => {
    doc.addFileToVFS('Bookman Old Style Bold Italic.ttf', bookManBoldItalicFontFile[0].font)
    doc.addFont('Bookman Old Style Bold Italic.ttf', 'BookMan Italic', 'normal')
    doc.setFont('BookMan Italic')
    doc.setFontSize(size)
    return doc
  }
  const bookManRegularFont = (doc, size) => {
    doc.addFileToVFS('Bookman Old Style Regular.ttf', bookManRegularFontFile[0].font)
    doc.addFont('Bookman Old Style Regular.ttf', 'BookMan Regular', 'normal')
    doc.setFont('BookMan Regular')
    doc.setFontSize(size)
    return doc
  }
  const bookManItalicFont = (doc, size) => {
    doc.addFileToVFS('Bookman Old Style Italic.ttf', bookManItalicFontFile[0].font)
    doc.addFont('Bookman Old Style Italic.ttf', 'BookMan Italic', 'normal')
    doc.setFont('BookMan Italic')
    doc.setFontSize(size)
    return doc
  }
  
  return {
    parisienne,
    tahoma,
    old_english,
    bookManBoldFont,
    bookManBoldItalicFont,
    bookManRegularFont,
    bookManItalicFont
  }
}
