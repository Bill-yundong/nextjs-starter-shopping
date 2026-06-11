import { products } from '../../prisma/data';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      return res.status(200).json({ data: products });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ msg: 'Something went wrong' });
    }
  } else {
    return res.status(405).json({ msg: 'Method not allowed' });
  }
}
