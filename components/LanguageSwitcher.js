import { useRouter } from 'next/router';
import { useState, useRef, useEffect } from 'react';

const LOCALE_LABELS = {
  en: 'English',
  zh: '中文',
  ja: '日本語',
  ko: '한국어',
  es: 'Español',
  fr: 'Français',
};

export default function LanguageSwitcher() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function changeLocale(locale) {
    const { pathname, asPath, query } = router;
    router.push({ pathname, query }, asPath, { locale });
    setOpen(false);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <svg
          className="w-4 h-4 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
          />
        </svg>
        {LOCALE_LABELS[router.locale] || router.locale}
        <svg
          className={`w-4 h-4 ml-1 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <ul
          className="absolute right-0 z-50 mt-1 w-40 bg-white border border-gray-200 rounded-md shadow-lg"
          role="listbox"
        >
          {router.locales.map((locale) => (
            <li key={locale}>
              <button
                onClick={() => changeLocale(locale)}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-indigo-50 ${
                  locale === router.locale
                    ? 'bg-indigo-50 text-indigo-700 font-semibold'
                    : 'text-gray-700'
                } ${locale === router.locales[0] ? 'rounded-t-md' : ''} ${
                  locale === router.locales[router.locales.length - 1] ? 'rounded-b-md' : ''
                }`}
                role="option"
                aria-selected={locale === router.locale}
              >
                {LOCALE_LABELS[locale]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
