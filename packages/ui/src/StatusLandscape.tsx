import { Landscape } from './Landscape.js'
import type { ServiceState } from './status.js'
import { online } from './scenes/online.js'
import { offline } from './scenes/offline.js'
import { degraded } from './scenes/degraded.js'
import { severe } from './scenes/severe.js'
import { maintenance } from './scenes/maintenance.js'
import { unknown } from './scenes/unknown.js'

const scenes = { online, degraded, severe, offline, maintenance, unknown }

export function StatusLandscape({ state, animated = true }: { state: ServiceState; animated?: boolean }) {
  return <Landscape draw={scenes[state]} name={state} animated={animated} />
}
