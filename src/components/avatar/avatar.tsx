import React, { useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import styles from "./avatar.module.css";

const avatarVariants = cva(styles.base, {
  variants: {
    size: {
      sm: styles.sizeSm,
      md: styles.sizeMd,
      lg: styles.sizeLg,
      xl: styles.sizeXl,
    },
  },
  defaultVariants: {
    size: "md",
  },
});

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export interface AvatarProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarVariants> {
  src?: string;
  alt?: string;
  name?: string;
  fallback?: React.ReactNode;
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, size, src, alt, name, fallback, ...props }, ref) => {
    const [imgError, setImgError] = useState(false);
    const showImage = src && !imgError;

    return (
      <span
        className={cn(avatarVariants({ size }), className)}
        ref={ref}
        {...props}
      >
        {showImage ? (
          <img
            className={styles.image}
            src={src}
            alt={alt || name || "avatar"}
            onError={() => setImgError(true)}
          />
        ) : (
          <span className={styles.fallback}>
            {fallback || (name ? getInitials(name) : "?")}
          </span>
        )}
      </span>
    );
  }
);
Avatar.displayName = "Avatar";
