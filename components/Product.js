import Image from 'next/image';
import { useTranslation } from 'next-i18next';

export default function Product({ product }) {
  const { nameKey, descriptionKey, price, image, category } = product;
  const { t } = useTranslation('common');

  return (
    <div
      className="max-w-[250px] rounded overflow-hidden shadow-lg"
      key={product.id}
    >
      <Image
        className="w-full"
        width={250}
        height={250}
        objectFit="cover"
        src={image}
        alt={t(nameKey)}
      />
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{t(nameKey)}</div>
        <p className="text-gray-700 text-base">{t(descriptionKey)}</p>
        <p className="text-gray-900 text-xl">${price}</p>
      </div>
      <div className="px-6 pt-4 pb-2">
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          {t(category.nameKey)}
        </span>
      </div>
    </div>
  );
}
