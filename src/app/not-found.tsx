import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-1 flex-col items-center justify-center px-4 text-center">
      <h1 className="rise headline mb-4 font-mono text-6xl font-bold">404</h1>
      <p className="mb-9 font-mono text-sm text-mute">This trail is snowed under.</p>
      <Link href="/" className="btn">
        Return home
      </Link>
    </main>
  );
}
