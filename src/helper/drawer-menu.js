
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
      { name: 'menu settings' },
      { name: 'menu user' }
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
