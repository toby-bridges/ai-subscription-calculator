export interface CostBreakdown {
  perSecond: number;
  perMinute: number;
  perHour: number;
  perDay: number;
}

export function calculateCosts(monthlyFee: number): CostBreakdown {
  const DAYS_PER_MONTH = 30;
  const HOURS_PER_DAY = 24;
  const MINUTES_PER_HOUR = 60;
  const SECONDS_PER_MINUTE = 60;
  
  const minutesPerMonth = DAYS_PER_MONTH * HOURS_PER_DAY * MINUTES_PER_HOUR;
  const secondsPerMonth = minutesPerMonth * SECONDS_PER_MINUTE;
  
  return {
    perSecond: monthlyFee / secondsPerMonth,
    perMinute: monthlyFee / minutesPerMonth,
    perHour: monthlyFee / (DAYS_PER_MONTH * HOURS_PER_DAY),
    perDay: monthlyFee / DAYS_PER_MONTH
  };
}

export interface Comparison {
  icon: string;
  text: string;
  duration: number;  // 秒数
}

export function generateComparisons(perSecond: number): Array<{icon: string, text: string, cost: string}> {
  const scenarios: Comparison[] = [
    { icon: '💼', text: '开会摸鱼10分钟', duration: 600 },
    { icon: '☕', text: '喝杯咖啡休息15分钟', duration: 900 },
    { icon: '🎬', text: '看一部电影2小时', duration: 7200 },
    { icon: '🛌', text: '睡一觉8小时', duration: 28800 },
  ];
  
  return scenarios.map(scenario => ({
    icon: scenario.icon,
    text: scenario.text,
    cost: (perSecond * scenario.duration).toFixed(2)
  }));
}
