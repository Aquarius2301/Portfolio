import { lazy, Suspense } from 'react'
import { ConfigProvider, theme } from 'antd'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import { useTheme } from './hooks/useTheme'

const About = lazy(() => import('./components/About'))
const Experience = lazy(() => import('./components/Experience'))
const Education = lazy(() => import('./components/Education'))
const Projects = lazy(() => import('./components/Projects'))
const Downloads = lazy(() => import('./components/Downloads'))

function SectionFallback() {
  return (
    <div className="section-fallback" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  )
}

export default function App() {
  const { mode, toggleTheme } = useTheme()
  const dark = mode === 'dark'

  return (
    <ConfigProvider
      theme={{
        algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: dark ? '#4FD1C5' : '#0F766E',
          colorTextLightSolid: dark ? '#06231F' : '#FFFFFF',
          fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
          borderRadius: 10,
          fontSize: 15
        }
      }}
    >
      <Header mode={mode} onToggle={toggleTheme} />
      <main id="main">
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Experience />
          <Education />
          <Projects />
          <Downloads />
        </Suspense>
      </main>
      <Footer />
    </ConfigProvider>
  )
}
