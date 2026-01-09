'use client';

import { useCostCalculator } from '@/hooks/useCostCalculator';
import Header from './components/Header';
import PresetServices from './components/PresetServices';
import CustomInput from './components/CustomInput';
import CostDisplay from './components/CostDisplay';
import FunComparison from './components/FunComparison';

export default function Home() {
  const {
    currency,
    setCurrency,
    selectedService,
    setSelectedService,
    customAmount,
    setCustomAmount,
    costs
  } = useCostCalculator();

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-rose-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-8 py-8">
        {/* 标题和货币切换 */}
        <Header currency={currency} setCurrency={setCurrency} />
        
        {/* 预设服务选择 */}
        <PresetServices 
          selectedService={selectedService}
          setSelectedService={setSelectedService}
          currency={currency}
          setCustomAmount={setCustomAmount}
        />
        
        {/* 自定义输入 */}
        <CustomInput 
          customAmount={customAmount}
          setCustomAmount={setCustomAmount}
          currency={currency}
          setSelectedService={setSelectedService}
        />
        
        {/* 计费展示 */}
        <CostDisplay costs={costs} currency={currency} />
        
        {/* 趣味对比 */}
        <FunComparison costs={costs} currency={currency} />
        
        {/* 底部署名 */}
        <footer className="text-center text-gray-500 text-sm py-6">
          <p>Made with 💸 by AI订阅计算器</p>
        </footer>
      </div>
    </main>
  );
}
