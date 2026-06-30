import clsx from "clsx";
import Image from "next/image";
import Label from "@/components/label";

export function GridTileImage({
  isInteractive = true,
  active,
  label,
  ...props
}: {
  isInteractive?: boolean;
  active?: boolean;
  label?: {
    title: string;
    price: string;
    position?: "bottom" | "center";
    stock: number;
    category?: string;
  };
} & React.ComponentProps<typeof Image>) {
  return (
    <div
      className={clsx(
        "group flex h-full w-full items-center justify-center overflow-hidden rounded-lg border bg-white hover:border-blue-600 dark:bg-black",
        {
          relative: label,
          "border-2 border-blue-600": active,
          "border-neutral-200 dark:border-neutral-800": !active,
        }
      )}
    >
      {props.src ? (
        <Image
          className={clsx("relative h-full w-full object-contain", {
            "transition duration-300 ease-in-out group-hover:scale-105": isInteractive,
          })}
          {...props}
          alt={props.alt ?? ""}
        />
      ) : null}
      {label?.category ? (
        <span
          className={clsx(
            'absolute right-2 top-2 z-20 rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white',
            {
              'bg-pink-600': label.category.toLowerCase() === 'labios',
              'bg-emerald-600': label.category.toLowerCase() === 'skincare',
              'bg-violet-600': label.category.toLowerCase() === 'ojos/cejas',
              'bg-amber-600': label.category.toLowerCase() === 'rostro',
              'bg-slate-600': label.category.toLowerCase() === 'artículos',
              'bg-blue-600': !['labios', 'skincare', 'ojos/cejas', 'rostro', 'artículos'].includes(label.category.toLowerCase()),
            }
          )}
        >
          {label.category}
        </span>
      ) : null}
      {label ? <Label title={label.title} price={label.price} position={label.position} stock={label.stock} /> : null}
    </div>
  );
}
