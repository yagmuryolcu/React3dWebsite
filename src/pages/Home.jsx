import { useState } from 'react';
import Scene from '../components/Scene';

function Home() {

  return (
    <>
       <div className='w-screen h-screen bg-gray-900 flex items-center'>
      <div className='w-1/2 h-full flex flex-col items-start justify-center px-12'>
      <h1 className='text-4xl mt-16 font-medium text-white leading-tight'>Dijital Çözümler</h1>
      <p className='text-white text-xl mt-10 leading-relaxed'> Modern teknoloji ile işinizi bir üst seviyeye taşıyın. 
    Hızlı, güvenilir ve ölçeklenebilir dijital çözümlerle 
    geleceğe hazır olun.</p>

    <p className=' text-white text-xl mt-14 leading-relaxed'>
    Web, mobil ve bulut teknolojilerini bir arada kullanarak 
  işletmenize özel çözümler üretiyoruz. Verilerinizi güvenle 
  bulutta saklayın, her yerden erişin. Kesintisiz yedekleme 
  ve yüksek erişilebilirlik ile verileriniz her zaman güvende. 
  Siz işinize odaklanın, teknolojiyi bize bırakın.
</p>
<button
  className='mt-16 relative overflow-hidden bg-transparent border-3 border-blue-400 text-blue-400 hover:text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300 active:scale-95'
  onMouseMove={(e) => {
    const btn = e.currentTarget
    const rect = btn.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    btn.style.setProperty('--x', `${x}px`)
    btn.style.setProperty('--y', `${y}px`)
  }}
  style={{
    background: 'radial-gradient(circle at var(--x, 50%) var(--y, 50%), rgba(96,165,250,0.3) 0%, transparent 60%)'
  }}
>
  Keşfedin →
</button>
      </div>

      <div className='w-1/2 h-full'>
        <Scene />
      </div>
    </div>
      
    </>
  )
}

export default Home
