import React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";
import styles from "./switch.module.css";

export interface SwitchProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  label?: string;
}

export const Switch = React.forwardRef<
  React.ComponentRef<typeof SwitchPrimitive.Root>,
  SwitchProps
>(({ className, label, disabled, ...props }, ref) => {
  return (
    <div className={styles.wrapper}>
      <SwitchPrimitive.Root
        className={cn(styles.root, className)}
        ref={ref}
        disabled={disabled}
        data-disabled={disabled || undefined}
        {...props}
      >
        <SwitchPrimitive.Thumb className={styles.thumb} />
      </SwitchPrimitive.Root>
      {label && (
        <span className={styles.label} data-disabled={disabled || undefined}>
          {label}
        </span>
      )}
    </div>
  );
});
Switch.displayName = "Switch";
