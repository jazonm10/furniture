import { defineBoot } from '#q-app/wrappers'

export default defineBoot(async ({ app }) => {
  // Manually list the components you want to auto-import
  const component = {
    ServerTable: () => import('src/components/table/index.vue'),
    PatientTable: () => import('src/components/table/patient.vue'),
    StaticTable: () => import('src/components/table/static-table.vue'),
    FeeTable: () => import('src/components/table/fee.vue'),
    FileTable: () => import('src/components/table/file-table.vue'),
    FileManagement: () => import('src/components/file-management/index.vue'),
    PatientCreate: () => import('src/components/patient/create.vue'),
    PatientView: () => import('src/components/patient/view.vue'),
    AppointmentCreate: () => import('src/components/appointment/create.vue'),
    AppointmentView: () => import('src/components/appointment/view.vue'),
    PatientList: () => import('src/components/patient/patient-list.vue'),
    WebCam: () => import('src/components/web-cam/index.vue'),
    Setting: () => import('src/components/setting/index.vue'),
    FileUpload: () => import('src/components/file-upload/index.vue'),
    SummaryBox: () => import('src/components/dashboard/summary-box.vue'),
    PatientFee: () => import('src/components/fee/create.vue')
  }

  const chart = {
    BarChart: () => import('src/components/chart/bar.vue'),
    AreaChart: () => import('src/components/chart/area.vue'),
    SparkLine: () => import('src/components/chart/sparkline.vue'),
    TopChart: () => import('src/components/chart/top.vue'),
    MixedChart: () => import('src/components/chart/mixed.vue')
  }

  const chat = {
    ChatMessage: () => import('src/components/chat/index.vue')
  }

  const patient = {
    PatientNotes: () => import('src/components/patient/notes.vue'),
    PatientViewTable: () => import('src/components/table/patient-view-table.vue')
  }

  const student = {
    StudentTable: () => import('src/components/table/student-table.vue'),
    StudentListTable: () => import('src/components/table/student-list.vue'),
    TeacherListTable: () => import('src/components/table/teacher-list.vue'),
    CreateStudent: () => import('src/pages/school/student/create.vue'),
    CreateTeacher: () => import('src/pages/school/teacher/create.vue'),
    School: () => import('src/pages/school/index.vue')
  }

  const warehouse = {
    StockListTable: () => import('src/components/table/stock-list-table.vue'),
    OrderTable: () => import('src/components/table/order-table.vue'),
    PoTable: () => import('src/components/table/po-table.vue')
  }

  const utilities = {
    QrCodeScanner: () => import('src/components/scanner/index.vue')
  }

  const other = {
    HandlingError: () => import('src/components/handling-error.vue')
  }

  const school = { ...student, ...other}
  const components = { ...component, ...chart, ...chat, ...patient, ...school, ...utilities, ...warehouse }

  for (const [name, componentImporter] of Object.entries(components)) {
    const component = await componentImporter()
    app.component(name, component.default)
  }
})
