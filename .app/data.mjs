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

export function increaseCount() {
  if (count.value === 0) base.value = greeting.value;
  count.value++;
  greeting.value =
    base.value + (suffix ? suffix.value.repeat(count.value) : '');
} /* function increaseCount */

export function resetHelloVue() {
  count.value = 0;
  base.value = root;
  greeting.value = root;
  suffix.value = '';
  document.querySelector('input[name="suffix"]').value = '';
} /* function resetHelloVue */

export function setSuffix() {
  if (suffix.value.trim()) {
    greeting.value = base.value + suffix.value.trim().repeat(count.value);
  }
} /* function setSuffix */

export function reverseMsg() {
  greeting.value = greeting.value.split('').reverse().join('');
} /* function reverseMsg */

export function setSuffixFromInput() {
  suffix.value = document.querySelector('input[name="suffix"]').value.trim();
} /* function setSuffixFromInput */
