import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({
  as: Tag = "div",
  className,
  hover = true,
  children,
}: {
  as?: ElementType;
  className?: string;
  hover?: boolean;
  children: ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "border-line bg-card rounded-[20px] border transition-[transform,border-color,background-color] duration-300",
        hover && "hover:border-g hover:-translate-y-1",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
