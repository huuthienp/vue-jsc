export class VueJSC {
  static scopeConfig = {
    delimiter: '-',
    length: 7,
    name: '',
    placeholder: 'data-to-be-scoped-or-not-to-be',
    prefix: 'data-v-is',
  }; /* static scopeConfig */

  constructor({
    props = {},
    style = '',
    tagName = 'vuejavascriptcomponent' /* lower case is preferred */,
    template = '',
  } = {}) /* new VueJSC() */ {
    this.props = props;
    this.scope = '';
    this.style = style;
    this.tagName = tagName;
    this.template = template;
  } /* VueJSC constructor */

  addProps(props = {}) {
    this.props = Object.assign(this.props, props);
  }

  useScope(withName = false) {
    const thisConfig = Object.assign({}, VueJSC.scopeConfig);
    if (withName && this.tagName) thisConfig.name = this.tagName;
    applyScope(this, thisConfig);
  }
} /* class VueJSC */

export function applyScope(
  component = new VueJSC(),
  config = VueJSC.scopeConfig
) /* applyScope() */ {
  const { delimiter, name, placeholder, prefix } = config;
  const tokens = [prefix];
  if (name) tokens.push(name);
  tokens.push(getRandomInteger(name ? 4 : undefined));
  const scope = tokens.join(delimiter);

  component.scope = scope;
  component.style = component.style.replaceAll(placeholder, scope);
  component.template = component.template.replaceAll(placeholder, scope);

  return scope;
} /* function applyScope */

export function addStyle(textContent) {
  document.head.appendChild(
    Object.assign(document.createElement('style'), { textContent })
  );
} /* function addStyle */

export function getRandomInteger(digits = 8) {
  return Math.round(Math.random() * 10 ** digits);
} /* function getRandomInteger */

// function getNameFromURL(url, { isBasename = true }) {
//   const regexpTrim = /(^[^\w]|[^\w]$)/g;
//   const filename = new URL(url).pathname.replaceAll(regexpTrim, '');
//   return isBasename ? filename.split('.', 2)[0] : filename;
// } /* function getNameFromURL */
