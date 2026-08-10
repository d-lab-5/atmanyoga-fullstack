import * as React from 'react'
import { Link } from 'gatsby'

/**
 * Renders as a Gatsby <Link> for internal `to` targets, an <a> for external
 * `href`, and a <button> otherwise — so navigation buttons in the design become
 * real, crawlable links.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  fullWidth,
  disabled,
  icon,
  iconAfter,
  children,
  className = '',
  ...rest
}) {
  const cls = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {icon}
      {children}
      {iconAfter}
    </>
  )

  if (to && !disabled) {
    return (
      <Link className={cls} to={to} {...rest}>
        {content}
      </Link>
    )
  }

  if (href && !disabled) {
    return (
      <a className={cls} href={href} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button className={cls} disabled={disabled} {...rest}>
      {content}
    </button>
  )
}
