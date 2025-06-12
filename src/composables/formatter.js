
import config from 'src/services/config'
import _ from 'lodash'
import moment from 'moment'
import { ref } from 'vue'
export function useFormatter(MODULE) {

  var url = config.domain + '/drive/' + MODULE + '/'
  var mainUrl = config.main_url

  // Create or Update
  const patientName = (params) => {
    params.full_name = params.first_name + ' ' + params.last_name
    return params
  }

  const formatName = (data, index) => {

    const [lastKey, firstKey, middleKey] = index

    const lastName = data[lastKey]?.trim?.()
    const firstName = data[firstKey]?.trim?.()
    const middleName = data[middleKey]?.trim?.()

    const nameParts = []

    if (lastName) nameParts.push(lastName)

    if (firstName || middleName) {
      const firstMiddle = [firstName, middleName].filter(Boolean).join(' ')
      nameParts.push(firstMiddle)
    }

    return nameParts.join(', ')
  }

  const guardianName = (params) => {
    params.full_name = params.first_name + ' ' + params.last_name
    return params
  }
  
  const avatar = ref(mainUrl + '/gender/')
  const patientGender = (params) => {
    params.avatar = params.gender === 'Male' ? avatar.value + 'Male.png' : avatar.value + 'Female.png'
    return params
  }

  const patientPicture = (params) => {
    params.format_url = {
      url: params.gender === 'Male' ? avatar.value + 'Male.png' : avatar.value + 'Female.png',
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


  const patientAge = (params) => {
    let birthDate = moment(params.date_of_birth, "YYYY-MM-DD")
    let now = moment()

    let years = now.diff(birthDate, 'years')
    birthDate.add(years, 'years') // Move forward to match exact years

    let months = now.diff(birthDate, 'months')
    birthDate.add(months, 'months') // Move forward to match exact months

    let days = now.diff(birthDate, 'days')

    // Build output conditionally
    let ageString = []
    if (years > 0) ageString.push(`${years} year${years > 1 ? 's' : ''}`)
    if (months > 0) ageString.push(`${months} month${months > 1 ? 's' : ''}`)
    if (days > 0 || ageString.length === 0) ageString.push(`${days} day${days > 1 ? 's' : ''}`)

    params.format_age = ageString.join(', ')
    return params
  }

  function getFormattedAge(birthDate) {
    const now = new Date();
    const birth = new Date(birthDate);
    const diffMs = now - birth;
    const ageInYears = diffMs / (1000 * 60 * 60 * 24 * 365.25);
    return ageInYears < 1 ? ageInYears.toFixed(1) : Math.floor(ageInYears);
  }

  return {
    patientName,
    patientAge,
    patientBirthdate,
    patientPicture,
    patientGender,
    guardianName,
    getFormattedAge,
    formatName
  }
}

export function useFormat() {

  // Create or Update
  const fullName = (params) => {
    return params.first_name + ' ' + params.last_name
  }

  return {
    fullName,
    _
  }
}
