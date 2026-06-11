import { useRouter } from 'next/router';

export default function LanguageSwitcher() {
  const router = useRouter();
  const { locale, locales, asPath } = router;

  const languageNames = {
    en: 'English',
    zh: '中文',
  };

  function handleChange(e) {
    router.push(asPath, asPath, { locale: e.target.value });
  }

  return (
    <select
      value={locale}
      onChange={handleChange}
      className="bg-white border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
    >
      {locales.map((loc) => (
        <option key={loc} value={loc}>
          {languageNames[loc] || loc}
        </option>
      ))}
    </select>
  );
}
