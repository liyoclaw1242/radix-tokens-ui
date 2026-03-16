import React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@/lib/utils";
import styles from "./radio.module.css";

export interface RadioGroupProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root> {}

export const RadioGroup = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive.Root>,
  RadioGroupProps
>(({ className, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Root
      className={cn(styles.group, className)}
      ref={ref}
      {...props}
    />
  );
});
RadioGroup.displayName = "RadioGroup";

export interface RadioGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> {
  label?: string;
}

export const RadioGroupItem = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(({ className, label, disabled, ...props }, ref) => {
  return (
    <div className={styles.item}>
      <RadioGroupPrimitive.Item
        className={cn(styles.root, className)}
        ref={ref}
        disabled={disabled}
        data-disabled={disabled || undefined}
        {...props}
      >
        <RadioGroupPrimitive.Indicator className={styles.indicator} />
      </RadioGroupPrimitive.Item>
      {label && (
        <span className={styles.label} data-disabled={disabled || undefined}>
          {label}
        </span>
      )}
    </div>
  );
});
RadioGroupItem.displayName = "RadioGroupItem";
