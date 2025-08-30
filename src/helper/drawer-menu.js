
import Helper from 'src/helper/index'
export default {
  drawer_menu () {
    var d = [{
      name: 'Home',
      props: {
        icon: 'dashboard',
        link: '/dashboard'
      },
      item: []
    }]

    if (Helper.has_permission([
      // { name: 'menu announcement' }
    ])) {
      d.push({
        name: 'SMS Blast',
        props: {
          icon: 'email',
          link: '/sms-blast'
        },
        item: [{
          name: 'List',
          icon: 'email',
          link: '/sms-blast',
          can: Helper.has_permission([{ name: 'menu student' }])
        },
        {
          name: 'Manage Contact',
          icon: 'email',
          link: '/manage-sms-blast',
          can: Helper.has_permission([{ name: 'menu student' }])
        }]
      })
    }

    if (Helper.has_permission([
      { name: 'menu student' },
      { name: 'menu student attendance' },
      { name: 'menu manage student attendance' }
    ])) {
      d.push({
        name: 'Student',
        props: {
          icon: 'people',
          link: '/student'
        },
        item: [
          {
            name: 'List',
            icon: 'people',
            link: '/student',
            can: Helper.has_permission([{ name: 'menu student' }])
          },
          {
            name: 'Attendance',
            icon: 'people',
            link: '/manage-attendance',
            can: Helper.has_permission([{ name: 'menu student attendance' }])
          }
          // {
          //   name: 'Manage Attendance',
          //   icon: 'people',
          //   link: '/manage-student-attendance',
          //   can: Helper.has_permission([{ name: 'menu manage student attendance' }])
          // }
        ]
      })
    }

    if (Helper.has_permission([
      { name: 'menu teacher' }
    ])) {
      d.push({
        name: 'Teacher',
        props: {
          icon: 'people',
          link: '/teacher'
        },
        item: []
      })
    }

    if (Helper.has_permission([
      { name: 'menu sms monitoring' }
    ])) {
      d.push({
        name: 'SMS Monitoring',
        props: {
          icon: 'sms',
          link: '/sms-monitoring'
        },
        item: []
      })
    }

    if (Helper.has_permission([
      { name: 'menu enrollment' }
    ])) {
      d.push({
        name: 'Enrollment',
        props: {
          icon: 'calendar_month',
          link: '/enrollment'
        },
        item: []
      })
    }

    // start warehouse management system

    if (Helper.has_permission([
      { name: 'menu supplier' },
      { name: 'menu purchase order' }
    ])) {
      d.push({
        name: 'Purchase Order',
        props: {
          icon: 'people',
          link: '/supplier'
        },
        item: [
          {
            name: 'List',
            icon: 'list_alt',
            link: '/purchase-order',
            can: Helper.has_permission([{ name: 'menu purchase order' }])
          },
          {
            name: 'Received',
            icon: 'list_alt',
            link: '/purchase-order-received',
            can: Helper.has_permission([{ name: 'menu purchase order' }])
          },
          {
            name: 'Supplier',
            icon: 'people',
            link: '/supplier',
            can: Helper.has_permission([{ name: 'menu supplier' }])
          }
        ]
      })
    }

    if (Helper.has_permission([
      { name: 'menu receiving' },
      { name: 'menu inventory' },
      { name: 'menu warehouse' }
    ])) {
      d.push({
        name: 'Inventory',
        props: {
          icon: 'list_alt',
          link: '/inventory'
        },
        item: [
          {
            name: 'Stocks',
            icon: 'list_alt',
            link: '/product-show-room',
            can: Helper.has_permission([{ name: 'menu inventory' }])
          },
          {
            name: 'Inbound',
            icon: 'archive',
            link: '/inbound',
            can: Helper.has_permission([{ name: 'menu receiving' }])
          },
          {
            name: 'Outbound',
            icon: 'unarchive',
            link: '/outbound',
            can: Helper.has_permission([{ name: 'menu dispatch' }])
          }
        ]
      })
    }

    if (Helper.has_permission([
      { name: 'menu show room' }
    ])) {
      d.push({
        name: 'Show Room',
        props: {
          icon: 'bed',
          link: '/show-room'
        },
        item: []
      })
    }

    if (Helper.has_permission([
      { name: 'menu customer' },
      { name: 'menu sales order' }
    ])) {
      d.push({
        name: 'Sales Order',
        props: {
          icon: 'people',
          link: '/sales-order'
        },
        item: [
          {
            name: 'List',
            icon: 'list_alt',
            link: '/sales-order',
            can: Helper.has_permission([{ name: 'menu sales order' }])
          },
          {
            name: 'Customer',
            icon: 'people',
            link: '/customer',
            can: Helper.has_permission([{ name: 'menu customer' }])
          }
        ]
      })
    }

    if (Helper.has_permission([
      { name: 'menu branch' },
      { name: 'menu branch type' }
    ])) {
      d.push({
        name: 'Branch',
        props: {
          icon: 'people',
          link: '/branch'
        },
        item: [
          {
            name: 'List',
            icon: 'list_alt',
            link: '/branch',
            can: Helper.has_permission([{ name: 'menu branch' }])
          },
          {
            name: 'Type',
            icon: 'people',
            link: '/branch-type',
            can: Helper.has_permission([{ name: 'menu branch type' }])
          }
        ]
      })
    }

    // end warehouse management system

    // if (Helper.has_permission([
    //   { name: 'menu appointment' }
    // ])) {
    //   d.push({
    //     name: 'Appointment',
    //     props: {
    //       icon: 'calendar_month',
    //       link: '/appointment'
    //     },
    //     item: []
    //   })
    // }
    
    // if (Helper.has_permission([
    //   { name: 'menu patient' }
    // ])) {
    //   d.push({
    //     name: 'Patient',
    //     props: {
    //       icon: 'people',
    //       link: '/patient'
    //     },
    //     item: []
    //   })
    // }

    // if (Helper.has_permission([
    //   { name: 'menu fee' }
    // ])) {
    //   d.push({
    //     name: 'Fee',
    //     props: {
    //       icon: 'receipt_long',
    //       link: '/fee'
    //     },
    //     item: []
    //   })
    // }

    // if (Helper.has_permission([
    //   { name: 'menu user' }
    // ])) {
    //   d.push({
    //     name: 'User',
    //     props: {
    //       icon: 'people',
    //       link: '/user'
    //     },
    //     item: []
    //   })
    // }

    if (Helper.has_permission([
      { name: 'menu setting' },
      { name: 'menu grade' },
      { name: 'menu school year' },
      { name: 'menu user' },
      { name: 'menu license key' },
      { name: 'menu warehouse' }
    ])) {
      d.push({
        name: 'Maintenance Panel',
        props: {
          icon: 'settings',
          link: '/settings'
        },
        item: [
          {
            name: 'Section',
            icon: 'people',
            link: '/section',
            can: Helper.has_permission([{ name: 'menu section' }])
          },
          {
            name: 'Grade',
            icon: 'people',
            link: '/grade',
            can: Helper.has_permission([{ name: 'menu grade' }])
          },
          {
            name: 'School Year',
            icon: 'people',
            link: '/school-year',
            can: Helper.has_permission([{ name: 'menu school year' }])
          },
          {
            name: 'License Key',
            icon: 'key',
            link: '/license-key',
            can: Helper.has_permission([{ name: 'menu license key' }])
          },
          {
            name: 'User',
            icon: 'person',
            link: '/user',
            can: Helper.has_permission([{ name: 'menu user' }])
          },
          {
            name: 'Warehouse',
            icon: 'storefront',
            link: '/warehouse',
            can: Helper.has_permission([{ name: 'menu warehouse' }])
          },
          {
            name: 'Product',
            icon: 'category',
            link: '/product',
            can: Helper.has_permission([{ name: 'menu product' }])
          },
          {
            name: 'Integration',
            icon: 'person',
            link: '/integration',
            can: Helper.has_permission([{ name: 'menu integration' }])
          }
          // {
          //   name: 'Service',
          //   icon: 'person',
          //   link: '/service',
          //   can: Helper.has_permission([{ name: 'menu service' }])
          // },
          // {
          //   name: 'Insurance',
          //   icon: 'person',
          //   link: '/insurance',
          //   can: Helper.has_permission([{ name: 'menu service' }])
          // },
          // {
          //   name: 'Payment Type',
          //   icon: 'person',
          //   link: '/payment-type',
          //   can: Helper.has_permission([{ name: 'menu service' }])
          // }
          // {
          //   name: 'Themes',
          //   icon: 'laptop',
          //   link: '/preference',
          //   can: Helper.has_permission([{ name: 'menu setting' }])
          // }
        ]
      })
    }

    return d
  }
}
