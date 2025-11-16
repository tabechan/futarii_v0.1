import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Users, Home, PlusCircle, BookOpen, Settings, User } from 'lucide-react';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { MainScreen, AppTab, Gender } from './types';
import { STYLES, PARTNER_CODE } from './constants';
import { LearningScreen } from './screens/LearningScreen';
import logoImage from 'figma:asset/1a1b1cd73e3fa8ee3c238c7ebe96ad7f2ba470a2.png';

// Import remaining screens (simplified for now)
import { HomeScreen } from './screens/HomeScreen';
import { DataInputScreen } from './screens/DataInputScreen';
import { SettingsScreen } from './screens/SettingsScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<MainScreen>('landing');
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [selectedGender, setSelectedGender] = useState<Gender>(null);
  const [userData, setUserData] = useState({
    name: '',
    dateOfBirth: '',
    partnerCode: ''
  });

  return (
    <div className={`min-h-screen ${STYLES.gradientBg} relative overflow-hidden`}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#FFBD87]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#A7CCCB]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-[#FFBD87]/5 rounded-full blur-2xl" />
      </div>

      <AnimatePresence mode="wait">
        {currentScreen === 'landing' && (
          <LandingScreen 
            onNext={() => setCurrentScreen('gender-select')} 
            glassCard={STYLES.glassCard}
          />
        )}
        {currentScreen === 'gender-select' && (
          <GenderSelectScreen 
            onGenderSelect={(gender) => {
              setSelectedGender(gender);
              setCurrentScreen(gender === 'female' ? 'female-flow' : 'male-flow');
            }}
            onBack={() => setCurrentScreen('landing')}
            glassCard={STYLES.glassCard}
          />
        )}
        {currentScreen === 'female-flow' && (
          <FemaleFlowScreen 
            onNext={() => setCurrentScreen('partner-invite')}
            onBack={() => setCurrentScreen('gender-select')}
            glassCard={STYLES.glassCard}
          />
        )}
        {currentScreen === 'male-flow' && (
          <MaleFlowScreen 
            onNext={() => setCurrentScreen('partner-invite')}
            onBack={() => setCurrentScreen('gender-select')}
            glassCard={STYLES.glassCard}
          />
        )}
        {currentScreen === 'partner-invite' && (
          <PartnerInviteScreen 
            onNext={() => setCurrentScreen('main-app')}
            onBack={() => setCurrentScreen(selectedGender === 'female' ? 'female-flow' : 'male-flow')}
            glassCard={STYLES.glassCard}
          />
        )}
        {currentScreen === 'main-app' && (
          <MainAppScreen 
            selectedGender={selectedGender}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            glassCard={STYLES.glassCard}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function LandingScreen({ onNext, glassCard }: { onNext: () => void; glassCard: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className={`${glassCard} rounded-3xl p-8 max-w-md w-full text-center space-y-6`}
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img 
            src={logoImage} 
            alt="Futarii Logo" 
            className="h-12 w-auto"
          />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold text-gray-800">Futariiへようこそ</h1>
          <p className="text-gray-600 leading-relaxed">
            妊活中のカップルのための、モダンな妊娠力トラッキングアプリです。
            お互いの健康情報を共有し、進捗を記録しながら、一緒に目標を目指しましょう。
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <div className="w-2 h-2 bg-[#FFBD87] rounded-full" />
            <span>二人で生理周期と排卵を管理</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <div className="w-2 h-2 bg-[#A7CCCB] rounded-full" />
            <span>生活習慣と健康データを共有</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <div className="w-2 h-2 bg-[#FFBD87] rounded-full" />
            <span>パーソナライズされたアドバイス</span>
          </div>
        </div>

        <Button 
          onClick={onNext}
          className="w-full bg-gradient-to-r from-[#FFBD87] to-[#A7CCCB] hover:from-[#FFBD87]/90 hover:to-[#A7CCCB]/90 text-white border-0 h-12 rounded-xl font-medium"
        >
          はじめる
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </motion.div>
    </motion.div>
  );
}

function GenderSelectScreen({ onGenderSelect, onBack, glassCard }: { 
  onGenderSelect: (gender: Gender) => void; 
  onBack: () => void; 
  glassCard: string 
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="flex flex-col items-center justify-center min-h-screen p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={`${glassCard} rounded-3xl p-8 max-w-md w-full text-center space-y-6`}
      >
        <h2 className="text-xl font-semibold text-gray-800">あなたのことを教えてください</h2>
        <p className="text-gray-600">性別を選択してパーソナライズされた体験を始めましょう</p>
        
        <div className="space-y-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onGenderSelect('female')}
            className={`${glassCard} w-full p-6 rounded-2xl border-2 border-[#FFBD87]/30 hover:border-[#FFBD87]/60 transition-all duration-300`}
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-[#FFBD87] to-[#FFBD87]/70 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-gray-800">女性</h3>
                <p className="text-sm text-gray-600">生理周期、排卵、健康データを管理</p>
              </div>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onGenderSelect('male')}
            className={`${glassCard} w-full p-6 rounded-2xl border-2 border-[#A7CCCB]/30 hover:border-[#A7CCCB]/60 transition-all duration-300`}
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-[#A7CCCB] to-[#A7CCCB]/70 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-gray-800">男性</h3>
                <p className="text-sm text-gray-600">精子の健康とライフスタイルを管理</p>
              </div>
            </div>
          </motion.button>
        </div>

        <Button 
          variant="ghost" 
          onClick={onBack}
          className="w-full text-gray-600 hover:text-gray-800"
        >
          戻る
        </Button>
      </motion.div>
    </motion.div>
  );
}

function FemaleFlowScreen({ onNext, onBack, glassCard }: { 
  onNext: () => void; 
  onBack: () => void; 
  glassCard: string 
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const steps = ['健康データ連携', '生理周期情報', '個人情報'];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="flex flex-col items-center justify-center min-h-screen p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={`${glassCard} rounded-3xl p-8 max-w-md w-full space-y-6`}
      >
        {/* Progress indicator */}
        <div className="flex justify-center space-x-2 mb-6">
          {steps.map((_, index) => (
            <div 
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index <= currentStep ? 'bg-[#FFBD87]' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <div className="text-center space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {steps[currentStep]}
          </h2>
          
          {currentStep === 0 && (
            <div className="space-y-4">
              <p className="text-gray-600">健康アプリと連携するか、手動でデータを入力してください</p>
              <div className="space-y-3">
                <Button className="w-full bg-[#FFBD87] hover:bg-[#FFBD87]/90 text-white rounded-xl">
                  健康アプリと連携
                </Button>
                <Button variant="outline" className="w-full rounded-xl">
                  手動で入力
                </Button>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <p className="text-gray-600">生理周期についてお聞かせください</p>
              <div className="space-y-3">
                <input 
                  type="date" 
                  placeholder="最終生理開始日"
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#FFBD87] focus:outline-none"
                />
                <input 
                  type="number" 
                  placeholder="平均周期（日数）"
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#FFBD87] focus:outline-none"
                />
                <input 
                  type="number" 
                  placeholder="生理期間（日数）"
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#FFBD87] focus:outline-none"
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <p className="text-gray-600">もう少しで完了です！あといくつか教えてください</p>
              <div className="space-y-3">
                <input 
                  type="text" 
                  placeholder="ニックネーム"
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#FFBD87] focus:outline-none"
                />
                <input 
                  type="date" 
                  placeholder="生年月日"
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#FFBD87] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex space-x-3">
          <Button 
            variant="ghost" 
            onClick={currentStep === 0 ? onBack : () => setCurrentStep(currentStep - 1)}
            className="flex-1 text-gray-600 hover:text-gray-800"
          >
            戻る
          </Button>
          <Button 
            onClick={currentStep === steps.length - 1 ? onNext : () => setCurrentStep(currentStep + 1)}
            className="flex-1 bg-gradient-to-r from-[#FFBD87] to-[#A7CCCB] hover:from-[#FFBD87]/90 hover:to-[#A7CCCB]/90 text-white border-0 rounded-xl"
          >
            {currentStep === steps.length - 1 ? '次へ' : '次へ'}
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function MaleFlowScreen({ onNext, onBack, glassCard }: { 
  onNext: () => void; 
  onBack: () => void; 
  glassCard: string 
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const steps = ['精子検査', '個人情報']; // Removed 'Lifestyle Factors'

  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="flex flex-col items-center justify-center min-h-screen p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={`${glassCard} rounded-3xl p-8 max-w-md w-full space-y-6`}
      >
        {/* Progress indicator */}
        <div className="flex justify-center space-x-2 mb-6">
          {steps.map((_, index) => (
            <div 
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index <= currentStep ? 'bg-[#A7CCCB]' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <div className="text-center space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {steps[currentStep]}
          </h2>
          
          {currentStep === 0 && (
            <div className="space-y-4">
              <p className="text-gray-600">精子検査結果をアップロードするか、手動で入力してください</p>
              <div className="space-y-3">
                <Button className="w-full bg-[#A7CCCB] hover:bg-[#A7CCCB]/90 text-white rounded-xl">
                  検査結果をアップロード
                </Button>
                <Button variant="outline" className="w-full rounded-xl">
                  手動で入力
                </Button>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <p className="text-gray-600">あなたのことを教えてください</p>
              <div className="space-y-3">
                <input 
                  type="text" 
                  placeholder="ニックネーム"
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#A7CCCB] focus:outline-none"
                />
                <input 
                  type="date" 
                  placeholder="生年月日"
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#A7CCCB] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex space-x-3">
          <Button 
            variant="ghost" 
            onClick={currentStep === 0 ? onBack : () => setCurrentStep(currentStep - 1)}
            className="flex-1 text-gray-600 hover:text-gray-800"
          >
            戻る
          </Button>
          <Button 
            onClick={currentStep === steps.length - 1 ? onNext : () => setCurrentStep(currentStep + 1)}
            className="flex-1 bg-gradient-to-r from-[#FFBD87] to-[#A7CCCB] hover:from-[#FFBD87]/90 hover:to-[#A7CCCB]/90 text-white border-0 rounded-xl"
          >
            {currentStep === steps.length - 1 ? '次へ' : '次へ'}
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function PartnerInviteScreen({ onNext, onBack, glassCard }: { 
  onNext: () => void; 
  onBack: () => void; 
  glassCard: string 
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="flex flex-col items-center justify-center min-h-screen p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={`${glassCard} rounded-3xl p-8 max-w-md w-full text-center space-y-6`}
      >
        <div className="w-16 h-16 bg-gradient-to-r from-[#FFBD87] to-[#A7CCCB] rounded-2xl flex items-center justify-center mx-auto">
          <Users className="w-8 h-8 text-white" />
        </div>
        
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">パートナーを招待</h2>
          <p className="text-gray-600">
            このコードをパートナーに共有して、一緒に妊活の旅を始めましょう。
          </p>
        </div>

        <div className={`${glassCard} p-6 rounded-2xl border-2 border-dashed border-[#FFBD87]/50`}>
          <p className="text-sm text-gray-600 mb-2">あなたのパートナーコード</p>
          <p className="text-2xl font-bold text-gray-800 tracking-wider">{PARTNER_CODE}</p>
          <Button 
            variant="ghost" 
            className="text-[#A7CCCB] hover:text-[#A7CCCB]/80 text-sm mt-2"
          >
            コードをコピー
          </Button>
        </div>

        <div className="space-y-3">
          <input 
            type="text" 
            placeholder="パートナーのコードを入力（任意）"
            className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#FFBD87] focus:outline-none text-center tracking-wider"
          />
          <p className="text-xs text-gray-500">
            パートナーとの連携は後で設定画面からもできます
          </p>
        </div>

        <div className="flex space-x-3">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="flex-1 text-gray-600 hover:text-gray-800"
          >
            戻る
          </Button>
          <Button 
            onClick={onNext}
            className="flex-1 bg-gradient-to-r from-[#FFBD87] to-[#A7CCCB] hover:from-[#FFBD87]/90 hover:to-[#A7CCCB]/90 text-white border-0 rounded-xl"
          >
            次へ
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function MainAppScreen({ selectedGender, activeTab, setActiveTab, glassCard }: { 
  selectedGender: Gender; 
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  glassCard: string 
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="min-h-screen pb-20"
    >
      {/* Main Content */}
      <div className="p-4">
        {activeTab === 'home' && (
          <HomeScreen selectedGender={selectedGender} glassCard={glassCard} setActiveTab={setActiveTab} />
        )}
        {activeTab === 'data-input' && (
          <DataInputScreen selectedGender={selectedGender} glassCard={glassCard} />
        )}
        {activeTab === 'learning' && (
          <LearningScreen glassCard={glassCard} />
        )}
        {activeTab === 'settings' && (
          <SettingsScreen glassCard={glassCard} />
        )}
      </div>

      {/* Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className={`${glassCard} mx-4 mb-4 rounded-2xl`}>
          <div className="flex items-center justify-around py-3">
            <TabBarItem
              icon={Home}
              label="ホーム"
              isActive={activeTab === 'home'}
              onClick={() => setActiveTab('home')}
            />
            <TabBarItem
              icon={PlusCircle}
              label="データ登録"
              isActive={activeTab === 'data-input'}
              onClick={() => setActiveTab('data-input')}
            />
            <TabBarItem
              icon={BookOpen}
              label="学び画面"
              isActive={activeTab === 'learning'}
              onClick={() => setActiveTab('learning')}
            />
            <TabBarItem
              icon={Settings}
              label="設定"
              isActive={activeTab === 'settings'}
              onClick={() => setActiveTab('settings')}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function TabBarItem({ icon: Icon, label, isActive, onClick }: {
  icon: React.ComponentType<any>;
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-xl transition-all duration-200 ${
        isActive 
          ? 'text-white bg-gradient-to-r from-[#FFBD87] to-[#A7CCCB]' 
          : 'text-gray-600 hover:text-gray-800'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="text-xs">{label}</span>
    </motion.button>
  );
}