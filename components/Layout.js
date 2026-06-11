import Link from 'next/link';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from '../lib/i18n';

export default function Layout({ children }) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <Link href="/">
              <a className="text-lg font-bold text-gray-900 hover:text-gray-600">
                {t('site.title')}
              </a>
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} {t('site.title')}
      </footer>
    </div>
  );
}
