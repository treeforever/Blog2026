import type { Meta, StoryObj } from '@storybook/html-vite';
import { pages, pick, wholePage } from './site';

const meta: Meta = {
  title: 'Home',
};
export default meta;

type Story = StoryObj;

export const FullPage: Story = {
  render: () => wholePage(pages.home),
};

export const About: Story = {
  render: () => pick(pages.home, '#about'),
};

export const BlogPosts: Story = {
  render: () => pick(pages.home, '#blog'),
};
