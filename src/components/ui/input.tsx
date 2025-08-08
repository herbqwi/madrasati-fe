import * as React from 'react';
import { useRef } from 'react';

import type { BaseIconProps } from '@/@types/lucide-icons';
import { cn } from '@/lib/utils';
import { type VariantProps, cva } from 'class-variance-authority';

const inputVariants = cva(
  'justify-start items-center gap-x-2 overflow-hidden border-input flex w-full min-w-0 rounded-md border text-sm shadow-xs transition-[color,box-shadow] has-disabled:opacity-60 has-disabled:pointer-events-none focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px] active:border-ring active:ring-ring/50 active:ring-[3px]',
  {
    variants: {
      boxSize: {
        default: 'h-9 px-4',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-9 px-3',
        xl: 'h-10 px-3',
        icon: 'size-9'
      }
    },
    defaultVariants: {
      boxSize: 'default'
    }
  }
);

type InputProps = React.ComponentProps<'input'> &
  VariantProps<typeof inputVariants> & {
    prefixIcon?: React.ComponentType<BaseIconProps>;
    suffixIcon?: React.ComponentType<BaseIconProps>;
  };

function Input({
  className,
  type,
  boxSize,
  prefixIcon: PrefixIcon,
  suffixIcon: SuffixIcon,
  ...props
}: InputProps) {
  const ref = useRef<HTMLInputElement>(null);

  return (
    <div
      className={cn(inputVariants({ boxSize, className }))}
      onClick={() => ref.current?.focus()}
    >
      {PrefixIcon && (
        <PrefixIcon
          className="shrink-0 text-muted-foreground/80 size-4 z-0"
          strokeWidth={1.5}
        />
      )}
      <input
        ref={ref}
        className="w-full placeholder:text-muted-foreground/70 bg-transparent outline-none h-full py-2"
        type={type}
        data-slot="input"
        {...props}
      />
      {SuffixIcon && (
        <SuffixIcon
          className="shrink-0 text-muted-foreground/80 size-4 z-0"
          strokeWidth={1.5}
        />
      )}
    </div>
  );
}

export { Input };
