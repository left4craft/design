import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Campfire,
  Badge,
  Button,
  ButtonLink,
  GameModeCard,
  Panel,
  SearchField,
  ServerAddress,
  StoreBanner,
} from '@left4craft/ui'

export default { title: 'Ember Pixel/Patterns' } satisfies Meta

export const ModeCards: StoryObj = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gap: '44px 20px',
        paddingTop: 24,
        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))',
      }}
    >
      <GameModeCard name="Survival" mode="survival" href="https://wiki.left4craft.org/gamemodes/survival/">
        Claim land, trade with players and build a town together.
      </GameModeCard>
      <GameModeCard name="Creative" mode="creative" href="https://wiki.left4craft.org/gamemodes/creative/">
        Experiment with redstone and build on your own 101 × 101 plot.
      </GameModeCard>
      <GameModeCard
        name="Party Games"
        mode="partygames"
        href="https://wiki.left4craft.org/gamemodes/partygames/"
      >
        Bring 4–8 friends for a round of custom minigames.
      </GameModeCard>
    </div>
  ),
}

export const ResponsiveMarket: StoryObj = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 24 }}>
      {[1200, 680, 340].map((width) => (
        <div key={width} style={{ width, maxWidth: '100%' }}>
          <StoreBanner />
        </div>
      ))}
    </div>
  ),
}

export const JoinServer: StoryObj = {
  render: () => (
    <Panel style={{ maxWidth: 500 }}>
      <Badge>Java Edition</Badge>
      <h2>Join Left4Craft</h2>
      <p>In Multiplayer, choose Add Server and paste this address.</p>
      <ServerAddress />
    </Panel>
  ),
}

export const Controls: StoryObj = {
  render: () => (
    <Panel style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16, maxWidth: 640 }}>
      <Button>Play Now</Button>
      <ButtonLink href="https://wiki.left4craft.org">Player guide</ButtonLink>
      <Button size="small">Save</Button>
      <Button disabled>Unavailable</Button>
      <SearchField label="Search guides" placeholder="Search guides" />
    </Panel>
  ),
}

export const Lakeside: StoryObj = {
  render: () => (
    <div style={{ height: 'clamp(440px,55vw,740px)' }}>
      <Campfire />
    </div>
  ),
}
