export type MainScreen = 'landing' | 'gender-select' | 'female-flow' | 'male-flow' | 'partner-invite' | 'main-app';
export type AppTab = 'home' | 'data-input' | 'learning' | 'settings';
export type Gender = 'female' | 'male' | null;

// Female data types
export interface FemaleEntry {
  date: string;
  period?: {
    present: boolean;
    intensity: 'light' | 'normal' | 'heavy' | 'very_heavy';
  };
  irregularBleeding?: {
    present: boolean;
    color: 'red' | 'brown';
  };
  intercourse?: {
    present: boolean;
    contraception: boolean;
  };
  mood?: {
    moodSwings: boolean;
    level: number; // 1-10 scale (anxiety to happy)
  };
  pms?: boolean;
  discharge?: {
    present: boolean;
    type: 'sticky' | 'smooth' | 'egg_white' | 'abnormal';
  };
  ovulationInduction?: 'injection' | 'oral' | 'gnrh_spray';
  tests?: {
    ovulation: 'positive' | 'negative';
    pregnancy: 'positive' | 'negative';
  };
  birthControlPill?: boolean;
}

// Male data types
export interface SpermAnalysis {
  volume: number;
  concentration: number;
  totalCount: number;
  motility: number;
  morphology: number;
  date: string;
}

export interface LifestyleData {
  week: string;
  averageSleep: number;
  minimumSleep: number;
  exerciseHours: number;
  cigarettes: number;
  alcoholGlasses: number;
  stressLevel: number;
  diet: {
    highFat: number;
    highCarb: number;
    nuts: number;
    vegetables: number;
    seafood: number;
  };
  supplements: {
    folicAcid: boolean;
    vitaminCE: boolean;
    zinc: boolean;
    selenium: boolean;
    omega3: boolean;
    coq10: boolean;
    lCarnitine: boolean;
    lArginine: boolean;
  };
}

export interface LearningContent {
  id: number;
  title: string;
  subtitle: string;
  icon: React.ComponentType<any>;
  color: string;
  readTime: string;
  difficulty: string;
}

export interface RecommendedProduct {
  id: number;
  name: string;
  category: string;
  description: string;
  price: string;
  rating: number;
  icon: React.ComponentType<any>;
  color: string;
}

export interface NearbyClinic {
  id: number;
  name: string;
  type: string;
  distance: string;
  rating: number;
  specialties: string[];
  address: string;
  phone: string;
}