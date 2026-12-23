import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container flex min-h-screen flex-col justify-center py-20">
      <h1 className="title">This page does not exist</h1>
      <p className="mt-4 max-w-prose text-lg text-soft">
        The address may have changed. You can find every project on the works page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/works" className="btn btn-primary">
          See all works
        </Link>
        <Link href="/" className="btn btn-quiet">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
