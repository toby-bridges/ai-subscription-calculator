'use client';

interface CustomInputProps {
  customAmount: string;
  setCustomAmount: (amount: string) => void;
  currency: 'USD' | 'CNY';
  setSelectedService: (id: string | null) => void;
}

export default function CustomInput({ 
  customAmount, 
  setCustomAmount, 
  currency,
  setSelectedService 
}: CustomInputProps) {
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // 只允许数字和小数点
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setCustomAmount(value);
      if (value) {
        setSelectedService(null); // 清空预设选择
      }
    }
  };
  
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6">
      <label className="block text-center mb-4">
        <span className="text-gray-700 font-medium text-lg">或输入任意月费金额</span>
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg font-semibold">
          {currency === 'USD' ? '$' : '¥'}
        </span>
        <input
          type="text"
          value={customAmount}
          onChange={handleInputChange}
          placeholder="0.00"
          className="w-full pl-10 pr-16 py-4 text-2xl font-bold text-center border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">
          /月
        </span>
      </div>
    </div>
  );
}
