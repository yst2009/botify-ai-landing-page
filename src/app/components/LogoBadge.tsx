import Image from "next/image";

type LogoBadgeProps = {
  /** "adaptive" follows the page theme; "dark" is for permanently dark surfaces. */
  variant?: "adaptive" | "dark";
  priority?: boolean;
};

const BADGE_BASE =
  "w-11 h-11 flex items-center justify-center overflow-hidden rounded-xl border p-1.5";

const SURFACE_CLASS = {
  adaptive: "bg-white border-slate-200 dark:bg-slate-800/60 dark:border-slate-700",
  dark: "bg-slate-900 border-slate-700",
} as const;

export function LogoBadge({ variant = "adaptive", priority = false }: LogoBadgeProps) {
  if (variant === "dark") {
    return (
      <div className={`${BADGE_BASE} ${SURFACE_CLASS.dark}`}>
        <Image
          src="/logo-mark-dark.png"
          alt="Botify Agents"
          width={36}
          height={36}
          priority={priority}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`${BADGE_BASE} ${SURFACE_CLASS.adaptive}`}>
      <Image
        src="/logo-mark.png"
        alt="Botify Agents"
        width={36}
        height={36}
        priority={priority}
        className="h-full w-full object-contain dark:hidden"
      />
      <Image
        src="/logo-mark-dark.png"
        alt=""
        aria-hidden="true"
        width={36}
        height={36}
        priority={priority}
        className="hidden h-full w-full object-contain dark:block"
      />
    </div>
  );
}
