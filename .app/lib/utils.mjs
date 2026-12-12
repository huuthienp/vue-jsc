const {
  /* using browser APIs */
  crypto, // for hashing in scoping
  document,
} = window;

export function addStyle(textContent) {
  document.head.appendChild(
    Object.assign(document.createElement('style'), { textContent })
  );
} /* function addStyle */

export async function loadAssetsHttp(baseUrl, { names }) {
  const style = await (await fetch(new URL(names.style, baseUrl))).text();
  const template = await (await fetch(new URL(names.template, baseUrl))).text();
  return { style, template };
} /* function loadAssetsHttp */

export async function hashText(
  text,
  {
    /* hashText options */
    algorithm,
  }
) /* hashText(text, { ...options }) */ {
  const encoder = new TextEncoder();
  const buffer = await crypto.subtle.digest(algorithm, encoder.encode(text));
  const result = Array.from(
    // converts typed to untyped array, and byte number to hex string
    new Uint8Array(buffer),
    byte => byte.toString(16).padStart(2, '0')
  ).join('');
  return result;
} /* function hashText */
