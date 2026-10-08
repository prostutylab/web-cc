import { cn } from "@/lib/cn";

const widths = {
  // Matches --container-max (1280px) with side padding from .container-content
  default: "",
  // Reading width for long text and forms
  narrow: "max-w-3xl",
  medium: "max-w-5xl",
};

export default function Container({
  size = "default",
  as: Tag = "div",
  className,
  children,
}: {
  size?: keyof typeof widths;
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag className={cn("container-content", widths[size], className)}>
      {children}
    </Tag>
  );
}
