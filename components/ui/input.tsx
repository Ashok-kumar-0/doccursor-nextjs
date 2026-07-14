"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Eye, EyeOff, Search, X } from "lucide-react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  errorMessage?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", error, errorMessage, leftIcon, rightIcon, ...props }, ref) => {
    return (
      <div className="flex w-full flex-col gap-1.5">
        <div
          className={cn(
            "ds-input flex w-full items-center gap-2 px-3.5 text-[0.9375rem] transition-colors",
            error && "border-danger ring-2 ring-danger/15",
            className
          )}
        >
          {leftIcon ? <span className="text-text-muted [&_svg]:h-[18px] [&_svg]:w-[18px]">{leftIcon}</span> : null}
          <input
            ref={ref}
            type={type}
            className="h-full w-full bg-transparent py-3 text-text-primary placeholder:text-text-muted focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            {...props}
          />
          {rightIcon ? <span className="text-text-muted [&_svg]:h-[18px] [&_svg]:w-[18px]">{rightIcon}</span> : null}
        </div>
        {error && errorMessage ? <p className="text-xs text-danger">{errorMessage}</p> : null}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  errorMessage?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, errorMessage, ...props }, ref) => {
    return (
      <div className="flex w-full flex-col gap-1.5">
        <textarea
          ref={ref}
          className={cn(
            "ds-input min-h-[96px] w-full resize-none px-3.5 py-3 text-[0.9375rem] placeholder:text-text-muted",
            error && "border-danger ring-2 ring-danger/15",
            className
          )}
          {...props}
        />
        {error && errorMessage ? <p className="text-xs text-danger">{errorMessage}</p> : null}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export interface SearchInputProps extends Omit<InputProps, "leftIcon" | "type"> {
  onClear?: () => void;
  showClear?: boolean;
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, onClear, showClear = true, value, ...props }, ref) => {
    const hasValue = Boolean(value && String(value).length > 0);
    return (
      <div className="relative w-full">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-text-muted" />
        <input
          ref={ref}
          type="search"
          value={value}
          className={cn(
            "ds-input h-11 w-full bg-surface-subtle pl-11 pr-11 text-[0.9375rem] placeholder:text-text-muted [&::-webkit-search-cancel-button]:appearance-none",
            className
          )}
          {...props}
        />
        {showClear && hasValue && onClear ? (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-border text-text-muted hover:bg-border-strong"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>
    );
  }
);
SearchInput.displayName = "SearchInput";

export interface PasswordInputProps extends Omit<InputProps, "type"> {}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(({ className, ...props }, ref) => {
  const [visible, setVisible] = React.useState(false);
  return (
    <div className="relative w-full">
      <Input
        ref={ref}
        type={visible ? "text" : "password"}
        className={cn("pr-11", className)}
        rightIcon={
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-surface-subtle"
            aria-label={visible ? "Hide password" : "Show password"}
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        }
        {...props}
      />
    </div>
  );
});
PasswordInput.displayName = "PasswordInput";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  errorMessage?: string;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, errorMessage, children, ...props }, ref) => {
    return (
      <div className="flex w-full flex-col gap-1.5">
        <select
          ref={ref}
          className={cn("ds-input h-11 w-full px-3.5 text-[0.9375rem]", error && "border-danger ring-2 ring-danger/15", className)}
          {...props}
        >
          {children}
        </select>
        {error && errorMessage ? <p className="text-xs text-danger">{errorMessage}</p> : null}
      </div>
    );
  }
);
Select.displayName = "Select";

export interface OtpInputProps {
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function OtpInput({ length = 6, value = "", onChange, className }: OtpInputProps) {
  const inputsRef = React.useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, digit: string) => {
    if (!/^\d*$/.test(digit)) return;
    const chars = value.split("");
    chars[index] = digit.slice(-1);
    const next = chars.join("").slice(0, length);
    onChange?.(next);
    if (digit && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !value[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el) => { inputsRef.current[i] = el; }}
          value={value[i] || ""}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          maxLength={1}
          inputMode="numeric"
          className="ds-input h-12 w-11 text-center text-lg font-semibold"
          aria-label={`Digit ${i + 1}`}
        />
      ))}
    </div>
  );
}

export { Input, Textarea, SearchInput, PasswordInput, Select };
