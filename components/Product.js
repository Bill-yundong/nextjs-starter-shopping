import Image from 'next/image';
import { useTranslation } from '../lib/i18n';

export default function Product({ product }) {
  const { t } = useTranslation();
  const { id, price, image, category } = product;
  const name = t(`products.${id}.name`);
  const description = t(`products.${id}.description`);
  const categoryName = t(`categories.${category.id}`);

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
        alt={name}
      />
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{name}</div>
        <p className="text-gray-700 text-base">{description}</p>
        <p className="text-gray-900 text-xl">${price}</p>
      </div>
      <div className="px-6 pt-4 pb-2">
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
          {categoryName}
        </span>
      </div>
    </div>
  );
}
