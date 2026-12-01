import { Button } from 'antd'
import { DownloadOutlined, MoonOutlined, SunOutlined } from '@ant-design/icons'
import { documentUrl } from '../data/profile'
import type { ThemeMode } from '../hooks/useTheme'

interface HeaderProps {
  mode: ThemeMode
  onToggle: () => void
}

export default function Header({ mode, onToggle }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Back to top">
          TMK<span>.</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#downloads">Downloads</a>
        </nav>
        <div className="header-actions">
          <Button
            type="text"
            className="theme-toggle"
            onClick={onToggle}
            aria-label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={mode === 'dark' ? 'Light theme' : 'Dark theme'}
            icon={mode === 'dark' ? <SunOutlined /> : <MoonOutlined />}
          />
          <Button
            type="primary"
            size="small"
            icon={<DownloadOutlined />}
            href={documentUrl('CV_TaMinhKhang_SoftwareDeveloper.pdf')}
            download="CV_TaMinhKhang_SoftwareDeveloper.pdf"
          >
            CV
          </Button>
        </div>
      </div>
    </header>
  )
}
