import { Product } from '@/types';
import hakauImg from '@/assets/hakau.jpg';
import siomayImg from '@/assets/siomay.jpg';
import cekerImg from '@/assets/ceker.jpg';
import bakpaoImg from '@/assets/bakpao.jpg';
import lumpiaImg from '@/assets/lumpia.jpg';
import pangsitImg from '@/assets/pangsit.jpg';
import tehImg from '@/assets/teh.jpg';
import lemonTeaImg from '@/assets/lemon-tea.jpg';
import paketImg from '@/assets/paket.jpg';

export const products: Product[] = [
  {
    id: '1',
    name: 'Hakau Udang Premium',
    description: 'Dimsum udang segar dengan kulit tipis transparan, diisi udang pilihan yang juicy dan gurih. Favorit pelanggan!',
    price: 28000,
    image: hakauImg,
    category: 'dimsum',
    stock: 50,
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Siomay Ayam Spesial',
    description: 'Siomay lembut dengan campuran daging ayam dan udang, disajikan dengan saus pedas khas.',
    price: 25000,
    image: siomayImg,
    category: 'dimsum',
    stock: 40,
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Ceker Ayam Saus Tausi',
    description: 'Ceker ayam empuk yang dimasak dengan saus tausi kental, pedas dan gurih sempurna.',
    price: 22000,
    image: cekerImg,
    category: 'dimsum',
    stock: 30,
    isAvailable: true,
  },
  {
    id: '4',
    name: 'Bakpao Char Siu',
    description: 'Bakpao lembut berisi daging babi char siu manis yang meleleh di mulut.',
    price: 18000,
    image: bakpaoImg,
    category: 'dimsum',
    stock: 25,
    isAvailable: true,
  },
  {
    id: '5',
    name: 'Lumpia Udang Goreng',
    description: 'Lumpia renyah dengan isian udang cincang dan sayuran segar, cocok untuk camilan.',
    price: 20000,
    image: lumpiaImg,
    category: 'dimsum',
    stock: 35,
    isAvailable: true,
  },
  {
    id: '6',
    name: 'Pangsit Goreng',
    description: 'Pangsit renyah berisi daging ayam dan udang, disajikan dengan saus asam manis.',
    price: 18000,
    image: pangsitImg,
    category: 'dimsum',
    stock: 45,
    isAvailable: true,
  },
  {
    id: '7',
    name: 'Teh Chrysanthemum',
    description: 'Teh bunga krisan hangat yang menyegarkan, cocok menemani dimsum.',
    price: 12000,
    image: tehImg,
    category: 'minuman',
    stock: 100,
    isAvailable: true,
  },
  {
    id: '8',
    name: 'Es Lemon Tea',
    description: 'Teh lemon segar dengan es, manis dan menyegarkan.',
    price: 15000,
    image: lemonTeaImg,
    category: 'minuman',
    stock: 80,
    isAvailable: true,
  },
  {
    id: '9',
    name: 'Paket Hemat A',
    description: 'Berisi 4 Hakau + 4 Siomay + 2 Teh Chrysanthemum. Hemat hingga 15%!',
    price: 85000,
    image: paketImg,
    category: 'paket',
    stock: 20,
    isAvailable: true,
  },
  {
    id: '10',
    name: 'Paket Keluarga',
    description: 'Berisi 6 Hakau + 6 Siomay + 4 Ceker + 4 Bakpao + 4 Minuman. Untuk 4-5 orang.',
    price: 180000,
    image: paketImg,
    category: 'paket',
    stock: 15,
    isAvailable: true,
  },
];

export const categories = [
  { id: 'all', name: 'Semua Menu', icon: '🍽️' },
  { id: 'dimsum', name: 'Dimsum', icon: '🥟' },
  { id: 'minuman', name: 'Minuman', icon: '🍵' },
  { id: 'paket', name: 'Paket Hemat', icon: '🎁' },
];
