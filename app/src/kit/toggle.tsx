import * as React from 'react';
import { cn } from '@/utils/cn';

export interface ToggleProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  id?: string;
}

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ checked = false, onCheckedChange, disabled = false, className, id, ...props }, ref) => {
    return (
      <button
        type="button"
        ref={ref}
        id={id}
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => {
          if (!disabled && onCheckedChange) {
            onCheckedChange(!checked);
          }
        }}
        className={cn(
          'relative inline-flex h-6 w-10 shrink-0 items-center rounded-full border-[1.5px] transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          checked ? 'bg-primary border-primary' : 'bg-muted border-input',
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
          className,
        )}
        {...props}
      >
        <span
          className={cn(
            'pointer-events-none block size-[17px] rounded-full shadow-sm transition-transform',
            checked
              ? 'translate-x-[18px] bg-primary-foreground'
              : 'translate-x-[2px] bg-muted-foreground',
          )}
        />
      </button>
    );
  },
);
Toggle.displayName = 'Toggle';

export { Toggle };
