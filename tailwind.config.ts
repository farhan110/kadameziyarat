import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}','./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        k: {
          bg:'#060810', bg2:'#0c0f1a', bg3:'#111528',
          gold:'#d4a843', gold2:'#c9a84c', goldL:'#e8d5a0',
          green:'#0a7b4f', greenD:'#064a2f', greenL:'#10b981',
          teal:'#0d5c5c', teal2:'#0a4545',
          tx:'#f5f0e8', mu:'#8a9ab5', dm:'#5a6a85',
          card:'rgba(255,255,255,0.03)', bd:'rgba(212,168,67,0.12)', bd2:'rgba(212,168,67,0.25)',
        },
      },
      fontFamily: { grotesk:['var(--font-grotesk)','sans-serif'], inter:['var(--font-inter)','sans-serif'] },
    },
  },
  plugins: [],
}
export default config
