import { hashText, loadAssetsHttp } from './utils.mjs';

export default class VuePetitComposant {
  static assetNames = {
    style: 'style.css',
    template: 'template.html',
  }; /* static assetNames */

  static scopeConfig = {
    algorithm: 'sha-256',
    delimiter: '-',
    length: 7,
    placeholder: 'data-to-be-scoped-or-not-to-be',
    prefix: 'data-v-is',
  }; /* static scopeConfig */

  constructor(
    tagName,
    /* kebap-case is more predictable, as hyphene is added before any upper-case letter */
    { style = '', template = '' } = {
      style: '',
      template: '',
    } /* VuePetitComposant constructor options */
  ) /* new VuePetitComposant(tagName, { ...options }) */ {
    this.tagName = tagName;

    this.props = Object.create(null);
    this.style = style;
    this.template = template;
  } /* VuePetitComposant constructor */

  addProps(props) {
    Object.assign(this.props, props);
  } /* method addProps */

  async setup({
    /* setup options */
    baseUrl = null,
    scoped = false,
  }) {
    const { assetNames, scopeConfig } = VuePetitComposant;
    if (baseUrl) {
      const assets = await loadAssetsHttp(baseUrl, {
        names: assetNames,
      });
      Object.assign(this, assets);
    } /* load style and template from one location via http */

    const scope = scoped ? await this.useScope() : '';
    Object.assign(this, { scope });

    ['style', 'template'].map(asset => {
      const scopedAsset = this[asset].replaceAll(
        scopeConfig.placeholder,
        this.scope
      );
      Object.assign(this, { [asset]: scopedAsset });
    }); // writes scope, or just removes scope placeholder, in assets
  } /* async method setup */

  async useScope() {
    const { algorithm, delimiter, length, prefix } =
      VuePetitComposant.scopeConfig;

    const hash = await hashText(this.tagName, { algorithm });

    const scope = [
      prefix,
      this.tagName,
      hash.slice(-1 * length), // get trailing of hash
    ].join(delimiter);

    return scope;
  } /* async method useScope */
} /* class VuePetitComposant */

export function registrationWrapper(...composants) {
  const result = Object.create(null);

  for (const comp of composants) {
    const { tagName, props, template } = comp;
    Object.assign(result, {
      [tagName]: {
        props: Object.keys(props),
        template,
      },
    });
  } /* loop through composants */
  return result;
} /* function registrationWrapper */
