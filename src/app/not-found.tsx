import Link from "next/link";
import Landscape from "@/components/Landscape";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-1 flex-col items-center text-center">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <p className="label mb-5">404</p>
        <h1 className="rise mb-5 text-6xl font-light sm:text-8xl">Lost in the snow.</h1>
        <p className="mb-10 text-slate">This page doesn&rsquo;t exist.</p>
        <Link href="/" className="btn">
          Return home
        </Link>
      </div>
      <Landscape className="h-[28svh] min-h-32 shrink-0" />
    </main>
  );
}
