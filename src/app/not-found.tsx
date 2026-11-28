import Link from "next/link";
import TerminalWindow, { Prompt } from "@/components/TerminalWindow";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-20 sm:px-6">
      <TerminalWindow title="aryan@winter: ~" className="rise w-full max-w-lg">
        <div className="space-y-4 p-6">
          <h1 className="headline font-mono text-5xl font-bold">404</h1>
          <Prompt command="cd ./this-page" />
          <p className="font-mono text-sm text-ember">No such file or directory — this trail is snowed under.</p>
          <Link href="/" className="btn btn-primary">
            cd ~ (back home)
          </Link>
        </div>
      </TerminalWindow>
    </main>
  );
}
