import React, { useCallback, useEffect, useRef, useState } from "react";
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

    // Track character count internally to support both controlled and uncontrolled modes
    const [currentLength, setCurrentLength] = useState<number>(() => {
      if (typeof value === "string") return value.length;
      return 0;
    });

    // Keep count in sync when controlled value changes
    useEffect(() => {
      if (typeof value === "string") {
        setCurrentLength(value.length);
      }
    }, [value]);

    // Initialize count from DOM for uncontrolled mode
    useEffect(() => {
      if (typeof value === "undefined" && internalRef.current) {
        setCurrentLength(internalRef.current.value.length);
      }
    }, []);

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
      setCurrentLength(e.target.value.length);
      onChange?.(e);
      adjustHeight();
    };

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
