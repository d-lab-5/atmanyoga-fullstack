import * as React from 'react'

export default function PriceRow({ label, detail, price, note, emphasis, className = '', ...rest }) {
  const cls = ['price-row', emphasis ? 'price-row--emphasis' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={cls} {...rest}>
      <span className="price-row__main">
        <span className="price-row__label">{label}</span>
        {detail ? <span className="price-row__detail">{detail}</span> : null}
      </span>
      <span className="price-row__side">
        <span className="price-row__price">{price}</span>
        {note ? <span className="price-row__note">{note}</span> : null}
      </span>
    </div>
  )
}
