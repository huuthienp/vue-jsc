import VuePC from '../../lib/vue-petit-composant.mjs';
import { reverseMsg } from '../../data.mjs';

const template = /*html*/ `<button @click="reverseMsg" type="button">REVERSE</button>`;

const RevBtn = new VuePC('reverse-button', {
  template,
});
RevBtn.addProps({ reverseMsg });

export default RevBtn;
