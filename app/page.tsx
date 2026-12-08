import { Capabilities } from '@/components/capabilities'
import { Contact } from '@/components/contact'
import { Hero } from '@/components/hero'
import { Manifesto } from '@/components/manifesto'
import { SceneLoader } from '@/components/scene/scene-loader'
import { SiteHeader } from '@/components/site-header'
import { Work } from '@/components/work'

export default function Page() {
  return (
    <>
      <SceneLoader />
      <SiteHeader />
      <div className="relative z-10">
        <main>
          <Hero />
          <Manifesto />
          <Work />
          <Capabilities />
        </main>
        <Contact />
      </div>
    </>
  )
}
