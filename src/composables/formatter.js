
import config from 'src/services/config'
import _ from 'lodash'
import moment from 'moment'
export function useFormatter(MODULE) {

  var url = config.domain + '/drive/' + MODULE + '/'

  // Create or Update
  const patientName = (params) => {
    params.full_name = params.first_name + ' ' + params.last_name
    return params
  }

  const guardianName = (params) => {
    params.full_name = params.first_name + ' ' + params.last_name
    return params
  }

  const patientPicture = (params) => {
    params.format_url = {
      url: '',
      id: 0,
      file_id: 0,
      data: {}
    }
    if (!_.isEmpty(params.media)) {
      var m = params.media[0]
      params.format_url = {
        url: url + m.id + '/' + m.file_name,
        id: params.id,
        file_id: m.id,
        data: m
      }
    }
    return params
  }

  const patientBirthdate = (params) => {
    params.format_date_of_birth = 'N/A'
    if (params.date_of_birth) {
      params.format_date_of_birth = moment(params.date_of_birth).format('LL')
    }
    return params
  }

  return {
    patientName,
    patientBirthdate,
    patientPicture,
    guardianName
  }
}
