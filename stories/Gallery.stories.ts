import type { Meta, StoryObj } from '@storybook/html-vite';
import { pages, pick } from './site';

type Filter = 'all' | 'code' | 'design' | 'photo';

/** The gallery section with a filter applied, as js/main.js does on click. */
function gallery(filter: Filter): HTMLElement {
  const section = pick(pages.home, '#work');
  section.querySelectorAll<HTMLElement>('.filter-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  section.querySelectorAll<HTMLElement>('.work-card').forEach((card) => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
  return section;
}

const meta: Meta = {
  title: 'Home/Gallery',
};
export default meta;

type Story = StoryObj;

export const All: Story = { render: () => gallery('all') };
export const Code: Story = { render: () => gallery('code') };
export const Design: Story = { render: () => gallery('design') };
export const Photography: Story = { render: () => gallery('photo') };
