export const PRESET_SERVICES = [
  {
    id: 'chatgpt',
    name: 'ChatGPT Plus',
    priceUSD: 20,
    priceCNY: 145,
    gradient: 'from-green-400 to-emerald-600',
    hoverGradient: 'hover:from-green-500 hover:to-emerald-700'
  },
  {
    id: 'claude',
    name: 'Claude Pro',
    priceUSD: 20,
    priceCNY: 145,
    gradient: 'from-purple-400 to-violet-600',
    hoverGradient: 'hover:from-purple-500 hover:to-violet-700'
  },
  {
    id: 'gemini',
    name: 'Gemini Advanced',
    priceUSD: 19.99,
    priceCNY: 145,
    gradient: 'from-blue-400 to-indigo-600',
    hoverGradient: 'hover:from-blue-500 hover:to-indigo-700'
  },
  {
    id: 'midjourney',
    name: 'Midjourney Standard',
    priceUSD: 30,
    priceCNY: 217,
    gradient: 'from-pink-400 to-rose-600',
    hoverGradient: 'hover:from-pink-500 hover:to-rose-700'
  }
] as const;

export const EXCHANGE_RATE = {
  USD_TO_CNY: 7.25
};
