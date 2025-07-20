<template>
  <div>
    <student-list-table
      :title="'Student'"
      :data="data"
      @paginate="paginate"
      @action="actionTable"
      :loading="loading"
      :pagination="pagination"
      :moreFunction="moreFunction"
      :advanceFunction="advanceFunction"
    />
    <create-student ref="createStudentRef" @refresh="refresh"/>
    <input v-show="false"
    accept="application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    hint="Accept only [.xlsx]"
    @change="importStudent"
    class="file-picker"
    type="file"
    ref="myFiles"/>
    <div v-show="false">
      <Certificate ref="certificateRef" />
      <GoodMoral ref="goodMoralRef" />
      <Form137 ref="form137Ref" />
      <handling-error ref="handlingErrorRef" :title="'Import Student'"/>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useFunction } from 'src/composables/useFunction'
// import { useFormatter } from 'src/composables/formatter'
// const { formatName } = useFormatter()

import Certificate from 'src/pages/school/student/print/certificate-setting'
import GoodMoral from 'src/pages/school/student/print/good-moral-setting'
import Form137 from 'src/pages/school/student/print/form-137-setting'
const advanceFunction = ref([
  {
    label: 'Good Moral',
    icon: 'print',
    color: 'primary',
    action: 'student_good_moral'
  },
  {
    label: 'Form 137',
    icon: 'print',
    color: 'primary',
    action: 'student_form_137'
  }
])
const moreFunction = ref([
  {
    label: 'Import Student (.xlsx)',
    icon: 'file_download',
    color: 'primary',
    action: 'import_student'
  },
  {
    label: 'Export Student (.xlsx)',
    icon: 'file_upload',
    color: 'primary',
    action: 'export_student'
  },
  {
    label: 'Download Student Format (.xlsx)',
    icon: 'file_download',
    color: 'primary',
    action: 'download_student_format'
  }
])

const {
  loading,
  data,
  pagination,
  _default,
  clear,
  mode,
  filter,
  moment
} = useFunction({
  url: 'students'
})

// pagination.value.rowsPerPage = [15, 30, 50, 100, 500]

data.value.columns = [
  { name: 'student_id', label: 'Student ID', field: 'student_id', align: 'left' },
  { name: 'lrn_number', label: 'LRN', field: 'lrn_number', align: 'left' },
  { name: 'format_name', label: 'Name', field: 'format_name', align: 'left' },
  { name: 'gender', label: 'Gender', field: 'gender', align: 'center' },
  { name: 'format_birth_date', label: 'Birth Date', field: 'format_birth_date', align: 'center' },
  { name: 'contact', label: 'Contact', field: 'contact', align: 'center' },
  { name: 'address', label: 'Address', field: 'address', align: 'center' },
  { name: 'guardian_name', label: 'Guardian', field: 'guardian_name', align: 'center' },
  { name: 'guardian_mobile_number', label: 'Guardian Mobile Number', field: 'guardian_mobile_number', align: 'center' },
  { name: 'action', label: 'Action', field: 'action', align: 'center' }
]

const filterDate = ref({ from: moment().format('YYYY-MM-DD'), to: moment().add(1, 'day').format('YYYY-MM-DD') })
const filterClinic = ref('')
const refresh = () => {
  paginate({
    pagination: pagination.value,
    filter: filter.value
  })
}

import { useApi } from 'src/composables/useAPI'

const {
  fetch,
  process,
  _,
  $q
} = useApi()

const paginate = async ({
  pagination: _pagination,
  filter: _filter
}) => {
  loading.value = true
  var page = _pagination
  return fetch({
      page: page.page,
      per_row: page.rowsPerPage,
      filter: _filter,
      filter_date: JSON.stringify(filterDate.value),
      clinic_id: filterClinic.value
    }, 'students')
      .then((res) => {
        const { data: _data, current_page, per_page, total } = res.data
        pagination.value = {
          page: current_page,
          rowsPerPage: per_page,
          rowsNumber: total,
          descending: false,
          sortBy: null
        }
        data.value.rows = _data.map((v) => {
          // v.full_name = formatName(v.patient, ['last_name', 'first_name', 'middle_name'])
          const profile = v.user_profile.profile
          const {
            first_name,
            last_name,
            gender,
            birth_date,
            contact_number,
            present_address
          } = profile
          v = { ...profile, ...v }
          v.format_url = imageFormatter(profile, 'student')
          v.format_name = first_name + ' ' + last_name
          v.gender = gender
          v.format_birth_date = moment(birth_date).format('LL')
          v.contact = contact_number
          v.address = present_address
          v.format_date = moment(v.date).format('LL')
          v.button_mode = 2
          var button = []
          button.push({
            label: 'View',
            icon: 'visibility',
            color: 'primary',
            action: 'edit'
          })
          button.push({
            label: 'Diploma',
            icon: 'print',
            color: 'primary',
            action: 'print_diploma'
          })
          button.push({
            label: 'Good Moral',
            icon: 'print',
            color: 'primary',
            action: 'print_good_moral'
          })
          button.push({
            label: 'Form 137',
            icon: 'print',
            color: 'primary',
            action: 'print_form_137'
          })
          v.button = button
          return v
        })
        // console.log('pagination', pagination.value, _data)
        filter.value = _filter
        loading.value = false
        return _data
      })
}

const createStudentRef = ref(null)
const certificateRef = ref(null)
const goodMoralRef = ref(null)
const form137Ref = ref(null)
const handlingErrorRef = ref(null)
const actionTable = ({ action, data }) => {
  console.log('action 141', action, data)
  clear()
  mode.value = action
  if (action === 'create') {
    createStudentRef.value.open()
  } else if (action === 'edit') {
    createStudentRef.value.view(data)
  } else if (action === 'import_student') {
    excelPicker()
  } else if (action === 'export_student') {
    exportStudent()
  } else if (action === 'download_student_format') {
    downloadStudentFormat()
  } else if (action === 'print_diploma') {
    // certificateRef.value.view(data)
    certificateRef.value.multiple([data])
  } else if (action === 'print_good_moral') {
    goodMoralRef.value.multiple([data])
  } else if (action === 'print_form_137') {
    form137Ref.value.multiple([data])
  } else if (action === 'student_certificate') {
    certificateRef.value.multiple(data)
  } else if (action === 'student_good_moral') {
    goodMoralRef.value.multiple(data)
  } else if (action === 'student_form_137') {
    form137Ref.value.multiple(data)
  }
}


import { useHelper } from 'src/composables/useAPI'

const {
  importExcel,
  exportExcel,
  imageFormatter
} = useHelper()

const myFiles = ref(null)
const excelPicker = () => {
  myFiles.value.value = ''
  myFiles.value.click()
}

const importStudent = async (event) => {
    $q.loading.show({
      message: 'Data Validation, Please wait...'
    })
    var file = event.target.files[0]
    var s = await importExcel(file, [
      'student_id',
      'rfid_no',
      'lrn_number',
      'first_name',
      'middle_name',
      'last_name',
      'gender',
      'birth_date',
      'contact',
      'address',
      'guardian_name',
      'guardian_mobile_number'
    ])
    // console.log('s', s, s.length)
    if (s.length >= 500) return $q.notify({ type: 'negative', message: 'limit is 500 rows to import.' })
    process({
      rows: s
    }, 'students/import-students')
      .then((res) => {
        console.log('process', res.data)
        $q.notify({
          progress: true,
          position: 'bottom-left',
          type: 'positive',
          message: res.data.message,
          timeout: 10500,
          actions: [
            {
              label: 'show details', color: 'primary', handler: () => {
                handlingErrorRef.value.show(res.data)
              }
            }
          ]
        })
        refresh()
        $q.loading.hide()
      })
      .catch((err) => {
        console.log(err.response.data)
        handlingErrorRef.value.showError(err.response.data)
        $q.loading.hide()
      })
    
}

const exportStudent = () => {
  console.log('data.value', data.value.rows)
  const temp = []
  _.each(data.value.rows, (v) => {
    temp.push({
      'STUDENT ID': v.student_id,
      'RFID NO.': v.rfid_no,
      'LRN NUMBER': v.lrn_number,
      'FIRST NAME': v.first_name,
      'MIDDLE NAME': v.middle_name,
      'LAST NAME': v.last_name,
      GENDER: v.gender,
      'BIRTH DATE FORMAT (MM-DD-YYYY)': v.birth_date,
      CONTACT: v.contact,
      'ADDRESS': v.address,
      'GUARDIAN NAME': v.guardian_name,
      'GUARDIAN MOBILE NUMBER': v.guardian_mobile_number
    })
  })
  exportExcel(temp, 'STUDENT')
}

const downloadStudentFormat = () => {
  exportExcel([{
    'STUDENT ID': '',
    'RFID NO.': '',
    'LRN NUMBER': '',
    'FIRST NAME': '',
    'MIDDLE NAME': '',
    'LAST NAME': '',
    GENDER: '',
    'BIRTH DATE FORMAT (MM-DD-YYYY)': '',
    CONTACT: '',
    'ADDRESS': '',
    'GUARDIAN NAME': '',
    'GUARDIAN MOBILE NUMBER': ''
  }], 'STUDENT-FORMAT')
}

defineOptions({
  inheritAttrs: false
})

onMounted(() => {
  _default({
    form: {
      id: null,
      name: ''
    },
    url: 'students'
  })
})


</script>

<style lang="css">
.error-border.q-field--outlined .q-field__control:before {
  border: 3px red solid;
}
</style>
