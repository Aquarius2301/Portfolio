interface SectionHeadingProps {
  index: string
  title: string
  description?: string
}

export default function SectionHeading({ index, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <span className="section-index mono">{index} / SECTION</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  )
}
