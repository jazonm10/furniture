<template>
  <div>
    <q-card-section>
      <q-card flat>
        <q-tabs
          :keep-alive="true"
          v-model="tab"
          dense
          class="component-header-theme"
          align="justify"
          narrow-indicator
          inline-label
        >
          <q-tab name="prescription" label="Prescription" v-if="$q.has_permission('menu prescription')" />
          <q-tab name="medical_certificate" label="Medical Certificate" v-if="$q.has_permission('menu medical certificate')" />
          <q-tab name="laboratory_request" label="Laboratory Request" v-if="$q.has_permission('menu laboratory request')" />
        </q-tabs>

        <q-separator />

        <q-tab-panels v-model="tab" animated :keep-alive="true">
          <q-tab-panel name="prescription">
            <Prescription ref="prescriptionRef" @refresh="refresh" :patientId="patientId"/>
          </q-tab-panel>

          <q-tab-panel name="medical_certificate">
            <MedicalCertificate ref="medicalCertificateRef" @refresh="refresh" :patientId="patientId"/>
          </q-tab-panel>

          <q-tab-panel name="laboratory_request">
            <LaboratoryRequest ref="laboratoryRequestRef" @refresh="refresh" :patientId="patientId"/>
          </q-tab-panel>
        </q-tab-panels>
      </q-card>
    </q-card-section>
    <div v-show="false">
      <file-management ref="fileManagementRef" @refresh="refresh"/>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import Prescription from 'src/components/patient/form/prescription.vue'
import MedicalCertificate from 'src/components/patient/form/medical-certificate.vue'
import LaboratoryRequest from 'src/components/patient/form/laboratory-request.vue'

const tab = ref('prescription')

const {
  patientId
} = defineProps(['patientId'])

onMounted(() => {
})

defineOptions({
  inheritAttrs: false
})

defineExpose({
})
</script>
<style lang="css" scoped>
</style>
