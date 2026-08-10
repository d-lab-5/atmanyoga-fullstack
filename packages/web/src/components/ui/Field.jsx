import * as React from 'react'

export function Input({ label, hint, error, type = 'text', className = '', ...rest }) {
  const cls = ['field', error ? 'field--error' : '', className].filter(Boolean).join(' ')

  return (
    <label className={cls}>
      {label ? <span className="field__label">{label}</span> : null}
      <input className="field__control" type={type} {...rest} />
      {error || hint ? <span className="field__hint">{error || hint}</span> : null}
    </label>
  )
}

export function Textarea({ label, hint, error, rows = 5, className = '', ...rest }) {
  const cls = ['field', error ? 'field--error' : '', className].filter(Boolean).join(' ')

  return (
    <label className={cls}>
      {label ? <span className="field__label">{label}</span> : null}
      <textarea className="field__control" rows={rows} {...rest} />
      {error || hint ? <span className="field__hint">{error || hint}</span> : null}
    </label>
  )
}
