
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
      { name: 'menu appointment' }
    ])) {
      d.push({
        name: 'Appointment',
        props: {
          icon: 'calendar_month',
          link: '/appointment'
        },
        item: []
      })
    }
    
    if (Helper.has_permission([
      { name: 'menu patient' }
    ])) {
      d.push({
        name: 'Patient',
        props: {
          icon: 'people',
          link: '/patient'
        },
        item: []
      })
    }

    if (Helper.has_permission([
      { name: 'menu fee' }
    ])) {
      d.push({
        name: 'Fee',
        props: {
          icon: 'receipt_long',
          link: '/fee'
        },
        item: []
      })
    }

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
      { name: 'menu user' },
      { name: 'menu license key' }
    ])) {
      d.push({
        name: 'Maintenance Panel',
        props: {
          icon: 'settings',
          link: '/settings'
        },
        item: [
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
            name: 'Service',
            icon: 'person',
            link: '/service',
            can: Helper.has_permission([{ name: 'menu service' }])
          },
          {
            name: 'Insurance',
            icon: 'person',
            link: '/insurance',
            can: Helper.has_permission([{ name: 'menu service' }])
          },
          {
            name: 'Payment Type',
            icon: 'person',
            link: '/payment-type',
            can: Helper.has_permission([{ name: 'menu service' }])
          }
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
