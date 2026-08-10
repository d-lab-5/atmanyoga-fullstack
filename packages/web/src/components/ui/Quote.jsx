import * as React from 'react'

export default function Quote({ children, author, role, size = 'md', className = '', ...rest }) {
  const cls = ['quote', size !== 'md' ? `quote--${size}` : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <figure className={cls} {...rest}>
      <blockquote className="quote__text">« {children} »</blockquote>
      {author || role ? (
        <figcaption className="quote__author">
          {author}
          {role ? <span className="quote__role"> — {role}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  )
}
