import Image from 'next/image';

function getStockStatus(stock) {
  if (stock === 0) {
    return {
      label: '已售罄',
      className: 'bg-red-100 text-red-700',
    };
  }
  if (stock <= 5) {
    return {
      label: '库存紧张',
      className: 'bg-orange-100 text-orange-700',
    };
  }
  return {
    label: '有货',
    className: 'bg-green-100 text-green-700',
  };
}

export default function Product({ product }) {
  const { name, description, price, image, category, stock } = product;
  const stockStatus = getStockStatus(stock);

  return (
    <div
      className="max-w-[250px] rounded overflow-hidden shadow-lg relative"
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
      <div className="px-6 pt-4 pb-2 flex flex-wrap gap-2">
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700">
          {category.name}
        </span>
        <span
          className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${stockStatus.className}`}
        >
          {stockStatus.label}
        </span>
      </div>
    </div>
  );
}
