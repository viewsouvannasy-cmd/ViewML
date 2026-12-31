import IconStatic from "../icon/static/IconStatic";

export default function HeaderSection() {
  return (
    <div className="flex w-full max-w-250 items-center justify-between">
      <IconStatic name="view_ml" size={32} />
      <div className="flex gap-4">
        <button className="border-border h-8 cursor-pointer rounded-full border px-4 text-sm">
          Login
        </button>
        <button className="bg-accent text-foreground-inverse cursor-pointer rounded-full px-4 text-sm">
          Register
        </button>
      </div>
    </div>
  );
}
