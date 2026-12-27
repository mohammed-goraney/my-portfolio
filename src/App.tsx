import { I18nProvider } from '@i18n'
import { Nav } from './components/v2/Nav'
import { Hero } from './components/v2/Hero'
import { SkillsMap } from './components/v2/SkillsMap'
import { Toolkit } from './components/v2/Toolkit'
import { Certificates } from './components/v2/Certificates'
import { Labs } from './components/v2/Labs'
import { Journey } from './components/v2/Journey'
import { Contact } from './components/v2/Contact'

export default function App() {
  return (
    <I18nProvider>
      <div className="min-h-screen bg-[#f6f5f2] text-[#111]">
        <Nav />
        <main>
          <Hero />
          <SkillsMap />
          <Certificates />
          <Labs />
          <Toolkit />
          <Journey />
          <Contact />
        </main>
      </div>
    </I18nProvider>
  )
}
