import VuePC from '../../lib/vue-petit-composant.mjs';

const template = /*html*/ `<button @click="reverseMsg" type="button">REVERSE</button>`;

const RevBtn = new VuePC('reverse-button', {
  template,
});

export default RevBtn;
