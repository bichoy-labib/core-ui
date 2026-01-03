import { ReactNode } from "react";

export interface ButtonType {
  text: string;
  // Global Attributes
  id?: string;
  title?: string;
  onClick?: () => void;
  type?: "submit" | "reset" | "button";

  // Form-specific Attributes
  form?: string;
  name?: string;
  value?: string;
  ariaLabel?: string;
  formAction?: string;
  formMethod?: string;
  formTarget?: "_self" | "_blank" | "_parent" | "_top" | string;

  // Status Attributes
  disabled?: boolean;
  autoFocus?: boolean;
  loading?: boolean;

  // Styling Attributes
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  style?: React.CSSProperties;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  fullWidth?: boolean;
}
