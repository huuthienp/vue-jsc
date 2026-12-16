import VuePC from '../../lib/vue-petit-composant.mjs';
import data, { increaseCount, resetHelloVue, setSuffix } from '../../data.mjs';

const HelloVue = new VuePC('hello-vue');
export default HelloVue;

await HelloVue.setup({
  baseUrl: import.meta.url,
  scoped: true,
});

HelloVue.addProps({
  ...data,
  increaseCount,
  resetHelloVue,
  setSuffix,
}); /* HelloVue.addProps() */
