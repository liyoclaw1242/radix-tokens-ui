import React from "react";
import { cn } from "@/lib/utils";
import styles from "./card.module.css";

/* ── Card ── */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, ...props }, ref) => (
    <div className={cn(styles.card, className)} ref={ref} {...props} />
  )
);
Card.displayName = "Card";

/* ── CardHeader ── */
export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div className={cn(styles.header, className)} ref={ref} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

/* ── CardTitle ── */
export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3 className={cn(styles.title, className)} ref={ref} {...props} />
  )
);
CardTitle.displayName = "CardTitle";

/* ── CardDescription ── */
export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => (
    <p className={cn(styles.description, className)} ref={ref} {...props} />
  )
);
CardDescription.displayName = "CardDescription";

/* ── CardContent ── */
export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div className={cn(styles.content, className)} ref={ref} {...props} />
  )
);
CardContent.displayName = "CardContent";

/* ── CardFooter ── */
export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div className={cn(styles.footer, className)} ref={ref} {...props} />
  )
);
CardFooter.displayName = "CardFooter";
