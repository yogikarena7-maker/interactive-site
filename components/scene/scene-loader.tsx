'use client'

import dynamic from 'next/dynamic'

import { Component, type ReactNode } from 'react'

const Scene = dynamic(() => import('./scene'), { ssr: false })

function StaticBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(60%_50%_at_50%_40%,color-mix(in_oklch,var(--primary)_35%,transparent),transparent)]"
    />
  )
}

class SceneBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <StaticBackdrop /> : this.props.children
  }
}

export function SceneLoader() {
  return (
    <SceneBoundary>
      <Scene />
    </SceneBoundary>
  )
}
