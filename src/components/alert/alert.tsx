import React from "react";
import { cn } from "@/lib/utils";
import styles from "./alert.module.css";

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  color?: "info" | "success" | "warning" | "error";
  icon?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  onClose?: () => void;
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, color = "info", icon, title, description, onClose, children, ...props }, ref) => (
    <div
      className={cn(styles.base, className)}
      ref={ref}
      role="alert"
      data-color={color}
      {...props}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      <div className={styles.body}>
        {title && <div className={styles.title}>{title}</div>}
        {description && <div className={styles.description}>{description}</div>}
        {children}
      </div>
      {onClose && (
        <button className={styles.close} onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
);
Alert.displayName = "Alert";

export { Alert };
