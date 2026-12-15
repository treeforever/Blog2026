import type { Preview } from '@storybook/html-vite';

// The site's real stylesheet, so stories look exactly like the pages.
import '../css/style.css';

const preview: Preview = {
  parameters: {
    // The site styles <body> itself; don't add Storybook's padding.
    layout: 'fullscreen',
  },
};

export default preview;
