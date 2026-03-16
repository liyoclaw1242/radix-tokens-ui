import React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { cn } from "@/lib/utils";
import styles from "./checkbox.module.css";

export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  label?: string;
}

export const Checkbox = React.forwardRef<
  React.ComponentRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, label, disabled, ...props }, ref) => {
  return (
    <div className={styles.wrapper}>
      <CheckboxPrimitive.Root
        className={cn(styles.root, className)}
        ref={ref}
        disabled={disabled}
        data-disabled={disabled || undefined}
        {...props}
      >
        <CheckboxPrimitive.Indicator className={styles.indicator}>
          {props.checked === "indeterminate" ? (
            <svg width="10" height="2" viewBox="0 0 10 2" fill="none">
              <rect width="10" height="2" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path
                d="M1 4L3.5 6.5L9 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label && (
        <span className={styles.label} data-disabled={disabled || undefined}>
          {label}
        </span>
      )}
    </div>
  );
});
Checkbox.displayName = "Checkbox";
