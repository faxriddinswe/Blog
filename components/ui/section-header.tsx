import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function Outline({ children }: { children: ReactNode }) {
  return <span className="outline-text">{children}</span>;
}

type Props = {
  index: string; // "01"
  label: string;
  a: string;
  o?: string;
  b?: string;
  sub?: string;
  id?: string;
  action?: ReactNode;
};

export function SectionHeader({ index, label, a, o, b, sub, id, action }: Props) {
  return (
    <header className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
      <Reveal className="max-w-3xl">
        <p className="label-mono mb-5">
          {index} {"//"} {label}
        </p>
        <h2 id={id} className="h2-display">
          {a}
          {o ? <Outline>{o}</Outline> : null}
          {b}
        </h2>
        {sub ? (
          <p className="text-mute mt-5 max-w-2xl text-base md:text-lg">{sub}</p>
        ) : null}
      </Reveal>
      {action ? <Reveal>{action}</Reveal> : null}
    </header>
  );
}
