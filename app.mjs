import { createApp } from 'vue';
import data, { setSuffixFromInput } from './.app/data.mjs';
import HelloVue from './.app/ui/Hello/definition.mjs';
import RevBtn from './.app/ui/Reverse/definition.mjs';
import { addStyle } from './.app/lib/utils.mjs';
import { registrationWrapper } from './.app/lib/vue-petit-composant.mjs';

const container = document.getElementById('app');

const components = registrationWrapper(
  HelloVue,
  RevBtn
); /* wraps these in app-compatible objects */

const app = createApp({
  components,
  setup() {
    return {
      ...data,
      setSuffixFromInput,
      reverseProps: RevBtn.props,
      helloVueProps: HelloVue.props,
    };
  } /* setup */,
  mounted() {
    addStyle(HelloVue.style);
    container.removeAttribute('hidden');
  } /* mounted */,
}); /* createApp */

container
  .querySelector(RevBtn.tagName)
  .setAttribute('v-bind', 'reverseProps');

container
  .querySelector(HelloVue.tagName)
  .setAttribute('v-bind', 'helloVueProps');

app.mount(container);
