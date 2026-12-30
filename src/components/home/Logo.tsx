export function Logo() {
  return (
    <span className="flex items-center gap-3 text-ink-foreground">
      <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0" aria-hidden="true">
        <path d="M24 2 44 12v16c0 9-8 15-20 19C12 43 4 37 4 28V12z" className="fill-primary" />
        <path
          d="M12 19 24 12l12 7v3H12zM12 25h24v4H12zM13.5 32h21l-3 4h-15z"
          className="fill-ink-foreground"
        />
      </svg>
      <span className="flex flex-col">
        <span className="font-serif text-[1.75rem] leading-none">Ironcrest</span>
        <span className="mt-1 text-[0.6875rem] font-medium leading-none tracking-[0.12em]">
          Garage Doors
        </span>
      </span>
    </span>
  );
}
