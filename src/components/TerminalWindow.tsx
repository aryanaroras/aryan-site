// Editor/terminal chrome shared by the landing page and the portfolio.
export default function TerminalWindow({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`frost overflow-hidden rounded-xl text-left ${className}`}>
      <div className="flex items-center gap-3 border-b border-edge bg-night/60 px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ember/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-aurora/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-ice/80" />
        </span>
        <span className="min-w-0 truncate font-mono text-xs text-faint">{title}</span>
      </div>
      {children}
    </div>
  );
}

export function Prompt({ command }: { command: string }) {
  return (
    <p className="font-mono text-xs text-mute sm:text-sm">
      <span aria-hidden="true" className="mr-2 text-aurora">
        $
      </span>
      {command}
    </p>
  );
}
