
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
