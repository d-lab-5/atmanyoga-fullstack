import * as React from 'react'

export default function Badge({ tone = 'neutral', children, className = '', ...rest }) {
  const cls = ['badge', tone !== 'neutral' ? `badge--${tone}` : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={cls} {...rest}>
      {children}
    </span>
  )
}
