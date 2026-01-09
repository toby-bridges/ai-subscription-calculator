'use client';

import { PRESET_SERVICES } from '@/lib/constants';
import { ChatBubbleLeftIcon, SparklesIcon, PhotoIcon, CpuChipIcon } from '@heroicons/react/24/outline';

interface PresetServicesProps {
  selectedService: string | null;
  setSelectedService: (id: string) => void;
  currency: 'USD' | 'CNY';
  setCustomAmount: (amount: string) => void;
}

const serviceIcons = {
  chatgpt: ChatBubbleLeftIcon,
  claude: CpuChipIcon,
  gemini: SparklesIcon,
  midjourney: PhotoIcon
};

export default function PresetServices({ 
  selectedService, 
  setSelectedService, 
  currency,
  setCustomAmount 
}: PresetServicesProps) {
  
  const handleServiceClick = (serviceId: string) => {
    setSelectedService(serviceId);
    setCustomAmount(''); // 清空自定义输入
  };
  
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-700 text-center">快速选择服务</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {PRESET_SERVICES.map(service => {
          const Icon = serviceIcons[service.id as keyof typeof serviceIcons];
          const isSelected = selectedService === service.id;
          
          return (
            <button
              key={service.id}
              onClick={() => handleServiceClick(service.id)}
              className={`group relative p-6 rounded-2xl transition-all transform hover:scale-105 active:scale-95 ${
                isSelected
                  ? `bg-gradient-to-br ${service.gradient} text-white shadow-2xl scale-105`
                  : 'bg-white/80 hover:bg-white shadow-lg hover:shadow-xl'
              }`}
            >
              <div className="flex flex-col items-center space-y-3">
                <Icon className={`w-10 h-10 ${isSelected ? 'text-white' : 'text-gray-600 group-hover:text-purple-600'}`} />
                <div className={`font-semibold text-sm ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                  {service.name}
                </div>
                <div className={`text-lg font-bold ${isSelected ? 'text-white' : 'text-purple-600'}`}>
                  {currency === 'USD' ? `$${service.priceUSD}` : `¥${service.priceCNY}`}/月
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
