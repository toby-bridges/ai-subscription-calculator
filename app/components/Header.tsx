'use client';

interface HeaderProps {
  currency: 'USD' | 'CNY';
  setCurrency: (currency: 'USD' | 'CNY') => void;
}

export default function Header({ currency, setCurrency }: HeaderProps) {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
        🔥 你的AI订阅，每分钟都在烧钱
      </h1>
      <p className="text-gray-600 text-lg md:text-xl">算一算，AI陪伴的真实成本</p>
      
      {/* 货币切换 */}
      <div className="flex justify-center">
        <div className="inline-flex gap-2 bg-white/60 backdrop-blur-sm rounded-full p-1.5 shadow-lg">
          <button
            onClick={() => setCurrency('USD')}
            className={`px-6 py-2.5 rounded-full transition-all duration-300 font-medium ${
              currency === 'USD' 
                ? 'bg-white shadow-lg text-purple-600 scale-105' 
                : 'text-gray-600 hover:bg-white/50'
            }`}
          >
            💵 USD
          </button>
          <button
            onClick={() => setCurrency('CNY')}
            className={`px-6 py-2.5 rounded-full transition-all duration-300 font-medium ${
              currency === 'CNY' 
                ? 'bg-white shadow-lg text-purple-600 scale-105' 
                : 'text-gray-600 hover:bg-white/50'
            }`}
          >
            💴 CNY
          </button>
        </div>
      </div>
    </div>
  );
}
