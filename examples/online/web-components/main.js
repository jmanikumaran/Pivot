import { Dataset } from '@mdgs/pivotjet';
import '@mdgs/pivotjet/elements';        // registers <pivotjet-designer> and <pivotjet-viewer>
import { FIELDS, SPEC, makeRows } from './data.js';

const el = document.getElementById('p');
el.data = Dataset.fromRows(makeRows(200000), FIELDS);
el.spec = SPEC;
el.addEventListener('change', (e) => console.log('layout changed', e.detail));
