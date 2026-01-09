'use client';

import { useState, useMemo } from 'react';
import { calculateCosts } from '@/lib/calculations';
import { PRESET_SERVICES } from '@/lib/constants';

export function useCostCalculator() {
  const [currency, setCurrency] = useState<'USD' | 'CNY'>('USD');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState<string>('');
  
  const currentPrice = useMemo(() => {
    if (customAmount && !isNaN(parseFloat(customAmount))) {
      return parseFloat(customAmount);
    }
    if (selectedService) {
      const service = PRESET_SERVICES.find(s => s.id === selectedService);
      return currency === 'USD' ? service?.priceUSD || 0 : service?.priceCNY || 0;
    }
    return 0;
  }, [currency, selectedService, customAmount]);
  
  const costs = useMemo(() => {
    return currentPrice > 0 ? calculateCosts(currentPrice) : null;
  }, [currentPrice]);
  
  return {
    currency,
    setCurrency,
    selectedService,
    setSelectedService,
    customAmount,
    setCustomAmount,
    currentPrice,
    costs
  };
}
