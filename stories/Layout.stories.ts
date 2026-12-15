import type { Meta, StoryObj } from '@storybook/html-vite';
import { pages, pick } from './site';

const meta: Meta = {
  title: 'Layout',
};
export default meta;

type Story = StoryObj;

export const Header: Story = {
  render: () => pick(pages.home, '.site-header'),
};

/** The collapsed menu, opened. It only collapses on narrow screens. */
export const HeaderMenuOpen: Story = {
  render: () => {
    const header = pick(pages.home, '.site-header');
    header.querySelector('.nav-links')!.classList.add('open');
    header.querySelector('.nav-toggle')!.setAttribute('aria-expanded', 'true');
    // Give the absolutely positioned menu room to show.
    const wrapper = document.createElement('div');
    wrapper.style.minHeight = '320px';
    wrapper.append(header);
    return wrapper;
  },
  parameters: {
    happo: { targets: ['chrome-small'] },
  },
};

export const Footer: Story = {
  render: () => pick(pages.home, '.site-footer'),
};
