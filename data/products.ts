import { Dumbbell, Clock, Pill, ShoppingBag } from 'lucide-react';
import { RecommendedProduct } from '../types';

export const recommendedProducts: RecommendedProduct[] = [
  {
    id: 1,
    name: 'ヘルシーフィット24',
    category: 'ジム・運動',
    description: '24時間営業のプレミアムフィットネスジムで継続的な運動習慣を',
    price: '月額6,980円〜',
    rating: 4.2,
    icon: Dumbbell,
    color: 'from-[#FFBD87] to-[#FFBD87]/70'
  },
  {
    id: 2,
    name: 'スリープウェル プレミアム枕',
    category: '睡眠改善',
    description: '低反発素材で質の高い睡眠をサポート、精子の質向上に効果的',
    price: '11,800円〜',
    rating: 4.5,
    icon: Clock,
    color: 'from-[#A7CCCB] to-[#A7CCCB]/70'
  },
  {
    id: 3,
    name: 'マンズバイタル サプリ',
    category: 'サプリメント',
    description: '男性妊活専用配合の亜鉛・マカ・葉酸サプリメント',
    price: '2,680円/月',
    rating: 4.1,
    icon: Pill,
    color: 'from-[#FFBD87]/80 to-[#A7CCCB]/80'
  },
  {
    id: 4,
    name: 'フレッシュファーム 有機野菜BOX',
    category: '食事・栄養',
    description: '農薬不使用の季節野菜で抗酸化力アップ、妊活に必要な栄養を',
    price: '3,800円/週',
    rating: 4.3,
    icon: ShoppingBag,
    color: 'from-[#A7CCCB]/90 to-[#FFBD87]/60'
  }
];