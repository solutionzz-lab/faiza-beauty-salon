"use client";

import { cn } from "../../utils/cn";

export const Button = ({ children, className, onClick, type = "button" }: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}) => (
  <button
    type={type}
    onClick={onClick}
    className={cn(
      "px-6 py-2 rounded transition bg-champagne text-chocolate hover:bg-chocolate hover:text-ivory",
      className
    )}
  >
    {children}
  </button>
);

