import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap page-head not-found">
      <h1>This page has moved out</h1>
      <p>The address may be wrong, or the page no longer exists.</p>
      <Link className="button" href="/properties">
        See properties
      </Link>
    </div>
  );
}
