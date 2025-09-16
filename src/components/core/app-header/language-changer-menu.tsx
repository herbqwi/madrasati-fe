import { CheckIcon, Languages } from 'lucide-react';
import ReactCountryFlag from 'react-country-flag';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

const languages = [
  { code: 'ar', nameKey: 'languages.ar', countryCode: 'SA' },
  { code: 'en', nameKey: 'languages.en', countryCode: 'US' }
];

export default function LanguageChangerMenu({ iconSize = 16 }: { iconSize?: number }) {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language;

  function changeLang(lng: string) {
    i18n.changeLanguage(lng);
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          className="text-muted-foreground relative h-8 w-8 rounded-full shadow-none"
          aria-label={t('languages.' + currentLang)}
        >
          <Languages size={iconSize} aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="center" className="max-w-xs">
        <DropdownMenuGroup>
          {languages.map((lang) => (
            <DropdownMenuItem
              key={lang.code}
              onSelect={() => changeLang(lang.code)}
            >
              <div className="flex items-center gap-2 w-full">
                <ReactCountryFlag
                  countryCode={lang.countryCode}
                  svg
                  className="!h-4 !w-4 shrink-0 rounded-sm object-cover"
                  title={t(lang.nameKey)}
                />
                <span>{t(lang.nameKey)}</span>
                <span className="ms-auto">
                  {currentLang === lang.code && (
                    <CheckIcon size={16} aria-hidden="true" />
                  )}
                </span>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
