import * as React from 'react'

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  level = 2,
  rule = true,
  className = '',
  ...rest
}) {
  const Tag = `h${level}`
  const cls = [
    'section-heading',
    `section-heading--h${level}`,
    align === 'center' ? 'section-heading--center' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={cls} {...rest}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <Tag className="section-heading__title">{title}</Tag>
      {rule ? <span className="section-heading__rule" /> : null}
      {lead ? <p className="section-heading__lead">{lead}</p> : null}
    </header>
  )
}
