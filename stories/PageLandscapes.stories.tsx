import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageHero, ServerAddress } from '@left4craft/ui'
import { records } from '@left4craft/ui/scenes/records'

const meta = {
  title: 'Ember Pixel/Page header',
  component: PageHero,
  args: { animated: true, title: 'World archives', scene: records },
  argTypes: { scene: { control: false } },
  decorators: [
    (Story) => (
      <div className="l4c-theme" style={{ display: 'grid', gap: 24, maxWidth: 1160, margin: 'auto' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PageHero>

export default meta
type Story = StoryObj<typeof meta>

export const WithAction: Story = {
  render: (args) => (
    <PageHero {...args}>
      <ServerAddress />
    </PageHero>
  ),
}
