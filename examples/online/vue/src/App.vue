<script setup>
import { shallowRef, ref } from 'vue';
import { Dataset } from '@mdgs/pivotjet';
import Pivot from './Pivot.vue';
import { FIELDS, SPEC, makeRows } from '../data.js';

// shallowRef keeps the Dataset un-proxied. Replace makeRows() with rows from your own API.
const dataset = shallowRef(Dataset.fromRows(makeRows(200000), FIELDS));
const layout = ref(SPEC);
</script>

<template>
  <div style="height: 100%; display: flex; flex-direction: column">
    <div style="padding: 8px 12px; background: #0f172a; color: #fff">
      <b>pivotjet</b> - {{ dataset.rowCount.toLocaleString() }} rows. Rows fields: {{ layout.rows.map((r) => r.field).join(' > ') || 'none' }}
    </div>
    <div style="flex: 1; min-height: 0; padding: 8px">
      <Pivot :dataset="dataset" :spec="SPEC" @change="layout = $event" />
    </div>
  </div>
</template>
