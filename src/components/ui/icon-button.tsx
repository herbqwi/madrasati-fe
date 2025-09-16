import * as React from 'react';

import { cn } from '@/lib/utils';

type IconButtonProps = React.ComponentProps<'button'> & {
  size?: 'sm' | 'md' | 'lg';
};

function IconButton(props: IconButtonProps) {
  const getButtonProps = () => {
    const buttonProps = { ...props } as Record<string, unknown>;
    delete buttonProps.className;
    delete buttonProps.size;
    delete buttonProps.children;
    return buttonProps as React.ComponentProps<'button'>;
  };

  const getSizeClass = () => {
    if (props.size === 'sm') return 'size-6';
    if (props.size === 'lg') return 'size-9';
    return 'size-7';
  };

  return (
    <button
      data-slot="icon-button"
      className={cn(
        'inline-flex cursor-pointer items-center justify-center rounded-md outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px] transition-colors [&_svg]:transition-colors [&_svg]:duration-200 bg-transparent',
        '[&_svg]:text-muted-foreground hover:[&_svg]:text-foreground focus-visible:[&_svg]:text-foreground',
        getSizeClass(),
        props.className
      )}
      {...getButtonProps()}
    >
      {props.children}
    </button>
  );
}

export { IconButton };


