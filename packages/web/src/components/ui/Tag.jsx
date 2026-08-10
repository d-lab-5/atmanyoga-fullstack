import * as React from 'react'

export default function Tag({ children, selected, onClick, className = '', ...rest }) {
  const interactive = !!onClick
  const cls = [
    'tag',
    interactive ? 'tag--interactive' : '',
    selected ? 'tag--selected' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  // Non-interactive tags are labels, not controls, so they render as a span
  // rather than a disabled button.
  if (!interactive) {
    return (
      <span className={cls} {...rest}>
        {children}
      </span>
    )
  }

  return (
    <button type="button" className={cls} onClick={onClick} aria-pressed={!!selected} {...rest}>
      {children}
    </button>
  )
}
