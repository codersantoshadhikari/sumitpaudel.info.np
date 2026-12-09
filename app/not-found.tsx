import Link from "next/link";

export default function NotFound() {
  return (
    <main className="hero">
      <div className="hero__inner">
        <h1 className="hero__title">
          <span className="grad-text">404</span>
        </h1>
        <p className="hero__lead">This page doesn&apos;t exist.</p>
        <div className="hero__actions">
          <Link href="/" className="btn btn--primary">Back to home</Link>
        </div>
      </div>
    </main>
  );
}
