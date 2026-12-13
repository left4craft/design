import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageHero, ServerAddress } from '@left4craft/ui'
import { pageScenes } from '../concepts/src/pageScenes'

const meta = {
  title: 'Ember Pixel/Page landscapes',
  component: PageHero,
  args: { animated: true, title: pageScenes[0][0], scene: pageScenes[0][1] },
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

export const AllPages: Story = {
  render: ({ animated }) => (
    <>
      {pageScenes.map(([title, scene]) => (
        <PageHero key={title} scene={scene} title={title} animated={animated} />
      ))}
    </>
  ),
}

export const WithAction: Story = {
  render: (args) => (
    <PageHero {...args}>
      <ServerAddress />
    </PageHero>
  ),
}
