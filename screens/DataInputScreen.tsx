import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Upload, Edit3, ChevronLeft, ChevronRight, Microscope, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { Slider } from '../components/ui/slider';
import { Gender, FemaleEntry } from '../types';
import { MONTH_NAMES, SUPPLEMENTS } from '../constants';
import { generateCalendarDays, generateWeeks } from '../utils/cycle';
import logoImage from 'figma:asset/20fb64f75dcf0a4510cf18872ad577c998f0e05c.png';

interface DataInputScreenProps {
  selectedGender: Gender;
  glassCard: string;
}

export function DataInputScreen({ selectedGender, glassCard }: DataInputScreenProps) {
  if (selectedGender === 'female') {
    return <FemaleDataInput glassCard={glassCard} />;
  } else if (selectedGender === 'male') {
    return <MaleDataInput glassCard={glassCard} />;
  }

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
          <h1 className="font-semibold text-gray-800">データ登録</h1>
          <p className="text-sm text-gray-600">性別を選択してください</p>
        </div>
      </div>
    </div>
  );
}

function FemaleDataInput({ glassCard }: { glassCard: string }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const calendarDays = generateCalendarDays(currentDate);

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
          <h1 className="font-semibold text-gray-800">データ登録</h1>
          <p className="text-sm text-gray-600">日付をタップしてデータを記録</p>
        </div>
      </div>

      {/* Calendar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${glassCard} rounded-2xl p-6 mb-6`}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-800">
            {currentDate.getFullYear()}年{MONTH_NAMES[currentDate.getMonth()]}
          </h3>
          <div className="flex space-x-1">
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-8 h-8 p-0"
              onClick={() => {
                const newDate = new Date(currentDate);
                newDate.setMonth(newDate.getMonth() - 1);
                setCurrentDate(newDate);
              }}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-8 h-8 p-0"
              onClick={() => {
                const newDate = new Date(currentDate);
                newDate.setMonth(newDate.getMonth() + 1);
                setCurrentDate(newDate);
              }}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {['日', '月', '火', '水', '木', '金', '土'].map((day) => (
            <div key={day} className="text-xs text-gray-500 py-2 font-medium">{day}</div>
          ))}
          {calendarDays.map((date, index) => {
            const isCurrentMonth = date.getMonth() === currentDate.getMonth();
            const isToday = date.toDateString() === new Date().toDateString();
            const dateString = date.toISOString().split('T')[0];
            
            return (
              <div 
                key={index}
                className={`relative ${
                  isCurrentMonth ? '' : 'opacity-30'
                }`}
              >
                <FemaleEntryDialog 
                  date={dateString}
                  glassCard={glassCard}
                />
                {isToday && (
                  <div className="absolute inset-0 rounded-lg border-2 border-[#FFBD87] pointer-events-none" />
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`${glassCard} rounded-2xl p-6`}
      >
        <h4 className="font-medium text-gray-800 mb-3">記録できる項目</h4>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <span className="text-gray-600">生理・不正出血</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
            <span className="text-gray-600">性行為・避妊</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <span className="text-gray-600">気分・PMS</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
            <span className="text-gray-600">おりもの・検査</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Female Daily Entry Dialog Component
function FemaleEntryDialog({ date, glassCard }: { date: string; glassCard: string }) {
  const [entry, setEntry] = useState<Partial<FemaleEntry>>({});
  const [open, setOpen] = useState(false);

  const handleSave = () => {
    // Save entry logic here
    console.log('Saving entry for', date, entry);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="w-full h-full text-xs py-2 rounded-lg hover:bg-gray-100 transition-colors">
          {date.split('-')[2]}
        </button>
      </DialogTrigger>
      <DialogContent className={`${glassCard} max-w-md max-h-[80vh] overflow-y-auto`}>
        <DialogHeader>
          <DialogTitle>Data Entry - {date}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Period Section */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-800">生理</h4>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="period"
                checked={entry.period?.present || false}
                onCheckedChange={(checked) => 
                  setEntry(prev => ({
                    ...prev,
                    period: { ...prev.period, present: checked as boolean, intensity: prev.period?.intensity || 'normal' }
                  }))
                }
              />
              <Label htmlFor="period">生理あり</Label>
            </div>
            {entry.period?.present && (
              <Select 
                value={entry.period?.intensity}
                onValueChange={(value) => 
                  setEntry(prev => ({
                    ...prev,
                    period: { ...prev.period, present: true, intensity: value as any }
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="重さを選択" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">軽い</SelectItem>
                  <SelectItem value="normal">普通</SelectItem>
                  <SelectItem value="heavy">重い</SelectItem>
                  <SelectItem value="very_heavy">非常に重い</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Irregular Bleeding */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-800">不正出血</h4>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="bleeding"
                checked={entry.irregularBleeding?.present || false}
                onCheckedChange={(checked) => 
                  setEntry(prev => ({
                    ...prev,
                    irregularBleeding: { ...prev.irregularBleeding, present: checked as boolean, color: prev.irregularBleeding?.color || 'red' }
                  }))
                }
              />
              <Label htmlFor="bleeding">不正出血あり</Label>
            </div>
            {entry.irregularBleeding?.present && (
              <RadioGroup 
                value={entry.irregularBleeding?.color}
                onValueChange={(value) => 
                  setEntry(prev => ({
                    ...prev,
                    irregularBleeding: { ...prev.irregularBleeding, present: true, color: value as any }
                  }))
                }
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="red" id="red" />
                  <Label htmlFor="red">赤い</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="brown" id="brown" />
                  <Label htmlFor="brown">茶色い</Label>
                </div>
              </RadioGroup>
            )}
          </div>

          {/* Intercourse */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-800">性行為</h4>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="intercourse"
                checked={entry.intercourse?.present || false}
                onCheckedChange={(checked) => 
                  setEntry(prev => ({
                    ...prev,
                    intercourse: { ...prev.intercourse, present: checked as boolean, contraception: prev.intercourse?.contraception || false }
                  }))
                }
              />
              <Label htmlFor="intercourse">性行為あり</Label>
            </div>
            {entry.intercourse?.present && (
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="contraception"
                  checked={entry.intercourse?.contraception || false}
                  onCheckedChange={(checked) => 
                    setEntry(prev => ({
                      ...prev,
                      intercourse: { ...prev.intercourse, present: true, contraception: checked as boolean }
                    }))
                  }
                />
                <Label htmlFor="contraception">避妊あり</Label>
              </div>
            )}
          </div>

          {/* Mood */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-800">気分</h4>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="moodSwings"
                checked={entry.mood?.moodSwings || false}
                onCheckedChange={(checked) => 
                  setEntry(prev => ({
                    ...prev,
                    mood: { ...prev.mood, moodSwings: checked as boolean, level: prev.mood?.level || 5 }
                  }))
                }
              />
              <Label htmlFor="moodSwings">気分のムラ</Label>
            </div>
            <div className="space-y-2">
              <Label>気分レベル (不安 1 ← → 10 ハッピー)</Label>
              <Slider
                value={[entry.mood?.level || 5]}
                onValueChange={([value]) => 
                  setEntry(prev => ({
                    ...prev,
                    mood: { ...prev.mood, moodSwings: prev.mood?.moodSwings || false, level: value }
                  }))
                }
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="text-center text-sm text-gray-600">
                {entry.mood?.level || 5}
              </div>
            </div>
          </div>

          {/* PMS */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="pms"
                checked={entry.pms || false}
                onCheckedChange={(checked) => setEntry(prev => ({ ...prev, pms: checked as boolean }))}
              />
              <Label htmlFor="pms">PMS症状あり</Label>
            </div>
          </div>

          {/* Discharge */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-800">おりもの</h4>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="discharge"
                checked={entry.discharge?.present || false}
                onCheckedChange={(checked) => 
                  setEntry(prev => ({
                    ...prev,
                    discharge: { ...prev.discharge, present: checked as boolean, type: prev.discharge?.type || 'smooth' }
                  }))
                }
              />
              <Label htmlFor="discharge">おりものあり</Label>
            </div>
            {entry.discharge?.present && (
              <Select 
                value={entry.discharge?.type}
                onValueChange={(value) => 
                  setEntry(prev => ({
                    ...prev,
                    discharge: { ...prev.discharge, present: true, type: value as any }
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="状態を選択" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sticky">粘着質</SelectItem>
                  <SelectItem value="smooth">さらさら</SelectItem>
                  <SelectItem value="egg_white">卵白状</SelectItem>
                  <SelectItem value="abnormal">異常</SelectItem>
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Ovulation Induction */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-800">排卵誘発法</h4>
            <Select 
              value={entry.ovulationInduction}
              onValueChange={(value) => setEntry(prev => ({ ...prev, ovulationInduction: value as any }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="選択してください" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="injection">排卵誘発剤(注射)</SelectItem>
                <SelectItem value="oral">排卵誘発剤(内服薬)</SelectItem>
                <SelectItem value="gnrh_spray">GnRHアゴニスト点鼻薬</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tests */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-800">検査</h4>
            <div className="space-y-2">
              <Label>排卵検査</Label>
              <RadioGroup 
                value={entry.tests?.ovulation}
                onValueChange={(value) => 
                  setEntry(prev => ({
                    ...prev,
                    tests: { ...prev.tests, ovulation: value as any }
                  }))
                }
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="positive" id="ovulation-pos" />
                  <Label htmlFor="ovulation-pos">陽性</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="negative" id="ovulation-neg" />
                  <Label htmlFor="ovulation-neg">陰性</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <Label>妊娠検査</Label>
              <RadioGroup 
                value={entry.tests?.pregnancy}
                onValueChange={(value) => 
                  setEntry(prev => ({
                    ...prev,
                    tests: { ...prev.tests, pregnancy: value as any }
                  }))
                }
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="positive" id="pregnancy-pos" />
                  <Label htmlFor="pregnancy-pos">陽性</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="negative" id="pregnancy-neg" />
                  <Label htmlFor="pregnancy-neg">陰性</Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          {/* Birth Control Pill */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="pill"
                checked={entry.birthControlPill || false}
                onCheckedChange={(checked) => setEntry(prev => ({ ...prev, birthControlPill: checked as boolean }))}
              />
              <Label htmlFor="pill">経口避妊薬(ピル)服用</Label>
            </div>
          </div>
        </div>

        <div className="flex space-x-3 pt-4">
          <Button 
            variant="outline" 
            onClick={() => setOpen(false)}
            className="flex-1"
          >
            キャンセル
          </Button>
          <Button 
            onClick={handleSave}
            className="flex-1 bg-gradient-to-r from-[#FFBD87] to-[#A7CCCB] text-white border-0"
          >
            保存
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function MaleDataInput({ glassCard }: { glassCard: string }) {
  const [inputMethod, setInputMethod] = useState<'sperm' | 'lifestyle'>('sperm');
  const [spermInputType, setSpermInputType] = useState<'camera' | 'upload' | 'manual'>('camera');
  const [currentWeekIndex, setCurrentWeekIndex] = useState(30); // Current week is index 30 (middle of 60 weeks)
  
  const weeks = generateWeeks();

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
          <h1 className="font-semibold text-gray-800">データ登録</h1>
          <p className="text-sm text-gray-600">精子検査結果と生活習慣を記録</p>
        </div>
      </div>

      {/* Input Method Selection */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${glassCard} rounded-2xl p-6 mb-6`}
      >
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant={inputMethod === 'sperm' ? 'default' : 'outline'}
            onClick={() => setInputMethod('sperm')}
            className={inputMethod === 'sperm' ? 'bg-gradient-to-r from-[#A7CCCB] to-[#A7CCCB]/80 text-white border-0' : ''}
          >
            <Microscope className="w-4 h-4 mr-2" />
            精子検査結果
          </Button>
          <Button 
            variant={inputMethod === 'lifestyle' ? 'default' : 'outline'}
            onClick={() => setInputMethod('lifestyle')}
            className={inputMethod === 'lifestyle' ? 'bg-gradient-to-r from-[#A7CCCB] to-[#A7CCCB]/80 text-white border-0' : ''}
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            生活習慣
          </Button>
        </div>
      </motion.div>

      {inputMethod === 'sperm' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Sperm Test Input Method */}
          <div className={`${glassCard} rounded-2xl p-6`}>
            <h3 className="font-semibold text-gray-800 mb-4">精子検査結果の入力方法</h3>
            <div className="space-y-3">
              <Button 
                variant={spermInputType === 'camera' ? 'default' : 'outline'}
                onClick={() => setSpermInputType('camera')}
                className={`w-full justify-start ${spermInputType === 'camera' ? 'bg-[#A7CCCB] text-white' : ''}`}
              >
                <Camera className="w-4 h-4 mr-3" />
                カメラでレポートを読み込み
              </Button>
              <Button 
                variant={spermInputType === 'upload' ? 'default' : 'outline'}
                onClick={() => setSpermInputType('upload')}
                className={`w-full justify-start ${spermInputType === 'upload' ? 'bg-[#A7CCCB] text-white' : ''}`}
              >
                <Upload className="w-4 h-4 mr-3" />
                PDFまたは画像をアップロード
              </Button>
              <Button 
                variant={spermInputType === 'manual' ? 'default' : 'outline'}
                onClick={() => setSpermInputType('manual')}
                className={`w-full justify-start ${spermInputType === 'manual' ? 'bg-[#A7CCCB] text-white' : ''}`}
              >
                <Edit3 className="w-4 h-4 mr-3" />
                手動で入力
              </Button>
            </div>
          </div>

          {/* Manual Input Form */}
          {spermInputType === 'manual' && (
            <div className={`${glassCard} rounded-2xl p-6`}>
              <h4 className="font-medium text-gray-800 mb-4">精子検査データ手動入力</h4>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="volume">精液量 (mL)</Label>
                  <Input id="volume" type="number" step="0.1" placeholder="1.5" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="concentration">精子濃度 (×10⁶/mL)</Label>
                  <Input id="concentration" type="number" placeholder="15" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="totalCount">総精子数 (×10⁶)</Label>
                  <Input id="totalCount" type="number" placeholder="39" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="motility">運動率 (%)</Label>
                  <Input id="motility" type="number" placeholder="40" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="morphology">正常形態率 (%)</Label>
                  <Input id="morphology" type="number" step="0.1" placeholder="4.0" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="testDate">検査日</Label>
                  <Input id="testDate" type="date" className="mt-1" />
                </div>
                <Button className="w-full bg-gradient-to-r from-[#A7CCCB] to-[#A7CCCB]/80 text-white border-0">
                  検査結果を保存
                </Button>
              </div>
            </div>
          )}

          {/* Camera/Upload Placeholder */}
          {(spermInputType === 'camera' || spermInputType === 'upload') && (
            <div className={`${glassCard} rounded-2xl p-6`}>
              <div className="text-center py-12">
                {spermInputType === 'camera' ? (
                  <>
                    <Camera className="w-16 h-16 text-[#A7CCCB] mx-auto mb-4" />
                    <h4 className="font-medium text-gray-800 mb-2">カメラ機能</h4>
                    <p className="text-gray-600 text-sm mb-4">精子検査レポートを撮影してください</p>
                    <Button className="bg-[#A7CCCB] text-white">
                      カメラを起動
                    </Button>
                  </>
                ) : (
                  <>
                    <Upload className="w-16 h-16 text-[#A7CCCB] mx-auto mb-4" />
                    <h4 className="font-medium text-gray-800 mb-2">ファイルアップロード</h4>
                    <p className="text-gray-600 text-sm mb-4">PDFまたは画像ファイルを選択してください</p>
                    <Button className="bg-[#A7CCCB] text-white">
                      ファイルを選択
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {inputMethod === 'lifestyle' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Week Selector */}
          <div className={`${glassCard} rounded-2xl p-6`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800">週選択</h3>
              <div className="flex items-center space-x-2">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setCurrentWeekIndex(Math.max(0, currentWeekIndex - 1))}
                  disabled={currentWeekIndex === 0}
                  className="w-8 h-8 p-0"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="text-sm text-gray-600 min-w-24 text-center">
                  {weeks[currentWeekIndex]?.label}
                </span>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setCurrentWeekIndex(Math.min(weeks.length - 1, currentWeekIndex + 1))}
                  disabled={currentWeekIndex === weeks.length - 1}
                  className="w-8 h-8 p-0"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Lifestyle Data Form */}
          <div className={`${glassCard} rounded-2xl p-6`}>
            <h4 className="font-medium text-gray-800 mb-4">生活習慣データ</h4>
            <div className="space-y-6">
              {/* Sleep */}
              <div className="space-y-3">
                <Label>平均睡眠時間 (時間)</Label>
                <Slider defaultValue={[7.5]} max={12} min={4} step={0.5} className="w-full" />
                <div className="text-center text-sm text-gray-600">7.5時間</div>
              </div>

              <div className="space-y-3">
                <Label>最短睡眠時間 (時間)</Label>
                <Slider defaultValue={[6]} max={12} min={4} step={0.5} className="w-full" />
                <div className="text-center text-sm text-gray-600">6時間</div>
              </div>

              {/* Exercise */}
              <div className="space-y-3">
                <Label>平均運動時間（激しい運動）(時間/週)</Label>
                <Slider defaultValue={[4]} max={20} min={0} step={0.5} className="w-full" />
                <div className="text-center text-sm text-gray-600">4時間</div>
              </div>

              {/* Smoking & Drinking */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <Label>合計喫煙本数 (本/週)</Label>
                  <Input type="number" placeholder="0" />
                </div>
                <div className="space-y-3">
                  <Label>合計飲酒量 (杯/週)</Label>
                  <Input type="number" placeholder="2" />
                </div>
              </div>

              {/* Stress Level */}
              <div className="space-y-3">
                <Label>ストレスレベル (1-10)</Label>
                <Slider defaultValue={[3]} max={10} min={1} step={1} className="w-full" />
                <div className="text-center text-sm text-gray-600">3/10</div>
              </div>

              {/* Diet */}
              <div className="space-y-4">
                <h5 className="font-medium text-gray-800">食事内容 (1-10スケール)</h5>
                <div className="space-y-3">
                  <div>
                    <Label>脂質の高い食事量</Label>
                    <Slider defaultValue={[4]} max={10} min={1} step={1} className="w-full mt-2" />
                  </div>
                  <div>
                    <Label>糖質の高い食事量</Label>
                    <Slider defaultValue={[5]} max={10} min={1} step={1} className="w-full mt-2" />
                  </div>
                  <div>
                    <Label>ナッツ類摂取量</Label>
                    <Slider defaultValue={[6]} max={10} min={1} step={1} className="w-full mt-2" />
                  </div>
                  <div>
                    <Label>野菜摂取量</Label>
                    <Slider defaultValue={[7]} max={10} min={1} step={1} className="w-full mt-2" />
                  </div>
                  <div>
                    <Label>魚介類摂取量</Label>
                    <Slider defaultValue={[6]} max={10} min={1} step={1} className="w-full mt-2" />
                  </div>
                </div>
              </div>

              {/* Supplements */}
              <div className="space-y-4">
                <h5 className="font-medium text-gray-800">サプリメント摂取</h5>
                <div className="grid grid-cols-2 gap-3">
                  {SUPPLEMENTS.map((supplement) => (
                    <div key={supplement} className="flex items-center space-x-2">
                      <Checkbox id={supplement} />
                      <Label htmlFor={supplement} className="text-sm">{supplement}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-[#A7CCCB] to-[#A7CCCB]/80 text-white border-0">
                生活習慣データを保存
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}