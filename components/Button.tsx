"use client";

import { forwardRef } from "react";
import LoadingSpinner from "./utils/LoadingSpinner";
import { ButtonType } from "./types/ButtonType";
import styles from "./Button.module.css";

const Button = forwardRef<HTMLButtonElement, ButtonType>(
  (
    {
      text,
      onClick,
      id,
      type,
      name,
      value,
      form,
      formAction,
      formMethod,
      formTarget,
      ariaLabel,
      loading = false,
      disabled,
      autoFocus,
      style,
      className,
      size = "md",
      variant = "primary",
      icon,
      iconPosition = "left",
      fullWidth = false,
      magic,
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

    const variantStyles = {
      primary:
        "bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500",
      secondary:
        "bg-gray-200 text-gray-900 hover:bg-gray-300 focus-visible:ring-gray-500",
      outline:
        "border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 focus-visible:ring-gray-500",
      ghost: "text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-500",
      destructive:
        "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500",
      custom: "",
    };

    const animationStyles = {
      none: "",
      pulse: "animate-pulse",
      bounce: "animate-bounce",
      spin: "animate-spin",
      ping: "animate-ping",
      wiggle: styles["animate-wiggle"],
      shake: styles["animate-shake"],
    };

    const buildCustomStyles = (): React.CSSProperties => {
      const styles: React.CSSProperties = {};

      if (magic?.color) {
        styles.backgroundColor = magic.color;
        styles.borderColor = magic.color;
      }

      if (magic?.textColor) {
        styles.color = magic.textColor;
      }

      if (magic?.size) {
        if (magic.size.height) styles.height = magic.size.height;
        if (magic.size.padding) styles.padding = magic.size.padding;
        if (magic.size.fontSize) styles.fontSize = magic.size.fontSize;
      }

      return { ...styles, ...magic?.styles };
    };

    const finalStyles = variant === "custom" ?
      { ...style, ...buildCustomStyles() } :
      { ...style, ...magic?.styles };

    const sizeStyles = {
      xs: "h-7 px-2 text-xs",
      sm: "h-8 px-3 text-sm",
      md: "h-9 px-4 text-sm",
      lg: "h-10 px-6 text-base",
      xl: "h-11 px-8 text-base",
    };

    const classes = [
      baseStyles,
      variantStyles[variant],
      variant !== "custom" ? sizeStyles[size] : "",
      animationStyles[magic?.animation || "none"],
      fullWidth ? "w-full" : "",
      className || ""
    ].join(" ").trim();

    return (
      <button
        ref={ref}
        id={id}
        type={type}
        name={name}
        value={value}
        form={form}
        formAction={formAction}
        formMethod={formMethod}
        formTarget={formTarget}
        aria-label={ariaLabel}
        onClick={onClick}
        disabled={disabled || loading}
        autoFocus={autoFocus}
        style={finalStyles}
        className={classes}
      >
        {loading && <LoadingSpinner />}
        {!loading && icon && iconPosition === "left" && icon}
        {text}
        {!loading && icon && iconPosition === "right" && icon}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
