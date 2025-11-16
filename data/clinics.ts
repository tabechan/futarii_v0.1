import { NearbyClinic } from '../types';

export const nearbyClinics: NearbyClinic[] = [
  {
    id: 1,
    name: 'みらいファミリークリニック',
    type: '不妊治療専門',
    distance: '0.8km',
    rating: 4.4,
    specialties: ['体外受精', '人工授精', '男性不妊'],
    address: '東京都港区青山2-14-8 青山ビル3F',
    phone: '03-1234-5678'
  },
  {
    id: 2,
    name: '城東泌尿器科医院',
    type: '泌尿器科',
    distance: '1.2km',
    rating: 4.2,
    specialties: ['精液検査', '男性不妊治療', 'ホルモン治療'],
    address: '東京都渋谷区恵比寿1-23-15 恵比寿タワー2F',
    phone: '03-2345-6789'
  },
  {
    id: 3,
    name: 'ホープIVFセンター',
    type: '不妊治療専門',
    distance: '2.1km',
    rating: 4.6,
    specialties: ['顕微授精', '精子凍結', 'カウンセリング'],
    address: '東京都新宿区西新宿3-7-21 新宿メディカルビル5F',
    phone: '03-3456-7890'
  },
  {
    id: 4,
    name: '総合医療センター 東京中央病院',
    type: '総合病院',
    distance: '2.8km',
    rating: 4.3,
    specialties: ['リプロダクション', '遺伝カウンセリング'],
    address: '東京都千代田区丸の内1-9-3 丸の内メディカルタワー',
    phone: '03-4567-8901'
  }
];