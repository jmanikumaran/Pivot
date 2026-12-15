<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { PivotDesigner } from '@mdgs/pivotjet';

const props = defineProps({ dataset: Object, spec: Object });
const emit = defineEmits(['change']);
const host = ref(null);
let pivot = null, off = null;   // plain variables: never make the instance reactive

onMounted(() => {
  pivot = new PivotDesigner(host.value, { dataset: props.dataset, spec: props.spec });
  off = pivot.on('change', (s) => emit('change', s));
});
onBeforeUnmount(() => { if (off) off(); if (pivot) pivot.destroy(); });
watch(() => props.dataset, (ds) => { if (pivot && ds) pivot.setDataset(ds); });
</script>

<template><div ref="host" style="height: 100%"></div></template>
