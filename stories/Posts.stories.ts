import type { Meta, StoryObj } from '@storybook/html-vite';
import { pages, wholePage } from './site';

const meta: Meta = {
  title: 'Posts',
};
export default meta;

type Story = StoryObj;

export const HelloWorld: Story = {
  render: () => wholePage(pages.helloWorld),
};

export const DesignSystems: Story = {
  render: () => wholePage(pages.designSystems),
};

export const SlowMornings: Story = {
  render: () => wholePage(pages.slowMornings),
};
