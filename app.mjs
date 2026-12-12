import { createApp } from 'vue';
import data from './.app/data.mjs';
import HelloVue from './.app/ui/Hello/definition.mjs';
import { addStyle } from './.app/lib/utils.mjs';

const container = document.body;

const dataHandlers = {
  setSuffixFromInput() {
    data.suffix.value = document.querySelector('input[name="suffix"]').value.trim();
  },
  reverseMsg() {
    data.greeting.value = data.greeting.value.split('').reverse().join('');
    data.base.value = data.base.value.split('').reverse().join('');
  },
};

const RevBtn = {
  props: Object.keys(dataHandlers),
  tagName: 'revbtn',
  template: /*html*/ `<button @click="reverseMsg">REVERSE</button>`,
};

container.querySelector(RevBtn.tagName).setAttribute('v-bind', 'dataHandlers');
container
  .querySelector(HelloVue.tagName)
  .setAttribute('v-bind', 'helloVueProps');

data.suffix.value = document.querySelector('input[name="suffix"]').value;

createApp({
  components: {
    [RevBtn.tagName]: RevBtn,
    [HelloVue.tagName]: {
      props: Object.keys(HelloVue.props),
      template: HelloVue.template,
    },
  } /* hyphene is added before any upper-case letter in tag name */,
  setup() {
    return {
      ...data,
      dataHandlers,
      helloVueProps: HelloVue.props,
    };
  },
  mounted() {
    addStyle(HelloVue.style);
  },
}).mount(container);
