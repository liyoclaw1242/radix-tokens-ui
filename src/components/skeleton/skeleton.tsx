import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import styles from "./skeleton.module.css";

const skeletonVariants = cva(styles.base, {
  variants: {
    variant: {
      rectangle: styles.rectangle,
      circle: styles.circle,
    },
  },
  defaultVariants: {
    variant: "rectangle",
  },
});

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant, style, ...props }, ref) => (
    <div
      className={cn(skeletonVariants({ variant }), className)}
      ref={ref}
      style={style}
      {...props}
    />
  )
);
Skeleton.displayName = "Skeleton";

export { Skeleton, skeletonVariants };
