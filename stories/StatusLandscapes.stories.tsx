import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusHero, statusLabels, type ServiceState } from '@left4craft/ui'

const meta = {
  title: 'Ember Pixel/Status landscapes',
  component: StatusHero,
  decorators: [
    (Story) => (
      <div className="l4c-theme" style={{ display: 'grid', gap: 18, maxWidth: 1140, margin: 'auto' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StatusHero>

export default meta
type Story = StoryObj<typeof StatusHero>

function reading(state: ServiceState) {
  return { id: 'proxy', state, reason: statusLabels[state] }
}

export const AllStates: Story = {
  args: { readings: [], animated: true },
  render: ({ animated }) => (
    <>
      {(Object.keys(statusLabels) as ServiceState[]).map((state) => (
        <StatusHero key={state} readings={[reading(state)]} animated={animated} />
      ))}
    </>
  ),
}
