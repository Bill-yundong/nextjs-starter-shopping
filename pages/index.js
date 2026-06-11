import Head from 'next/head';
import Product from '../components/Product';
import { products as productsData, categories } from '../prisma/data';
import { useTranslation } from '../lib/i18n';

export default function Home({ products }) {
  const { t } = useTranslation();

  return (
    <div>
      <Head>
        <title>{t('site.pageTitle')}</title>
        <meta name="description" content={t('site.description')} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="p-10 mx-auto max-w-4xl">
        <h1 className="text-6xl font-bold mb-4 text-center">{t('home.heading')}</h1>
        <p className="mb-20 text-xl text-center">{t('home.tagline')}</p>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 justify-items-center gap-4">
          {products.map((product) => (
            <Product product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
}

export async function getStaticProps(context) {
  const products = productsData.map((product) => ({
    ...product,
    category: categories.find((cat) => cat.id === product.category_id),
  }));
  return {
    props: { products },
  };
}
