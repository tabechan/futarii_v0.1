import { UserCheck, TrendingUp, Microscope, Stethoscope, CreditCard, Clock } from 'lucide-react';
import { LearningContent } from '../types';

export const learningContent: LearningContent[] = [
  {
    id: 1,
    title: '男性不妊：夫婦で知るその現実と対策',
    subtitle: '男性不妊の基礎知識と夫婦で取り組むべき対策について',
    icon: UserCheck,
    color: 'from-[#FFBD87] to-[#FFBD87]/70',
    readTime: '5分で読める',
    difficulty: '基礎'
  },
  {
    id: 2,
    title: '精子の質を高める生活習慣：食・運動・睡眠',
    subtitle: '精子の質を向上させる具体的な生活習慣の改善方法',
    icon: TrendingUp,
    color: 'from-[#A7CCCB] to-[#A7CCCB]/70',
    readTime: '7分で読める',
    difficulty: '実践'
  },
  {
    id: 3,
    title: '自宅で簡単！スマホ精子検査キットの選び方',
    subtitle: '在宅で利用できる精子検査キットの種類と選び方',
    icon: Microscope,
    color: 'from-[#FFBD87]/80 to-[#A7CCCB]/80',
    readTime: '4分で読める',
    difficulty: '基礎'
  },
  {
    id: 4,
    title: '男性不妊治療の選択肢：薬・手術、専門医と',
    subtitle: '男性不妊の治療法と専門医への相談タイミング',
    icon: Stethoscope,
    color: 'from-[#A7CCCB]/90 to-[#FFBD87]/60',
    readTime: '8分で読める',
    difficulty: '詳細'
  },
  {
    id: 5,
    title: '男性も対象！不妊治療助成金・企業支援を解説',
    subtitle: '男性も利用できる不妊治療の経済的支援制度について',
    icon: CreditCard,
    color: 'from-[#FFBD87]/70 to-[#A7CCCB]',
    readTime: '6分で読める',
    difficulty: '実用'
  },
  {
    id: 6,
    title: '男性不妊と加齢：精子の質に影響する年齢の',
    subtitle: '年齢が精子の質に与える影響と対策方法',
    icon: Clock,
    color: 'from-[#A7CCCB]/80 to-[#FFBD87]/80',
    readTime: '5分で読める',
    difficulty: '基礎'
  }
];