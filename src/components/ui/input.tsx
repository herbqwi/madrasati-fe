import * as React from 'react';
import { useEffect, useRef, useState } from 'react';

import type { BaseIconProps } from '@/@types/lucide-icons';
import { cn } from '@/lib/utils';
import { type VariantProps, cva } from 'class-variance-authority';

import { Button } from './button';
import { IconButton } from './icon-button';

const inputVariants = cva(
  'relative flex w-full min-w-0 items-center justify-start gap-2 overflow-hidden rounded-md border border-input bg-transparent text-sm transition-all duration-200 has-disabled:pointer-events-none has-disabled:opacity-50 hover:border-secondary-border focus-within:border-secondary-border hover:bg-selection-background focus-within:!bg-transparent aria-[invalid=true]:border-destructive aria-[invalid=true]:hover:border-destructive aria-[invalid=true]:focus-within:border-destructive aria-[invalid=true]:hover:bg-transparent aria-[invalid=true]:focus-within:bg-transparent aria-[invalid=true]:[&_[data-slot=input]]:text-destructive',
  {
    variants: {
      boxSize: {
        sm: 'h-9 px-3 text-xs',
        default: 'h-11 px-4',
        lg: 'h-12 px-4',
        xl: 'h-14 px-5 text-base',
        xxl: 'h-16 px-5 text-lg',
        icon: 'size-10'
      }
    },
    defaultVariants: {
      boxSize: 'default'
    }
  }
);

interface InputProps
  extends React.ComponentProps<'input'>,
    VariantProps<typeof inputVariants> {
  icon?: React.ComponentType<BaseIconProps>;
  onIconClick?: () => void;
  iconAriaLabel?: string;
  suffixIcon?: React.ComponentType<BaseIconProps>;
  onSuffixClick?: () => void;
  suffixAriaLabel?: string;
  forceRtl?: boolean;
  prefixIcon?: React.ComponentType<BaseIconProps>;
  onPrefixClick?: () => void;
  prefixAriaLabel?: string;
}

function Input(props: InputProps) {
  const ref = useRef<HTMLInputElement>(null);
  const ariaInvalid =
    (props as unknown as { 'aria-invalid'?: boolean })['aria-invalid'] === true;
  const Icon = (props.icon ?? props.prefixIcon) as
    | React.ComponentType<BaseIconProps>
    | undefined;
  const SuffixIcon = props.suffixIcon;
  const propValue = (props as unknown as { value?: string | number })?.value;
  const propDefaultValue = (
    props as unknown as { defaultValue?: string | number }
  )?.defaultValue;
  const [hasValue, setHasValue] = useState(
    Boolean(propValue ?? propDefaultValue)
  );

  useEffect(() => {
    setHasValue(Boolean(propValue ?? propDefaultValue));
  }, [propValue, propDefaultValue]);

  const getInputProps = () => {
    const inputProps = { ...props };
    delete inputProps.className;
    delete inputProps.boxSize;
    delete inputProps.icon;
    delete inputProps.onIconClick;
    delete inputProps.iconAriaLabel;
    delete inputProps.suffixIcon;
    delete inputProps.onSuffixClick;
    delete inputProps.suffixAriaLabel;
    delete inputProps.forceRtl;
    delete (inputProps as Record<string, unknown>).id;
    delete (inputProps as Record<string, unknown>)['aria-invalid'];
    delete (inputProps as Record<string, unknown>)['aria-describedby'];
    delete (inputProps as Record<string, unknown>).prefixIcon;
    delete (inputProps as Record<string, unknown>).onPrefixClick;
    delete (inputProps as Record<string, unknown>).prefixAriaLabel;
    return inputProps;
  };

  const getDirection = () => {
    if (props.forceRtl) return 'rtl';
    return props.dir ?? 'auto';
  };

  return (
    <div
      className={cn(
        inputVariants({ boxSize: props.boxSize, className: props.className })
      )}
      id={props.id}
      aria-invalid={
        (props as unknown as { 'aria-invalid'?: boolean })['aria-invalid']
      }
      aria-describedby={
        (props as unknown as { 'aria-describedby'?: string })[
          'aria-describedby'
        ]
      }
      onClick={() => ref.current?.focus()}
    >
      {Icon &&
        (props.onIconClick ? (
          <button
            type="button"
            aria-label={props.iconAriaLabel}
            onClick={props.onIconClick}
            className="grid place-items-center"
          >
            <Icon
              className={cn(
                'size-4 shrink-0 z-0',
                ariaInvalid
                  ? 'text-destructive'
                  : hasValue
                    ? 'text-primary'
                    : 'text-muted-foreground/70'
              )}
              strokeWidth={1.5}
            />
          </button>
        ) : (
          <Icon
            className={cn(
              'size-4 shrink-0 z-0',
              ariaInvalid
                ? 'text-destructive'
                : hasValue
                  ? 'text-primary'
                  : 'text-muted-foreground/70'
            )}
            strokeWidth={1.5}
          />
        ))}
      <input
        ref={ref}
        className="flex-1 h-full w-full bg-transparent px-0 py-0 !outline-none !border-none !ring-0 !shadow-none focus:!outline-none focus:!border-none focus:!ring-0 focus:!shadow-none focus-visible:!outline-none placeholder:text-muted-foreground/70"
        type={props.type ?? 'text'}
        dir={getDirection()}
        data-slot="input"
        onChange={(e) => {
          setHasValue(
            e.currentTarget.value !== '' && e.currentTarget.value != null
          );
          const ogOnChange = (
            props as unknown as {
              onChange?: React.ChangeEventHandler<HTMLInputElement>;
            }
          ).onChange;
          if (ogOnChange) ogOnChange(e);
        }}
        {...getInputProps()}
      />
      {SuffixIcon &&
        (props.onSuffixClick ? (
          <IconButton
            type="button"
            aria-label={props.suffixAriaLabel}
            onClick={props.onSuffixClick}
            className="grid place-items-center size-4"
          >
            <SuffixIcon
              className="size-4 shrink-0 text-muted-foreground/80  z-0"
              strokeWidth={1.5}
            />
          </IconButton>
        ) : (
          <SuffixIcon
            className="size-4 shrink-0 text-muted-foreground/80  z-0"
            strokeWidth={1.5}
          />
        ))}
    </div>
  );
}

export { Input };
