import React, { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import styles from "./textarea.module.css";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  autoResize?: boolean;
  maxLength?: number;
  showCount?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, autoResize = false, maxLength, showCount = false, disabled, value, onChange, ...props }, ref) => {
    const internalRef = useRef<HTMLTextAreaElement | null>(null);

    const setRefs = useCallback(
      (node: HTMLTextAreaElement | null) => {
        internalRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current = node;
      },
      [ref]
    );

    const adjustHeight = useCallback(() => {
      const el = internalRef.current;
      if (el && autoResize) {
        el.style.height = "auto";
        el.style.height = `${el.scrollHeight}px`;
      }
    }, [autoResize]);

    useEffect(() => {
      adjustHeight();
    }, [adjustHeight, value]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange?.(e);
      adjustHeight();
    };

    const currentLength = typeof value === "string" ? value.length : 0;

    return (
      <div className={styles.wrapper}>
        <textarea
          className={cn(styles.textarea, autoResize && styles.autoResize, className)}
          ref={setRefs}
          data-disabled={disabled || undefined}
          disabled={disabled}
          maxLength={maxLength}
          value={value}
          onChange={handleChange}
          {...props}
        />
        {showCount && (
          <span
            className={cn(
              styles.count,
              maxLength !== undefined && currentLength > maxLength && styles.countOver
            )}
          >
            {currentLength}{maxLength ? ` / ${maxLength}` : ""}
          </span>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
