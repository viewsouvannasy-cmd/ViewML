import IconStatic from "../icon/static/IconStatic";

export default function HeaderSection() {
  return (
    <div className="flex w-full max-w-250 items-center justify-between">
      <div className="text-foreground">
        <IconStatic name="view_ml" size={32} />
      </div>

      <div className="flex gap-4">
        <button className="border-border h-8 cursor-pointer rounded-full border px-4 text-sm">
          Login
        </button>
        <button className="bg-accent cursor-pointer rounded-full px-4 text-sm text-white">
          Register
        </button>
      </div>
    </div>
  );
}
