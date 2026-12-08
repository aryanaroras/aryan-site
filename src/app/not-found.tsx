import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-1 flex-col items-center justify-center px-5 text-center">
      <h1 className="rise mb-4 text-6xl font-semibold tracking-tight">404</h1>
      <p className="mb-9 text-mute">This page does not exist.</p>
      <Link href="/" className="btn">
        Return home
      </Link>
    </main>
  );
}
