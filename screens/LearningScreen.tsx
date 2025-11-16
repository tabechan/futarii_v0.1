import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, ArrowRight, Clock, Star, ExternalLink, MapPin, Stethoscope, Heart, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { learningContent } from '../data/learning';
import { recommendedProducts } from '../data/products';
import { nearbyClinics } from '../data/clinics';
import logoImage from 'figma:asset/20fb64f75dcf0a4510cf18872ad577c998f0e05c.png';

interface LearningScreenProps {
  glassCard: string;
}

export function LearningScreen({ glassCard }: LearningScreenProps) {
  const [showAllContent, setShowAllContent] = useState(false);
  const [likedActivities, setLikedActivities] = useState<{[key: number]: boolean}>({});

  const handleLikeActivity = (activityId: number) => {
    setLikedActivities(prev => ({
      ...prev,
      [activityId]: !prev[activityId]
    }));
  };

  // Sample data for community activities
  const communityActivities = [
    {
      id: 1,
      user: "ひよこさん(匿名)",
      emoji: "🐣",
      content: "男性不妊の基礎知識",
      timestamp: "2時間前",
      likes: 12,
      comments: 3
    },
    {
      id: 2,
      user: "うさぎさん(匿名)",
      emoji: "🐰",
      content: "精子の質を高める食事法",
      timestamp: "5時間前",
      likes: 8,
      comments: 2
    },
    {
      id: 3,
      user: "ねこさん(匿名)",
      emoji: "🐱",
      content: "ストレス管理と妊活",
      timestamp: "昨日",
      likes: 15,
      comments: 7
    },
    {
      id: 4,
      user: "いぬさん(匿名)",
      emoji: "🐶",
      content: "パートナーとのコミュニケーション",
      timestamp: "2日前",
      likes: 20,
      comments: 9
    }
  ];

  return (
    <div>
      {/* Header with Logo */}
      <div className="flex items-center space-x-3 mb-6 px-2">
        <img 
          src={logoImage} 
          alt="Fun-In Logo" 
          className="h-8 w-auto"
        />
        <div>
          <h1 className="font-semibold text-gray-800">学び画面</h1>
          <p className="text-sm text-gray-600">妊活に関する知識とアドバイス</p>
        </div>
      </div>

      {/* Featured Content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${glassCard} rounded-2xl p-6 mb-6`}
      >
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-[#FFBD87] to-[#A7CCCB] rounded-xl flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-800">今日のおすすめ</h2>
            <p className="text-xs text-gray-600">あなたにピッタリの学習コンテンツ</p>
          </div>
        </div>
        <div className="bg-gradient-to-r from-[#FFBD87]/10 to-[#A7CCCB]/10 rounded-xl p-4">
          <h3 className="font-medium text-gray-800 mb-2">男性不妊の基礎を学ぼう</h3>
          <p className="text-sm text-gray-600 mb-3">夫婦で理解を深めることが妊活成功の第一歩です</p>
          <Button size="sm" className="bg-gradient-to-r from-[#FFBD87] to-[#A7CCCB] text-white border-0 rounded-lg">
            学習を始める
          </Button>
        </div>
      </motion.div>

      {/* Community Activities Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <h3 className="font-semibold text-gray-800 px-2">他の人の頑張り</h3>
        
        <div className="overflow-x-auto pb-2">
          <div className="flex space-x-4 px-2" style={{ width: 'max-content' }}>
            {communityActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`${glassCard} rounded-2xl p-4 w-72 flex-shrink-0 hover:shadow-lg transition-all duration-300`}
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-[#FFBD87] to-[#A7CCCB] rounded-full flex items-center justify-center">
                      <span className="text-lg">{activity.emoji}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">
                        {activity.user}が「{activity.content}」のコンテンツを学習しました！
                      </p>
                      <p className="text-xs text-gray-500">{activity.timestamp}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>いいね: {activity.likes + (likedActivities[activity.id] ? 1 : 0)}</span>
                      <span>コメント: {activity.comments}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        className="p-1 relative"
                      >
                        <MessageCircle className="w-4 h-4 text-[#A7CCCB] hover:text-[#A7CCCB]/70 transition-colors" />
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleLikeActivity(activity.id)}
                        className="p-1"
                      >
                        <motion.div
                          animate={{ scale: likedActivities[activity.id] ? [1, 1.3, 1] : 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Heart className={`w-4 h-4 transition-colors ${
                            likedActivities[activity.id] 
                              ? 'fill-[#FFBD87] text-[#FFBD87]' 
                              : 'text-[#FFBD87] hover:fill-[#FFBD87]/30'
                          }`} />
                        </motion.div>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Consultation Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <div className="text-center space-y-4">
          <p className="text-sm text-gray-600">経験者に相談したい方はこちら</p>
          <button className="w-full bg-[#06C755] hover:bg-[#06C755]/90 text-white py-3 px-6 rounded-xl font-medium transition-colors duration-300">
            LINEオープンチャットを開く
          </button>
        </div>
      </motion.div>

      {/* Learning Content Grid */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-800 px-2">学習コンテンツ</h3>
        
        {learningContent
          .slice(0, showAllContent ? learningContent.length : 4)
          .map((content, index) => (
            <motion.div
              key={content.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`${glassCard} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group`}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${content.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <content.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-800 group-hover:text-gray-900 transition-colors duration-300 line-clamp-2">
                      {content.title}
                    </h4>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#FFBD87] group-hover:translate-x-1 transition-all duration-300 flex-shrink-0 ml-2" />
                  </div>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {content.subtitle}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{content.readTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className={`w-2 h-2 rounded-full ${
                        content.difficulty === '基礎' ? 'bg-green-400' :
                        content.difficulty === '実践' ? 'bg-blue-400' :
                        content.difficulty === '詳細' ? 'bg-orange-400' :
                        'bg-purple-400'
                      }`} />
                      <span>{content.difficulty}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        
        {!showAllContent && learningContent.length > 4 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="px-2"
          >
            <button
              onClick={() => setShowAllContent(true)}
              className="w-full py-3 px-6 rounded-xl border-2 border-[#FFBD87]/30 text-[#FFBD87] hover:bg-[#FFBD87]/10 transition-colors duration-300 font-medium"
            >
              More ({learningContent.length - 4}件の追加コンテンツを表示)
            </button>
          </motion.div>
        )}
      </div>

      {/* Recommended Products/Services */}
      <div className="space-y-4 mt-8">
        <h3 className="font-semibold text-gray-800 px-2">おすすめ商品/サービス</h3>
        
        {recommendedProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (learningContent.length + index) * 0.1 }}
            className={`${glassCard} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group`}
          >
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 bg-gradient-to-r ${product.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                <product.icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
                      {product.name}
                    </h4>
                    <p className="text-xs text-gray-500">{product.category}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-[#FFBD87] group-hover:translate-x-1 transition-all duration-300 flex-shrink-0 ml-2" />
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#A7CCCB]">{product.price}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-gray-600">{product.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Nearby Clinics/Hospitals */}
      <div className="space-y-4 mt-8">
        <h3 className="font-semibold text-gray-800 px-2">付近のクリニック/病院</h3>
        
        {nearbyClinics.map((clinic, index) => (
          <motion.div
            key={clinic.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (learningContent.length + recommendedProducts.length + index) * 0.1 }}
            className={`${glassCard} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group`}
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-[#A7CCCB] to-[#A7CCCB]/70 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
                      {clinic.name}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-gray-500">{clinic.type}</span>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500">{clinic.distance}</span>
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#A7CCCB] group-hover:translate-x-1 transition-all duration-300 flex-shrink-0 ml-2" />
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {clinic.specialties.map((specialty, idx) => (
                    <span key={idx} className="text-xs bg-[#A7CCCB]/10 text-[#A7CCCB] px-2 py-1 rounded-full">
                      {specialty}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    <div>{clinic.address}</div>
                    <div className="mt-1">{clinic.phone}</div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-gray-600">{clinic.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Progress Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className={`${glassCard} rounded-2xl p-6 mt-6`}
      >
        <h3 className="font-semibold text-gray-800 mb-4">学習進捗</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">完了した記事</span>
            <span className="text-sm font-medium">3 / 6</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-gradient-to-r from-[#FFBD87] to-[#A7CCCB] h-2 rounded-full w-1/2"></div>
          </div>
          <p className="text-xs text-gray-600">あと3記事で基礎コースが完了します！</p>
        </div>
      </motion.div>
    </div>
  );
}