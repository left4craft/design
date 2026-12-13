import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@left4craft/ui'

const meta = {
  title: 'Ember Pixel/Button',
  component: Button,
  args: { children: 'Play Now', variant: 'primary', size: 'regular', disabled: false },
  argTypes: {
    variant: { control: 'radio', options: ['primary', 'secondary'] },
    size: { control: 'radio', options: ['regular', 'small'] },
  },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>
export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Disabled: Story = { args: { disabled: true } }
