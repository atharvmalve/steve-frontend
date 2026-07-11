"use client";

import * as React from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
  showStrength?: boolean;
}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ id, label, error, showStrength = false, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const [isCapsLockOn, setIsCapsLockOn] = React.useState(false);
    const [passwordValue, setPasswordValue] = React.useState("");

    const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.getModifierState("CapsLock")) {
        setIsCapsLockOn(true);
      } else {
        setIsCapsLockOn(false);
      }
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setPasswordValue(event.target.value);
      if (props.onChange) {
        props.onChange(event);
      }
    };

    const getStrength = (password: string) => {
      if (!password) return 0;
      let points = 0;
      if (password.length >= 8) points += 1;
      if (/[A-Z]/.test(password)) points += 1;
      if (/[0-9]/.test(password)) points += 1;
      if (/[^A-Za-z0-9]/.test(password)) points += 1;
      return points;
    };

    const strength = getStrength(passwordValue);

    return (
      <div className="space-y-1.5 relative w-full">
        <div className="flex items-center justify-between">
          <Label htmlFor={id} className="text-zinc-700 dark:text-zinc-300 font-medium text-xs tracking-wide uppercase">
            {label}
          </Label>
          {id === "login-password" && (
            <span className="text-xs text-neutral-400 select-none cursor-not-allowed hover:underline underline-offset-2">
              Forgot password?
            </span>
          )}
        </div>
        
        <div className="relative rounded-lg shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
            <Lock className="h-4 w-4 stroke-[1.75]" />
          </div>
          
          <Input
            id={id}
            type={showPassword ? "text" : "password"}
            className={`pl-9 pr-10 py-5 bg-white dark:bg-zinc-950 border transition-all text-sm rounded-lg focus-visible:ring-1 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-300 ${
              error 
                ? "border-red-500 focus-visible:ring-red-500" 
                : "border-neutral-200 dark:border-zinc-800"
            }`}
            ref={ref}
            onKeyDown={handleKeyDown}
            {...props}
            onChange={handleChange}
          />
          
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors focus:outline-none"
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 stroke-[1.75]" />
            ) : (
              <Eye className="h-4 w-4 stroke-[1.75]" />
            )}
          </button>
        </div>

        {isCapsLockOn && (
          <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium tracking-wide animate-fade-in">
            ⚠️ Caps Lock is active
          </p>
        )}

        {error && (
          <p className="text-xs text-red-500 font-medium tracking-normal mt-1">{error}</p>
        )}

        {showStrength && passwordValue.length > 0 && (
          <div className="space-y-1 pt-1.5">
            <div className="flex h-1 w-full gap-1 overflow-hidden rounded-full bg-neutral-100 dark:bg-zinc-800">
              <div
                className={`h-full transition-all duration-500 ${
                  strength <= 1 ? "bg-red-500 w-1/4" : strength === 2 ? "bg-amber-500 w-2/4" : strength === 3 ? "bg-blue-500 w-3/4" : "bg-emerald-500 w-full"
                }`}
              />
            </div>
            <div className="flex justify-between text-[10px] uppercase font-semibold tracking-wider text-neutral-400">
              <span>Security Level</span>
              <span className={strength <= 1 ? "text-red-500" : strength === 2 ? "text-amber-500" : strength === 3 ? "text-blue-500" : "text-emerald-500"}>
                {strength <= 1 ? "Weak" : strength === 2 ? "Fair" : strength === 3 ? "Good" : "Excellent"}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";