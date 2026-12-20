import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap section stack-20">
      <h1 className="h1-page">
        <em>404</em>
      </h1>
      <p className="muted body-lg">This page could not be found. · यह पेज नहीं मिला। · हे पान सापडले नाही.</p>
      <Link href="/" className="btn" style={{ alignSelf: 'flex-start' }}>
        Home
      </Link>
    </section>
  )
}
