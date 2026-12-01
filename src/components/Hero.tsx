import { Button } from 'antd'
import {
  ArrowDownOutlined,
  DownloadOutlined,
  EnvironmentOutlined,
  GithubOutlined,
  MailOutlined,
  PhoneOutlined
} from '@ant-design/icons'
import { documentUrl, profile } from '../data/profile'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-eyebrow mono">
          <span className="status-dot" />
          <EnvironmentOutlined /> {profile.location}
        </div>
        <h1 className="hero-title">
          Ta Minh
          <br />
          Khang<span className="hero-dot">.</span>
        </h1>
        <div className="hero-role mono">
          <span>Software Developer</span>
          <span className="hero-rule" />
          <span>.NET / React / AI</span>
        </div>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <Button
            type="primary"
            size="large"
            icon={<DownloadOutlined />}
            href={documentUrl('CV_TaMinhKhang_SoftwareDeveloper.pdf')}
            download="CV_TaMinhKhang_SoftwareDeveloper.pdf"
          >
            Download CV
          </Button>
          <Button type="default" size="large" href="#projects">
            View projects <ArrowDownOutlined />
          </Button>
        </div>
        <div className="hero-contact">
          <a href={`mailto:${profile.email}`}>
            <MailOutlined /> {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
            <PhoneOutlined /> {profile.phone}
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <GithubOutlined /> github.com/Aquarius2301
          </a>
        </div>
        <dl className="hero-stats">
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="mono">{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
