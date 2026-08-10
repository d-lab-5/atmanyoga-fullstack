import * as React from 'react'
import { Link } from 'gatsby'

/**
 * `padding` accepts any CSS length; the design passes 0 for cards whose child
 * image needs to run to the edge.
 */
export default function Card({
  variant = 'raised',
  padding = 'var(--space-6)',
  interactive,
  to,
  onClick,
  children,
  className = '',
  style,
  ...rest
}) {
  const cls = [
    'card',
    variant !== 'raised' ? `card--${variant}` : '',
    interactive || to || onClick ? 'card--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const css = { padding, ...style }

  // An interactive card must be a real link or button, not a clickable div,
  // so it stays keyboard reachable.
  if (to) {
    return (
      <Link className={cls} style={css} to={to} {...rest}>
        {children}
      </Link>
    )
  }

  if (onClick) {
    return (
      <button type="button" className={cls} style={css} onClick={onClick} {...rest}>
        {children}
      </button>
    )
  }

  return (
    <div className={cls} style={css} {...rest}>
      {children}
    </div>
  )
}
