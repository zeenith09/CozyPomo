import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/cx";
import "./Button.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "solid";
  /** Square, icon-only button. */
  icon?: boolean;
  /** Draws a ring while `aria-pressed` is true. */
  choice?: boolean;
};

export function Button({ variant = "default", icon, choice, className, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={cx(
        "btn",
        variant === "solid" && "btn--solid",
        icon && "btn--icon",
        choice && "btn--choice",
        className,
      )}
      {...rest}
    />
  );
}
