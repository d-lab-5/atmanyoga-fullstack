import * as React from 'react'

export default function Footer() {
  return (
    <footer style={{ padding: 20, background: '#f5f5f5', marginTop: 40 }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <small>© {new Date().getFullYear()} Atman Yoga</small>
      </div>
    </footer>
  )
}
