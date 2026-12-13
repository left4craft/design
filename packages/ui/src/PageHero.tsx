import type { ReactNode } from 'react'
import { Landscape, type Scene } from './Landscape.js'
import { PageTitle } from './patterns.js'

export function PageHero({
  title,
  scene,
  animated,
  children,
}: {
  title: ReactNode
  scene: Scene
  animated?: boolean
  children?: ReactNode
}) {
  return (
    <header className="l4c-page-hero">
      <Landscape draw={scene} animated={animated} />
      <div>
        <PageTitle>{title}</PageTitle>
        {children}
      </div>
    </header>
  )
}
