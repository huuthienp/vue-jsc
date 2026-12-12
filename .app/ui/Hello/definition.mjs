import { VueJSC } from '../../lib/utils.mjs';
import data from '../../data.mjs';

const HelloVue = new VueJSC({
  style: await (await fetch(new URL('Hello.vue.css', import.meta.url))).text(),
  tagName: 'hellovue',
  template: await (
    await fetch(new URL('Hello.vue.html', import.meta.url))
  ).text(),
}); /* HelloVue = new VueJSC() */

export default HelloVue;

HelloVue.useScope(true);

const { base, count, greeting, root, suffix } = data;

HelloVue.addProps({
  base,
  count,
  greeting,
  suffix,
  increaseCount() {
    if (count.value === 0) base.value = greeting.value;
    count.value++;
    greeting.value =
      base.value + (suffix ? suffix.value.repeat(count.value) : '');
  },
  resetHelloVue() {
    count.value = 0;
    base.value = root;
    greeting.value = root;
    suffix.value = '';
    document.querySelector('input[name="suffix"]').value = '';
  },
  setSuffix() {
    if (suffix.value.trim()) {
      greeting.value = base.value + suffix.value.trim().repeat(count.value);
    }
  },
}); /* HelloVue.addProps() */
