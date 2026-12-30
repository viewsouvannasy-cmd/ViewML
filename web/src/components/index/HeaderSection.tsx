export function HeaderSection() {
  return (
    <div className="flex w-full max-w-250 items-center justify-between">
      <div className="flex size-8 items-center justify-center">
        <img src="/viewml-black-logo.svg" />
      </div>
      <div className="flex gap-4">
        <button className="border-border cursor-pointer rounded-full border px-4.5 py-1">
          Login
        </button>
        <button className="bg-accent text-foreground-inverse cursor-pointer rounded-full px-4.5 py-1">
          Resigter
        </button>
      </div>
    </div>
  );
}
