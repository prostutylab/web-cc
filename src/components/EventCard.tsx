import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Badge, { type BadgeVariant } from "@/components/ui/Badge";

// Card for one event. Every card has the same image shape (16:9), a title and
// description cut to two lines, and the link row at the bottom, so cards in a
// grid always line up. The whole card is one link.
const EventCard = ({
  src,
  href = "/events",
  description,
  title,
  statusLabel,
  statusVariant = "neutral",
  dates,
  priority = false,
}: {
  src: string;
  href: string;
  description: string;
  title: string;
  // Status badge over the image, only when real data supports one
  statusLabel?: string;
  statusVariant?: BadgeVariant;
  // Plain-text date range, only when the dates are known
  dates?: string | null;
  priority?: boolean;
}) => {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-[var(--shadow-sm)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-subtle">
        <Image
          src={src}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {statusLabel && (
          <Badge variant={statusVariant} className="absolute left-3 top-3 bg-white shadow-sm">
            {statusLabel}
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="heading-4 line-clamp-2">{title}</h3>
        {dates && <p className="mt-1 text-sm font-medium text-muted">{dates}</p>}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-body">
          {description}
        </p>
        <span className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-sm font-semibold text-primary">
          View event
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
};

export default EventCard;
