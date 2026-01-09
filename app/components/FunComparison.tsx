'use client';

import { motion } from 'framer-motion';
import type { CostBreakdown } from '@/lib/calculations';
import { generateComparisons } from '@/lib/calculations';

interface FunComparisonProps {
  costs: CostBreakdown | null;
  currency: 'USD' | 'CNY';
}

export default function FunComparison({ costs, currency }: FunComparisonProps) {
  if (!costs) return null;
  
  const comparisons = generateComparisons(costs.perSecond);
  const currencySymbol = currency === 'USD' ? '$' : '¥';
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center gap-2">
        <span className="text-3xl">🎭</span>
        相当于...
      </h3>
      
      <div className="space-y-3">
        {comparisons.map((comp, index) => (
          <motion.div 
            key={index}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{comp.icon}</span>
              <span className="text-gray-700 font-medium">{comp.text}</span>
            </div>
            <span className="text-xl font-bold text-purple-600">
              ≈ {currencySymbol}{comp.cost}
            </span>
          </motion.div>
        ))}
      </div>
      
      {/* 轻焦虑文案 */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl text-center"
      >
        <p className="text-sm text-gray-700">
          ⏱️ <span className="font-semibold">每次"想问题"，都在计费...</span>
        </p>
      </motion.div>
    </motion.div>
  );
}
