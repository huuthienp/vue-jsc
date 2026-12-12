import { createApp } from 'vue';
import data, { reverseMsg, setSuffixFromInput } from './.app/data.mjs';
import HelloVue from './.app/ui/Hello/definition.mjs';
import RevBtn from './.app/ui/Reverse/definition.mjs';
import { addStyle } from './.app/lib/utils.mjs';
import { registrationWrapper } from './.app/lib/vue-petit-composant.mjs';

const container = document.body;

RevBtn.addProps({ reverseMsg });

const components = registrationWrapper(
  HelloVue,
  RevBtn
); /* wraps these in app-compatible objects */

const app = createApp({
  components,
  setup() {
    return {
      ...data,
      reverseMsg,
      setSuffixFromInput,
      helloVueProps: HelloVue.props,
    };
  } /* setup */,
  mounted() {
    addStyle(HelloVue.style);
  } /* mounted */,
}); /* createApp */

container
  .querySelector(RevBtn.tagName)
  .setAttribute('v-bind', '{ reverseMsg }');

container
  .querySelector(HelloVue.tagName)
  .setAttribute('v-bind', 'helloVueProps');

app.mount(container);
