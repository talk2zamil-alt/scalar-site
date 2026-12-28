import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wide section page-top missing">
      <h1>This page is not here</h1>
      <p className="lead">
        The link may be old or have a typing mistake in it.
      </p>
      <Link className="button" href="/">
        Go to the home page
      </Link>
    </section>
  );
}
