import { ref } from 'vue';

const data = Object.create(null);
export default data;

const root = 'Good day, World';
const base = ref(root);
const count = ref(0);
const greeting = ref(root);
const suffix = ref('');
const verbose = true;

Object.assign(data, {
  base,
  count,
  greeting,
  root,
  suffix,
  verbose,
}); /* assign data */

export function reverseMsg() {
  greeting.value = greeting.value.split('').reverse().join('');
} /* function reverseMsg */

export function setSuffixFromInput() {
  suffix.value = document.querySelector('input[name="suffix"]').value.trim();
} /* function setSuffixFromInput */
