import Head from 'next/head';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Product from '../components/Product';
import Navbar from '../components/Navbar';
import { products as productsData, categories } from '../prisma/data';

// Map product IDs to translation keys
const PRODUCT_KEYS = {
  1: 'coolHelmet',
  2: 'greyTShirt',
  3: 'socks',
  4: 'sweatshirt',
};

// Map category IDs to translation keys
const CATEGORY_KEYS = {
  1: 'hats',
  2: 'socks',
  3: 'shirts',
};

export default function Home({ products }) {
  const { t } = useTranslation('common');

  return (
    <div>
      <Head>
        <title>{t('siteTitle')}</title>
        <meta name="description" content={t('siteDescription')} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main className="p-10 mx-auto max-w-4xl">
        <h1 className="text-6xl font-bold mb-4 text-center">{t('heading')}</h1>
        <p className="mb-20 text-xl text-center">
          {t('tagline')}
        </p>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 justify-items-center  gap-4">
          {products.map((product) => (
            <Product product={product} key={product.id} />
          ))}
        </div>
      </main>

      <footer></footer>
    </div>
  );
}

export async function getStaticProps({ locale }) {
  const products = productsData.map((product) => {
    const category = categories.find((cat) => cat.id === product.category_id);
    const productKey = PRODUCT_KEYS[product.id];
    const categoryKey = CATEGORY_KEYS[product.category_id];

    return {
      ...product,
      nameKey: `products.${productKey}.name`,
      descriptionKey: `products.${productKey}.description`,
      category: {
        ...category,
        nameKey: `categories.${categoryKey}`,
      },
    };
  });

  return {
    props: {
      products,
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}
