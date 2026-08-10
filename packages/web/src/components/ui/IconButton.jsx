import * as React from 'react'
import Icon from './Icon'

export default function IconButton({
  name = 'menu',
  label,
  size = 40,
  active,
  className = '',
  ...rest
}) {
  const cls = ['icon-btn', active ? 'icon-btn--active' : '', className].filter(Boolean).join(' ')

  return (
    <button
      type="button"
      className={cls}
      aria-label={label}
      style={{ width: size, height: size }}
      {...rest}
    >
      <Icon name={name} size={Math.round(size * 0.5)} />
    </button>
  )
}
