import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ArrowRight, BookOpen, ChevronLeft, ChevronRight, ArrowUp, ArrowDown, Clock, TrendingUp, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Gender, AppTab } from '../types';
import { CYCLE_CONFIG, MONTH_NAMES, WEEK_LABELS } from '../constants';
import { generateCycleDots, getTrend } from '../utils/cycle';
import { spermData, lifestyleData } from '../data/sperm';
import logoImage from 'figma:asset/1a1b1cd73e3fa8ee3c238c7ebe96ad7f2ba470a2.png';

interface HomeScreenProps {
  selectedGender: Gender;
  glassCard: string;
  setActiveTab: (tab: AppTab) => void;
}

export function HomeScreen({ selectedGender, glassCard, setActiveTab }: HomeScreenProps) {
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6 px-2">
        <div className="flex items-center space-x-3">
          <img 
            src={logoImage} 
            alt="Futarii Logo" 
            className="h-7 w-auto"
          />
          <div>
            <h1 className="font-semibold text-gray-800">おはよう、Alexさん</h1>
            <p className="text-sm text-gray-600">周期14日目</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Tabs defaultValue={selectedGender || 'shared'} className="w-full">
        <TabsList className={`${glassCard} rounded-2xl p-1 w-full mb-6`}>
          <TabsTrigger 
            value="female" 
            className="flex-1 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#FFBD87] data-[state=active]:to-[#FFBD87]/80 data-[state=active]:text-white"
          >
            女性
          </TabsTrigger>
          <TabsTrigger 
            value="shared" 
            className="flex-1 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#FFBD87] data-[state=active]:to-[#A7CCCB] data-[state=active]:text-white"
          >
            共有
          </TabsTrigger>
          <TabsTrigger 
            value="male" 
            className="flex-1 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#A7CCCB] data-[state=active]:to-[#A7CCCB]/80 data-[state=active]:text-white"
          >
            男性
          </TabsTrigger>
        </TabsList>

        <TabsContent value="female" className="space-y-4">
          <FemaleTab glassCard={glassCard} />
        </TabsContent>

        <TabsContent value="shared" className="space-y-4">
          <SharedTab glassCard={glassCard} />
        </TabsContent>

        <TabsContent value="male" className="space-y-4">
          <MaleTab glassCard={glassCard} setActiveTab={setActiveTab} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function FemaleTab({ glassCard }: { glassCard: string }) {
  const cycleDots = generateCycleDots();
  const { currentDay } = CYCLE_CONFIG;

  return (
    <div className="space-y-4">
      {/* Period and Ovulation Info */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <h3 className="text-sm text-gray-600 mb-1">生理予定日</h3>
            <p className="font-semibold text-gray-800">11/12 (土)</p>
            <p className="text-xs text-gray-600">あと14日</p>
          </div>
          <div>
            <h3 className="text-sm text-gray-600 mb-1">排卵予定日</h3>
            <p className="font-semibold text-gray-800">10/28</p>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-xs text-gray-600">今日の妊娠可能性</span>
              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">高</span>
            </div>
          </div>
        </div>

        {/* Enhanced Cycle Ring Display */}
        <div className="flex justify-center mb-6">
          <div className="relative w-40 h-40">
            <svg className="w-full h-full" viewBox="0 0 160 160">
              {/* Cycle dots */}
              {cycleDots.map((dot, index) => (
                <g key={index}>
                  <circle
                    cx={dot.x}
                    cy={dot.y}
                    r={dot.isToday ? "4" : "2.5"}
                    fill={dot.color}
                    className={dot.isToday ? "animate-pulse" : ""}
                  />
                  {dot.isToday && (
                    <circle
                      cx={dot.x}
                      cy={dot.y}
                      r="6"
                      fill="none"
                      stroke="#FFBD87"
                      strokeWidth="2"
                      className="animate-pulse"
                    />
                  )}
                </g>
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg">🌸</span>
              <p className="text-sm text-gray-600 mt-1">排卵期</p>
              <p className="text-xl font-semibold text-gray-800">Day {currentDay}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center space-x-4 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <span className="text-gray-600">月経</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-gray-600">排卵</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <span className="text-gray-600">PMS</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <span className="text-gray-600">通常期</span>
          </div>
        </div>
      </motion.div>

      {/* Calendar Mini View */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-800">2022年10月</h3>
          <div className="flex space-x-1">
            <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2 text-center">
          {['日', '月', '火', '水', '木', '金', '土'].map((day) => (
            <div key={day} className="text-xs text-gray-500 py-2">{day}</div>
          ))}
          {Array.from({ length: 31 }, (_, i) => (
            <div key={i} className={`text-xs py-2 rounded-lg ${
              i === 13 ? 'bg-[#FFBD87] text-white' : 
              [0, 1, 2, 3, 4].includes(i) ? 'bg-red-100 text-red-600' :
              [12, 13, 14].includes(i) ? 'bg-blue-100 text-blue-600' :
              [22, 23, 24, 25, 26, 27, 28, 29, 30].includes(i) ? 'bg-yellow-100 text-yellow-600' :
              'text-gray-600'
            }`}>
              {i + 1}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Today's Tip */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-[#A7CCCB]/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <span>🌸</span>
          </div>
          <div>
            <h4 className="font-medium text-gray-800 mb-1">排卵期のあなたへアドバイス</h4>
            <p className="text-sm text-gray-600">
              今が妊娠しやすい時期です。パートナーとのコミュニケーションを大切にしましょう。
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function SharedTab({ glassCard }: { glassCard: string }) {
  const [likedUpdates, setLikedUpdates] = useState<{[key: number]: boolean}>({});

  const handleLike = (updateId: number) => {
    setLikedUpdates(prev => ({
      ...prev,
      [updateId]: !prev[updateId]
    }));
  };

  return (
    <div className="space-y-4">
      {/* 1. Cycle Overview */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <h3 className="font-semibold text-gray-800 mb-4">周期の概要</h3>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-600">次回生理予定日</p>
            <p className="font-medium text-gray-800">11/12</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">妊娠可能性</p>
            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">高</span>
          </div>
        </div>
        <div className="border-t pt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">次回妊娠可能期間</span>
            <span className="text-sm font-medium text-blue-600">今日です！</span>
          </div>
        </div>
      </motion.div>

      {/* 2. Recent Activities (二人の歩み) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <h3 className="font-semibold text-gray-800 mb-4">二人の歩み</h3>
        <div className="space-y-3">
          {/* Ovulation Day Entry - Sensitive, partner likes only */}
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-[#FFBD87] rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-800">Alexが排卵日を記録しました</p>
              <p className="text-xs text-gray-600">2時間前</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs text-gray-500">パートナーからの「いいね」: 1</span>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => handleLike(1)}
              className="p-1"
            >
              <motion.div
                animate={{ scale: likedUpdates[1] ? [1, 1.3, 1] : 1 }}
                transition={{ duration: 0.3 }}
              >
                <Heart className={`w-4 h-4 transition-colors ${
                  likedUpdates[1] 
                    ? 'fill-[#A7CCCB] text-[#A7CCCB]' 
                    : 'text-[#A7CCCB] hover:fill-[#A7CCCB]/30'
                }`} />
              </motion.div>
            </motion.button>
          </div>
          
          {/* Lifestyle Data Entry - Full social features */}
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-[#A7CCCB] rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-800">Jamieが生活習慣データを更新しました</p>
              <p className="text-xs text-gray-600">昨日</p>
              <div className="flex items-center space-x-4 mt-1">
                <span className="text-xs text-gray-500">パートナー: 1 | その他: 3</span>
                <span className="text-xs text-gray-500">コメント: 2件</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="p-1 relative"
              >
                <MessageCircle className="w-4 h-4 text-[#A7CCCB] hover:text-[#A7CCCB]/70 transition-colors" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#FFBD87] rounded-full flex items-center justify-center">
                  <span className="text-xs text-white">2</span>
                </div>
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => handleLike(2)}
                className="p-1"
              >
                <motion.div
                  animate={{ scale: likedUpdates[2] ? [1, 1.3, 1] : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Heart className={`w-4 h-4 transition-colors ${
                    likedUpdates[2] 
                      ? 'fill-[#FFBD87] text-[#FFBD87]' 
                      : 'text-[#FFBD87] hover:fill-[#FFBD87]/30'
                  }`} />
                </motion.div>
              </motion.button>
            </div>
          </div>
          
          {/* Reading Activity Entry - Full social features */}
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-[#FFBD87] rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-800">二人で「栄養アドバイス」を読みました</p>
              <p className="text-xs text-gray-600">2日前</p>
              <div className="flex items-center space-x-4 mt-1">
                <span className="text-xs text-gray-500">パートナー: 2 | その他: 7</span>
                <span className="text-xs text-gray-500">コメント: 5件</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="p-1 relative"
              >
                <MessageCircle className="w-4 h-4 text-[#FFBD87] hover:text-[#FFBD87]/70 transition-colors" />
                <span className="absolute -top-1 -right-1 text-xs bg-[#FFBD87] text-white rounded-full w-3 h-3 flex items-center justify-center">5</span>
              </motion.button>
              <div className="flex space-x-1">
                <Heart className="w-3 h-3 fill-[#FFBD87] text-[#FFBD87]" />
                <Heart className="w-3 h-3 fill-[#A7CCCB] text-[#A7CCCB]" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3. Partner Advice for Male */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-[#A7CCCB]/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <span>💙</span>
          </div>
          <div>
            <h4 className="font-medium text-gray-800 mb-1">パートナーへのアドバイス</h4>
            <p className="text-sm text-gray-600 mb-3">
              パートナーは今排卵期です。より理解とサポートを示しましょう。
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-1 h-1 bg-[#A7CCCB] rounded-full"></div>
                <span className="text-gray-600">優しい言葉をかけてあげましょう</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-1 h-1 bg-[#A7CCCB] rounded-full"></div>
                <span className="text-gray-600">ストレスを和らげる環境作りを</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-1 h-1 bg-[#A7CCCB] rounded-full"></div>
                <span className="text-gray-600">一緒に健康的な食事を心がけて</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 4. Male Sperm Health Overview */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <h3 className="font-semibold text-gray-800 mb-4">精子の健康サマリー</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-8 h-8 bg-[#A7CCCB]/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-sm">🧬</span>
            </div>
            <p className="text-xs text-gray-600">濃度</p>
            <p className="text-xs font-medium text-[#A7CCCB]">良好</p>
          </div>
          <div className="text-center">
            <div className="w-8 h-8 bg-[#A7CCCB]/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-sm">🏃</span>
            </div>
            <p className="text-xs text-gray-600">運動率</p>
            <p className="text-xs font-medium text-[#FFBD87]">平均</p>
          </div>
          <div className="text-center">
            <div className="w-8 h-8 bg-[#A7CCCB]/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-sm">🔬</span>
            </div>
            <p className="text-xs text-gray-600">形態</p>
            <p className="text-xs font-medium text-[#A7CCCB]">良好</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function MaleTab({ glassCard, setActiveTab }: { glassCard: string; setActiveTab: (tab: AppTab) => void }) {
  const [currentWeek, setCurrentWeek] = useState(0);

  const currentData = lifestyleData[currentWeek];
  const previousData = lifestyleData[Math.min(currentWeek + 1, lifestyleData.length - 1)];

  return (
    <div className="space-y-4">
      {/* Sperm Health Summary */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <h3 className="font-semibold text-gray-800 mb-4">精子の健康サマリー</h3>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-[#A7CCCB]/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-lg">🧬</span>
            </div>
            <p className="text-xs text-gray-600">濃度</p>
            <p className="text-sm font-medium text-[#A7CCCB]">良好</p>
            <p className="text-xs text-green-600">↗ WHO基準以上</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-[#A7CCCB]/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-lg">🏃</span>
            </div>
            <p className="text-xs text-gray-600">運動率</p>
            <p className="text-sm font-medium text-[#FFBD87]">平均</p>
            <p className="text-xs text-yellow-600">⚠ WHO基準値</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-[#A7CCCB]/20 rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-lg">🔬</span>
            </div>
            <p className="text-xs text-gray-600">形態</p>
            <p className="text-sm font-medium text-[#A7CCCB]">良好</p>
            <p className="text-xs text-green-600">✓ WHO基準以上</p>
          </div>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-600">全体的な傾向：<span className="text-green-600 font-medium">改善中</span></p>
        </div>
      </motion.div>

      {/* Sperm Health Overview with Line Charts */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <h3 className="font-semibold text-gray-800 mb-4">精子の健康推移</h3>
        
        {/* Concentration Chart */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">濃度 (x10⁶/mL)</span>
            <span className="text-xs text-green-600">140 (WHO ≥ 16)</span>
          </div>
          <div className="relative h-16 bg-gray-50 rounded-lg p-2">
            <svg className="w-full h-full" viewBox="0 0 300 60">
              <defs>
                <linearGradient id="concentrationGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#22c55e" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path
                d="M 0,40 Q 50,38 100,35 T 200,25 T 300,10"
                stroke="#22c55e"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M 0,40 Q 50,38 100,35 T 200,25 T 300,10 L 300,60 L 0,60 Z"
                fill="url(#concentrationGradient)"
              />
              {spermData.map((data, index) => (
                <circle
                  key={index}
                  cx={index * 50}
                  cy={60 - (data.concentration / 140) * 40}
                  r="2"
                  fill="#22c55e"
                />
              ))}
            </svg>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            {spermData.map((data, index) => (
              <span key={index}>{data.month}</span>
            ))}
          </div>
          <p className="text-xs text-green-600 mt-1">6ヶ月推移：↗ 改善中</p>
        </div>

        {/* Motility Chart */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">運動率 (%)</span>
            <span className="text-xs text-yellow-600">40 (WHO ≥ 40)</span>
          </div>
          <div className="relative h-16 bg-gray-50 rounded-lg p-2">
            <svg className="w-full h-full" viewBox="0 0 300 60">
              <defs>
                <linearGradient id="motilityGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path
                d="M 0,35 Q 50,40 100,32 T 200,30 T 300,40"
                stroke="#f59e0b"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M 0,35 Q 50,40 100,32 T 200,30 T 300,40 L 300,60 L 0,60 Z"
                fill="url(#motilityGradient)"
              />
              {spermData.map((data, index) => (
                <circle
                  key={index}
                  cx={index * 50}
                  cy={60 - (data.motility / 60) * 40}
                  r="2"
                  fill="#f59e0b"
                />
              ))}
            </svg>
          </div>
          <p className="text-xs text-gray-600 mt-1">6ヶ月推移：→ 安定</p>
        </div>
      </motion.div>

      {/* Learning Recommendation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className={`${glassCard} rounded-2xl p-6 cursor-pointer group`}
        onClick={() => setActiveTab('learning')}
      >
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-to-r from-[#A7CCCB] to-[#A7CCCB]/70 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-medium text-gray-800 group-hover:text-gray-900 transition-colors">
                おすすめレッスン
              </h4>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#A7CCCB] group-hover:translate-x-1 transition-all duration-300" />
            </div>
            <h5 className="text-sm font-medium text-gray-800 mb-1">精子の質を高める生活習慣</h5>
            <p className="text-xs text-gray-600 mb-2">
              運動量の改善で精子の質を向上させましょう
            </p>
            <div className="flex items-center space-x-4 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>7分で読める</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 rounded-full bg-blue-400" />
                <span>実践</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Lifestyle Tracking with Carousel */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-800">生活習慣トラッキング</h3>
          <div className="flex items-center space-x-2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setCurrentWeek(Math.min(currentWeek + 1, lifestyleData.length - 1))}
              disabled={currentWeek === lifestyleData.length - 1}
              className="w-8 h-8 p-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm text-gray-600 min-w-20 text-center">
              {WEEK_LABELS[currentWeek]}
            </span>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setCurrentWeek(Math.max(currentWeek - 1, 0))}
              disabled={currentWeek === 0}
              className="w-8 h-8 p-0"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {/* Average Sleep Hours */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">平均睡眠時間</span>
              <div className="flex items-center space-x-1">
                <span className="text-sm font-medium">{currentData.data.averageSleep} hrs</span>
                {getTrend(currentData.data.averageSleep, previousData.data.averageSleep) === 'up' && (
                  <ArrowUp className="w-3 h-3 text-green-500" />
                )}
                {getTrend(currentData.data.averageSleep, previousData.data.averageSleep) === 'down' && (
                  <ArrowDown className="w-3 h-3 text-red-500" />
                )}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-[#A7CCCB] h-2 rounded-full" style={{ width: `${(currentData.data.averageSleep / 12) * 100}%` }}></div>
            </div>
          </div>

          {/* Minimum Sleep Hours */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">最小睡眠時間</span>
              <div className="flex items-center space-x-1">
                <span className="text-sm font-medium">{currentData.data.minimumSleep} hrs</span>
                {getTrend(currentData.data.minimumSleep, previousData.data.minimumSleep) === 'up' && (
                  <ArrowUp className="w-3 h-3 text-green-500" />
                )}
                {getTrend(currentData.data.minimumSleep, previousData.data.minimumSleep) === 'down' && (
                  <ArrowDown className="w-3 h-3 text-red-500" />
                )}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-[#A7CCCB] h-2 rounded-full" style={{ width: `${(currentData.data.minimumSleep / 12) * 100}%` }}></div>
            </div>
          </div>

          {/* Exercise Hours */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">運動時間</span>
              <div className="flex items-center space-x-1">
                <span className="text-sm font-medium">{currentData.data.exerciseHours} hrs</span>
                {getTrend(currentData.data.exerciseHours, previousData.data.exerciseHours) === 'up' && (
                  <ArrowUp className="w-3 h-3 text-green-500" />
                )}
                {getTrend(currentData.data.exerciseHours, previousData.data.exerciseHours) === 'down' && (
                  <ArrowDown className="w-3 h-3 text-red-500" />
                )}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-[#FFBD87] h-2 rounded-full" style={{ width: `${(currentData.data.exerciseHours / 10) * 100}%` }}></div>
            </div>
          </div>

          {/* Cigarettes and Alcohol */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">喫煙本数</span>
                <div className="flex items-center space-x-1">
                  <span className="text-sm font-medium">{currentData.data.cigarettes}/day</span>
                  {getTrend(-currentData.data.cigarettes, -previousData.data.cigarettes) === 'up' && (
                    <ArrowUp className="w-3 h-3 text-green-500" />
                  )}
                  {getTrend(-currentData.data.cigarettes, -previousData.data.cigarettes) === 'down' && (
                    <ArrowDown className="w-3 h-3 text-red-500" />
                  )}
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-400 h-2 rounded-full" style={{ width: `${Math.min((currentData.data.cigarettes / 20) * 100, 100)}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">飲酒量</span>
                <div className="flex items-center space-x-1">
                  <span className="text-sm font-medium">{currentData.data.alcoholGlasses}/week</span>
                  {getTrend(-currentData.data.alcoholGlasses, -previousData.data.alcoholGlasses) === 'up' && (
                    <ArrowUp className="w-3 h-3 text-green-500" />
                  )}
                  {getTrend(-currentData.data.alcoholGlasses, -previousData.data.alcoholGlasses) === 'down' && (
                    <ArrowDown className="w-3 h-3 text-red-500" />
                  )}
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-400 h-2 rounded-full" style={{ width: `${Math.min((currentData.data.alcoholGlasses / 14) * 100, 100)}%` }}></div>
              </div>
            </div>
          </div>

          {/* Stress Level */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">ストレスレベル</span>
              <div className="flex items-center space-x-1">
                <span className="text-sm font-medium">{currentData.data.stressLevel}/10</span>
                {getTrend(-currentData.data.stressLevel, -previousData.data.stressLevel) === 'up' && (
                  <ArrowUp className="w-3 h-3 text-green-500" />
                )}
                {getTrend(-currentData.data.stressLevel, -previousData.data.stressLevel) === 'down' && (
                  <ArrowDown className="w-3 h-3 text-red-500" />
                )}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-red-400 h-2 rounded-full" style={{ width: `${(currentData.data.stressLevel / 10) * 100}%` }}></div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Nutrition Overview */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <h3 className="font-semibold text-gray-800 mb-4">Nutrition Overview</h3>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(currentData.data.nutrition).map(([key, value]) => (
            <div key={key} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 capitalize">
                  {key === 'folicAcid' ? 'Folic Acid' : 
                   key === 'vitaminC' ? 'Vitamin C' : 
                   key === 'vitaminE' ? 'Vitamin E' : key}
                </span>
                <span className="text-sm font-medium">{value}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-[#A7CCCB] h-2 rounded-full" style={{ width: `${value}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}