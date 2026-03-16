import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import styles from "./input.module.css";

const inputVariants = cva(styles.wrapper, {
  variants: {
    size: {
      sm: styles.sizeSm,
      md: styles.sizeMd,
      lg: styles.sizeLg,
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix">,
    VariantProps<typeof inputVariants> {
  state?: "default" | "error" | "success";
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, size, state = "default", prefix, suffix, disabled, ...props }, ref) => {
    return (
      <div
        className={cn(inputVariants({ size }), className)}
        data-disabled={disabled || undefined}
        data-state={state !== "default" ? state : undefined}
      >
        {prefix && <span className={styles.prefix}>{prefix}</span>}
        <input
          className={styles.input}
          ref={ref}
          disabled={disabled}
          {...props}
        />
        {suffix && <span className={styles.suffix}>{suffix}</span>}
      </div>
    );
  }
);
Input.displayName = "Input";
