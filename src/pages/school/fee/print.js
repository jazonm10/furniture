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
    let title = 'Sales Report'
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
        { content: 'Clinic' },
        { content: 'Service' },
        { content: 'Payment' },
        { content: 'Status' },
        { content: 'Total Amount' },
        { content: 'Date' }
      ]
    ]

    const formatPayment = (params) => {
      if (_.isEmpty(params.payment_item)) return '';
      return params.payment_item.map(m => m.payment_type_name).join(', ').replace(/, ([^,]*)$/, ' and $1');
    }

    const formatStatus = (params) => {
      if (_.isEmpty(params.status)) return '';
      return params.status.name
    }

    const formatCurrency = (num) => {
      const float = parseFloat(num || 0);
      if (isNaN(float)) return '0.00';

      // Round to 2 decimal places and split integer/decimal
      const [intPart, decPart] = float.toFixed(2).split('.');

      // Add commas to integer part
      const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

      return `${withCommas}.${decPart}`;
    }

    // function normalizeAndSumAmounts(items) {
    //   const total = _.sumBy(items, item => {
    //     const raw = item.amount;

    //     // Convert to float safely
    //     const num = parseFloat(raw || '0'); // handles empty string as 0
    //     return isNaN(num) ? 0 : num;
    //   });

    //   // Format as string with 2 decimal places
    //   return total.toFixed(2);
    // }
    
    const total = (payment) => {
      const allItems = _.flatMap(payment, 'payment_item');

      console.log(allItems);

      const globalGrouped = _.groupBy(allItems, 'payment_type_name');

      console.log(globalGrouped);

      const globalTotals = _.mapValues(globalGrouped, items =>
        _.sumBy(items, item => parseFloat(item.amount || '0'))
      );
      console.log(globalTotals);
      return globalTotals
    }

    var payment = total(data)
    const grandTotal = formatCurrency(_.sum(_.values(payment)))

    // Your data
    const body = []

    _.each(data, (v) => {
      body.push([
        v.full_name,
        v.clinic_name,
        v.service_name,
        formatPayment(v),
        formatStatus(v),
        formatCurrency(v.total_amount),
        v.format_date
      ])
    })
    body.push([
      { content: '', colSpan: 3 },
      { content: 'TOTAL', colSpan: 2 },
      { content: grandTotal, colSpan: 1 }
    ])
    body.push([
      { content: '', colSpan: 7 }
    ])
    body.push([
      { content: 'BREAKDOWN', colSpan: 7 }
    ])
    body.push([
      { content: 'Payment Type', colSpan: 1 },
      { content: 'Amount', colSpan: 1 }
    ])
    _.each(payment, (v, index) => {
      body.push([
        { content: index, colSpan: 1 },
        formatCurrency(v)
      ])
    })
    body.push([
      { content: 'TOTAL', colSpan: 1 },
      { content: grandTotal, colSpan: 1 }
    ])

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
