import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { School, SearchIcon } from 'lucide-react';

import HamburgerButton from './hamburger-button';
import LanguageChangerMenu from './language-changer-menu';
import NotificationMenu from './notification-menu';
import ThemeToggleButton from './theme-toggle-button';
import UserMenu from './user-menu';
import { Input } from '@/components/ui/input';
import { Popover, PopoverTrigger } from '@/components/ui/popover';

export default function AppHeader() {
  const id = useId();
  const { t } = useTranslation();

  return (
    <header className="border-b px-4 md:px-6">
      <div className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <HamburgerButton />
            </PopoverTrigger>
          </Popover>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-primary flex items-center gap-x-2 hover:text-primary/90"
            >
              <School />
              <p className="font-medium">{t('app.brand')}</p>
            </a>
          </div>
        </div>
        <div className="relative flex-1 max-w-[clamp(150px,35vw,500px)] max-sm:max-w-[55%]">
          <Input
            id={id}
            boxSize="lg"
            placeholder={t('app.searchPlaceholder')}
            type="search"
            prefixIcon={SearchIcon}
          />
        </div>
        <div className="flex items-center justify-end gap-4">
          <div className="flex items-center gap-2 max-sm:hidden">
            <ThemeToggleButton />
            <LanguageChangerMenu />
            <NotificationMenu />
          </div>
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
