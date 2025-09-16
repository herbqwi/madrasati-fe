import React from 'react';

import { MoonIcon, SunIcon } from 'lucide-react';
import { useTheme } from 'next-themes';

import {
  type AnimationStart,
  type AnimationVariant,
  createAnimation
} from '../../ui/theme-animations';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

interface ThemeToggleAnimationProps {
  variant?: AnimationVariant;
  start?: AnimationStart;
  showLabel?: boolean;
  url?: string;
}

export default function ThemeToggleButton({
  variant = 'circle-blur',
  start = 'top-left',
  showLabel = false,
  url = ''
}: ThemeToggleAnimationProps) {
  const { theme, setTheme } = useTheme();
  const { t } = useTranslation();
  const getStartForDir = React.useCallback(() => {
    if (typeof document === 'undefined') return start;
    const dir = document.documentElement.dir || 'ltr';
    return start === 'top-left' ? (dir === 'ltr' ? 'top-right' : 'top-left') : start;
  }, [start]);

  const styleId = 'theme-transition-styles';

  const updateStyles = React.useCallback((css: string, name: string) => {
    if (typeof window === 'undefined') return;

    let styleElement = document.getElementById(styleId) as HTMLStyleElement;

    console.log('style ELement', styleElement);
    console.log('name', name);

    if (!styleElement) {
      styleElement = document.createElement('style');
      styleElement.id = styleId;
      document.head.appendChild(styleElement);
    }

    styleElement.textContent = css;

    console.log('content updated');
  }, []);

  const toggleTheme = React.useCallback(() => {
    const animation = createAnimation(variant, getStartForDir(), url);

    updateStyles(animation.css, animation.name);

    if (typeof window === 'undefined') return;

    const switchTheme = () => {
      setTheme(theme === 'light' ? 'dark' : 'light');
    };

    if (!document.startViewTransition) {
      switchTheme();
      return;
    }

    document.startViewTransition(switchTheme);
  }, [theme, setTheme, getStartForDir, variant, url]);

  return (
    <Button
      onClick={toggleTheme}
      variant="ghost"
      size="icon"
      className="text-muted-foreground relative size-8 rounded-full shadow-none"
      name={t('ui.theme.toggleButtonName')}
    >
      <SunIcon className="size-[16px] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <MoonIcon className="absolute size-[16px] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">{t('ui.theme.toggleSr')}</span>
      {showLabel && (
        <>
          <span className="hidden group-hover:block border rounded-full px-2 absolute -top-10">
            {' '}
            variant = {variant}
          </span>
          <span className="hidden group-hover:block border rounded-full px-2 absolute -bottom-10">
            {' '}
            start = {getStartForDir()}
          </span>
        </>
      )}
    </Button>
  );
}
