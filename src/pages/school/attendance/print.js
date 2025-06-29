import JsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import _ from 'lodash'
import moment from 'moment'
// import HEADER001 from 'src/pages/dashboard/over-all-logo.json'
// import HEADER002 from 'src/pages/dashboard/cebu-port-logo.json'
export default {
  calculateTotalDuration (params, index) {
    const total = params.reduce((total, item) => {
      return total.add(moment.duration(item[index]))
    }, moment.duration())

    const days = total.days()
    const hours = String(total.hours()).padStart(2, '0')
    const minutes = String(total.minutes()).padStart(2, '0')
    const seconds = String(total.seconds()).padStart(2, '0')

    return days > 0 ? `${days}:${hours}:${minutes}:${seconds}` : `${hours}:${minutes}:${seconds}`
  },
  calculateDuration (params, index) {
    const total = params.reduce((total, item) => {
      return total.add(moment.duration(item[index]))
    }, moment.duration())

    const days = total.days()
    const hours = String(total.hours()).padStart(2, '0')
    const minutes = String(total.minutes()).padStart(2, '0')
    const seconds = String(total.seconds()).padStart(2, '0')

    return days > 0 ? `${days}:${hours}:${minutes}:${seconds}` : `${hours}:${minutes}:${seconds}`
  },
  generatePdf (data) {
    console.log('generatePdf', data)
    const doc = new JsPDF({
      orientation: 'landscape'
    })

    const pageWidth = doc.internal.pageSize.getWidth()

    // const center = pageWidth / 2

    // Add left logo
    // doc.addImage(HEADER001.LOGO, 'JPEG', center - 100, 10, 30, 30) // (image, type, x, y, width, height)

    // Add right logo
    // doc.addImage(HEADER002.LOGO, 'JPEG', center + 75, 10, 30, 30)

    // Add centered title
    doc.setFontSize(25)
    doc.setFont('helvetica', 'bold')
    let title = 'Attendance Report'
    let textWidth = doc.getTextWidth(title)
    doc.text(title, (pageWidth - textWidth) / 2, 25)
    // doc.setFontSize(22)
    // doc.setFont('helvetica', 'bold')
    // title = 'PORT OF CEBU'
    // textWidth = doc.getTextWidth(title)
    // doc.text(title, (pageWidth - textWidth) / 2, 25 + 10)

    // Grouped header rows
    const head = [
      [
        { content: 'Name' },
        { content: 'IN' },
        { content: 'OUT' },
        { content: 'Date' }
      ]
    ]

    // Your data
    const body = []

    _.each(data, (v) => {
      body.push([
        v.full_name,
        v.format_in_time,
        v.format_out_time,
        v.format_date
      ])
    })

    // body.push([
    //   { content: 'TOTAL', colSpan: 3 },
    //   this.calculateTotalDuration(data, 'waiting_duration'),
    //   { content: '', colSpan: 2 },
    //   this.calculateTotalDuration(data, 'serving_duration'),
    //   this.calculateTotalDuration(data, 'total_duration'),
    //   ''
    // ])

    autoTable(doc, {
      head: head,
      body: body,
      startY: 35,
      theme: 'grid',
      headStyles: {
        fillColor: [220, 220, 220],
        textColor: 20,
        lineWidth: 0.3, // 👈 Controls border thickness
        lineColor: [0, 0, 0] // 👈 Border color (black)
      },
      styles: {
        lineWidth: 0.25,
        lineColor: [0, 0, 0],
        halign: 'center',
        valign: 'middle',
        fontSize: 8
      }
    })

    // doc.save('table.pdf')
    window.open(doc.output('bloburl'))
  }
}
