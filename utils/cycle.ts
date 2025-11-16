import { CYCLE_CONFIG } from '../constants';

export const generateCycleDots = () => {
  const { currentDay, cycleLength, radius, centerX, centerY } = CYCLE_CONFIG;
  
  return Array.from({ length: cycleLength }, (_, i) => {
    const day = i + 1;
    let phase = 'normal';
    let color = '#d1d5db'; // default gray
    
    // Period (days 1-5)
    if (day >= 1 && day <= 5) {
      phase = 'period';
      color = '#ef4444'; // red
    }
    // Follicular phase (days 6-13)
    else if (day >= 6 && day <= 13) {
      phase = 'follicular';
      color = '#f3f4f6'; // light gray
    }
    // Ovulation (days 14-15)
    else if (day >= 14 && day <= 15) {
      phase = 'ovulation';
      color = '#3b82f6'; // blue
    }
    // Luteal phase (days 16-23)
    else if (day >= 16 && day <= 23) {
      phase = 'luteal';
      color = '#f3f4f6'; // light gray
    }
    // PMS (days 24-28)
    else if (day >= 24 && day <= 28) {
      phase = 'pms';
      color = '#eab308'; // yellow
    }
    
    const angle = (day - 1) * (360 / cycleLength);
    const radian = (angle * Math.PI) / 180;
    
    const x = centerX + radius * Math.cos(radian - Math.PI / 2);
    const y = centerY + radius * Math.sin(radian - Math.PI / 2);
    
    return {
      day,
      phase,
      color,
      x,
      y,
      isToday: day === currentDay
    };
  });
};

export const generateCalendarDays = (currentDate: Date) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());
  
  const days = [];
  for (let i = 0; i < 42; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    days.push(date);
  }
  return days;
};

export const generateWeeks = () => {
  const weeks = [];
  const today = new Date();
  
  for (let i = -30; i <= 29; i++) {
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() + (i * 7));
    weeks.push({
      index: i + 30,
      label: i === 0 ? '今週' : i === -1 ? '先週' : i === 1 ? '来週' : 
             i < 0 ? `${Math.abs(i)}週間前` : `${i}週間後`,
      date: weekStart.toISOString().split('T')[0]
    });
  }
  return weeks;
};

export const getTrend = (current: number, previous: number) => {
  if (current > previous) return 'up';
  if (current < previous) return 'down';
  return 'same';
};