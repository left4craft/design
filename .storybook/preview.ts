import '@left4craft/ui/styles.css'
import type { Preview } from '@storybook/react-vite'

export default {
  parameters: {
    layout: 'padded',
    backgrounds: { options: { forest: { name: 'Forest', value: '#102625' } } },
  },
  initialGlobals: { backgrounds: { value: 'forest' } },
} satisfies Preview
