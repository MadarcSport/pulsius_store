import type { ComponentPropsWithoutRef } from "react";
import "./button.css";

type ButtonProps = ComponentPropsWithoutRef<"button">;

export default function Button({
  children = "Add to cart",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={["wooden-cart-button", className].filter(Boolean).join(" ")}
    >
      <span className="wooden-cart-button__icon" aria-hidden="true" />
      <span className="wooden-cart-button__text">{children}</span>
    </button>
  );
}
