'use client';

import { motion } from 'framer-motion';
import type { CostBreakdown } from '@/lib/calculations';

interface CostDisplayProps {
  costs: CostBreakdown | null;
  currency: 'USD' | 'CNY';
}

export default function CostDisplay({ costs, currency }: CostDisplayProps) {
  if (!costs) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 text-center">
        <p className="text-gray-400 text-lg">选择服务或输入金额开始计算</p>
      </div>
    );
  }
  
  const currencySymbol = currency === 'USD' ? '$' : '¥';
  
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 space-y-6">
      {/* 每分钟（最大显示） */}
      <div className="text-center pb-6 border-b border-gray-200">
        <div className="text-gray-600 text-sm mb-2 flex items-center justify-center gap-2">
          <span className="text-2xl">💸</span>
          <span>每分钟</span>
        </div>
        <motion.div
          key={costs.perMinute}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          {currencySymbol}{costs.perMinute.toFixed(4)}
        </motion.div>
      </div>
      
      {/* 每小时、每天 */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl"
        >
          <div className="text-gray-600 text-sm mb-2 flex items-center justify-center gap-1">
            <span className="text-xl">⏰</span>
            <span>每小时</span>
          </div>
          <div className="text-3xl font-bold text-purple-600">
            {currencySymbol}{costs.perHour.toFixed(2)}
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center p-6 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl"
        >
          <div className="text-gray-600 text-sm mb-2 flex items-center justify-center gap-1">
            <span className="text-xl">📅</span>
            <span>每天</span>
          </div>
          <div className="text-3xl font-bold text-pink-600">
            {currencySymbol}{costs.perDay.toFixed(2)}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
