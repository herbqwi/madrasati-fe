'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';
import * as SeparatorPrimitive from '@radix-ui/react-separator';

interface SeparatorProps
  extends React.ComponentProps<typeof SeparatorPrimitive.Root> {
  label?: string;
}

function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  label,
  ...props
}: SeparatorProps) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        'relative bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px',
        className
      )}
      {...props}
    >
      {label && (
        <p className="absolute inset-x-0 -top-2 mx-auto inline-block w-fit rounded-full border border-black/10 px-2 text-xs bg-background text-muted-foreground">
          {label}
        </p>
      )}
    </SeparatorPrimitive.Root>
  );
}

export { Separator };
