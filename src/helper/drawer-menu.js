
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
        name: 'Announcement',
        props: {
          icon: 'people',
          link: '/announcement'
        },
        item: []
      })
    }

    if (Helper.has_permission([
      // { name: 'menu shipping schedule' },
      // { name: 'menu shipping reservation ticket' },
      // { name: 'menu shipping destination' },
      // { name: 'menu shipping vessel' },
      // { name: 'menu shipping port' },
      // { name: 'menu shipping vehicle' },
      // { name: 'menu shipping accomodation' }
    ])) {
      d.push({
        name: 'Shipping',
        props: {
          icon: 'event_note',
          link: '/shipping'
        },
        item: [{
          name: 'Schedule',
          icon: 'description',
          link: '/shipping-schedule',
          can: Helper.has_permission([{ name: 'menu shipping schedule' }])
        },
        {
          name: 'Reservation',
          icon: 'description',
          link: '/shipping-reservation',
          can: Helper.has_permission([{ name: 'menu shipping reservation ticket' }])
        },
        {
          name: 'Destination',
          icon: 'description',
          link: '/shipping-destination',
          can: Helper.has_permission([{ name: 'menu shipping destination' }])
        },
        {
          name: 'Vessel',
          icon: 'assignment_turned_in',
          link: '/shipping-vessel',
          can: Helper.has_permission([{ name: 'menu shipping vessel' }])
        },
        {
          name: 'Voyage',
          icon: 'assignment_turned_in',
          link: '/shipping-voyage',
          can: Helper.has_permission([{ name: 'menu shipping voyage' }])
        },
        {
          name: 'Port',
          icon: 'assignment_turned_in',
          link: '/shipping-port',
          can: Helper.has_permission([{ name: 'menu shipping port' }])
        },
        {
          name: 'Accomodation',
          icon: 'assignment_turned_in',
          link: '/shipping-accomodation',
          can: Helper.has_permission([{ name: 'menu shipping accomodation' }])
        },
        {
          name: 'Vehicle',
          icon: 'assignment_turned_in',
          link: '/shipping-vehicle',
          can: Helper.has_permission([{ name: 'menu shipping vehicle' }])
        }]
      })
    }

    if (Helper.has_permission([
      // { name: 'menu settings' },
      // { name: 'menu user' },
      // { name: 'menu account type' },
      // { name: 'menu department' },
      // { name: 'menu shift code' }
    ])) {
      d.push({
        name: 'Maintenance Panel',
        props: {
          icon: 'settings',
          link: '/settings'
        },
        item: [
          {
            name: 'User',
            icon: 'person',
            link: '/user',
            can: Helper.has_permission([{ name: 'menu user' }])
          },
          {
            name: 'Themes',
            icon: 'laptop',
            link: '/preference',
            can: Helper.has_permission([{ name: 'menu settings' }])
          }
        ]
      })
    }

    return d
  }
}
