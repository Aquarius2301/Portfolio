import { Button } from 'antd'
import { DownloadOutlined, FilePdfOutlined, SafetyCertificateOutlined } from '@ant-design/icons'
import SectionHeading from './SectionHeading'
import { certifications, documentUrl, downloads } from '../data/profile'

export default function Downloads() {
  return (
    <section className="section" id="downloads">
      <div className="container">
        <SectionHeading
          index="05"
          title="Certifications & Downloads"
          description="Grab the resume or certificate PDFs below."
        />
        <div className="certification-list">
          {certifications.map((certification) => (
            <div className="certification" key={certification}>
              <SafetyCertificateOutlined />
              <span>{certification}</span>
            </div>
          ))}
        </div>
        <div className="download-grid">
          {downloads.map((item) => (
            <article className="download-card" key={item.file}>
              <FilePdfOutlined className="download-icon" />
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <Button
                type={item.primary ? 'primary' : 'default'}
                icon={<DownloadOutlined />}
                href={documentUrl(item.file)}
                download={item.file}
              >
                Download PDF
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
