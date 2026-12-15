import type { Meta, StoryObj } from '@storybook/html-vite';
import { pages, pick } from './site';

/** The subscribe section, optionally showing a typed email and a message. */
function subscribe(opts: { email?: string; message?: string; kind?: 'error' | 'success' } = {}) {
  const section = pick(pages.home, '#subscribe');
  if (opts.email) section.querySelector('input')!.setAttribute('value', opts.email);
  if (opts.message) {
    const msg = section.querySelector('.form-message')!;
    msg.textContent = opts.message;
    if (opts.kind) msg.classList.add(opts.kind);
  }
  return section;
}

const meta: Meta = {
  title: 'Home/Subscribe',
};
export default meta;

type Story = StoryObj;

export const Empty: Story = {
  render: () => subscribe(),
};

export const InvalidEmail: Story = {
  render: () =>
    subscribe({
      email: 'not-an-email',
      message: 'Please enter a valid email address.',
      kind: 'error',
    }),
};

export const Subscribed: Story = {
  render: () =>
    subscribe({
      message: 'Thanks for subscribing! Watch your inbox for the next post.',
      kind: 'success',
    }),
};
