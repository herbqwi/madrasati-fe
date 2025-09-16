import * as React from 'react';

import { cn } from '@/lib/utils';
import { type VariantProps, cva } from 'class-variance-authority';
import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from 'lucide-react';
import { IconButton } from './icon-button';
import { useTranslation } from 'react-i18next';

const alertVariants = cva(
  'relative w-full rounded-lg border px-4 py-2 text-[15px]',
  {
    variants: {
      variant: {
        default: 'bg-card text-card-foreground',
        success:
          'text-state-success bg-state-success-bg border-state-success-border *:data-[slot=alert-description]:text-state-success/90',
        warning:
          'text-state-warning bg-state-warning-bg border-state-warning-border *:data-[slot=alert-description]:text-state-warning/90',
        error:
          'text-state-error bg-state-error-bg border-state-error-border *:data-[slot=alert-description]:text-state-error/90'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
);

function Alert(
  props: React.ComponentProps<'div'> &
    VariantProps<typeof alertVariants> & {
      closable?: boolean;
      prefixIcon?: React.ReactNode;
      onClose?: () => void;
    }
) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = React.useState(true);
  if (!isOpen) return null;

  const getDivProps = () => {
    const divProps = { ...props } as Record<string, unknown>;
    delete divProps.className;
    delete divProps.variant;
    delete divProps.closable;
    delete divProps.prefixIcon;
    delete divProps.onClose;
    delete divProps.children;
    return divProps as React.ComponentProps<'div'>;
  };

  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(
        alertVariants({ variant: props.variant }),
        props.className
      )}
      {...getDivProps()}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-5 [&>svg]:row-span-2 [&>svg]:self-center [&>svg]:text-current">
          {props.prefixIcon ??
            (props.variant === 'success' ? (
              <CheckCircle />
            ) : props.variant === 'warning' ? (
              <AlertTriangle />
            ) : props.variant === 'error' ? (
              <AlertCircle />
            ) : (
              <Info />
            ))}
          {props.children}
        </div>
        {props.closable ? (
          <IconButton aria-label={t('common.a11y.close')} onClick={() => { setIsOpen(false); props.onClose?.(); }}>
            <X className="size-4" />
          </IconButton>
        ) : null}
      </div>
    </div>
  );
}

function AlertTitle(props: React.ComponentProps<'div'>) {
  const titleProps = { ...props } as Record<string, unknown>;
  delete titleProps.className;
  return (
    <div
      data-slot="alert-title"
      className={cn(
        'col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight',
        props.className
      )}
      {...(titleProps as React.ComponentProps<'div'>)}
    />
  );
}

function AlertDescription(props: React.ComponentProps<'div'>) {
  const descProps = { ...props } as Record<string, unknown>;
  delete descProps.className;
  return (
    <div
      data-slot="alert-description"
      className={cn(
        'text-muted-foreground col-start-2 grid justify-items-start gap-1 [&_p]:leading-relaxed',
        props.className
      )}
      {...(descProps as React.ComponentProps<'div'>)}
    />
  );
}

export { Alert, AlertTitle, AlertDescription };
