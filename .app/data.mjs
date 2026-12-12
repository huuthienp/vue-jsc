import { ref } from 'vue';

const root = 'Good day, World';

const data = {
  base: ref(root),
  count: ref(0),
  greeting: ref(root),
  root,
  suffix: ref(''),
  verbose: true,
};
export default data;

export function reverseMsg() {
  data.greeting.value = data.greeting.value.split('').reverse().join('');
}

export function setSuffixFromInput() {
  data.suffix.value = document
    .querySelector('input[name="suffix"]')
    .value.trim();
}
