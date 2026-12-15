// Stories render markup taken straight from the site's real HTML files, so a
// change to index.html or a post shows up in Storybook (and in Happo) without
// keeping a second copy of the markup in sync.
import indexHtml from '../index.html?raw';
import helloWorldHtml from '../posts/hello-world.html?raw';
import designSystemsHtml from '../posts/design-systems.html?raw';
import slowMorningsHtml from '../posts/slow-mornings.html?raw';

export const pages = {
  home: indexHtml,
  helloWorld: helloWorldHtml,
  designSystems: designSystemsHtml,
  slowMornings: slowMorningsHtml,
};

/** A fresh copy of the first element matching `selector` in `html`. */
export function pick(html: string, selector: string): HTMLElement {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const el = doc.querySelector<HTMLElement>(selector);
  if (!el) throw new Error(`No element matches "${selector}"`);
  return document.importNode(el, true);
}

/** The whole page body (header, main, footer), without its scripts. */
export function wholePage(html: string): HTMLElement {
  const body = pick(html, 'body');
  body.querySelectorAll('script').forEach((s) => s.remove());
  const wrapper = document.createElement('div');
  wrapper.append(...body.childNodes);
  return wrapper;
}
