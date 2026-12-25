import type { ElementType, ReactNode } from "react";
import { tones, type Tone } from "../data/tones";

type Props = {
  children: ReactNode;
  tone?: Tone;
  as?: ElementType;
  className?: string;
  /** slowly shift the gradient */
  animated?: boolean;
  id?: string;
};

export default function GradientHeading({ children, tone = "sunset", as: Tag = "h2", className = "", animated, id }: Props) {
  return (
    <Tag
      id={id}
      className={`inline-block font-display font-black tracking-tight bg-clip-text text-transparent ${tones[tone].gradient} ${
        animated ? "bg-[length:200%_200%] animate-gradient-x" : ""
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
