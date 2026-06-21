import { useState } from 'react';
import Scene from '../components/Scene';
import ParticlesBackground from '../components/ParticlesBackground';

function Home() {


const [ counter, setCounter]=useState(0);

const countTitle = (count) => {

 if (count === 0) return 'Sistemi başlat !';
  if (count < 5) return 'Teknoloji meraklısı';
  if (count < 12) return 'Merak ediyor musun? Devam et...';
  if (count < 20) return 'Durma, az kaldı!';
  if (count < 30) return 'Dijital Dönüşümcü';
  if (count < 40) return 'Sistem Mimarı';
  if (count < 50) return 'Bulut Öncüsü';
  return 'Dijital Dönüşümün Tam Adresi! ';
};

  const handleCounterClick = () => {
    setCounter(prev => prev + 1);
  };


  const handleReset = () => {
    setCounter(0);
  };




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


  {/* Divider */}
  <div className='w-full flex items-center justify-center py-8 px-20 bg-gray-900'>
    <div className='relative w-full h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent'>
      <div className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-blue-400 rotate-45' />
      <div className='absolute left-1/4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-blue-400/50 rotate-45' />
      <div className='absolute left-3/4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-blue-400/50 rotate-45' />
    </div>
  </div>


        {/*Hareketli arka plan */}
    <div className='relative w-screen min-h-screen'>
    <ParticlesBackground />
    <div className='absolute inset-0 z-10 flex flex-col items-center justify-center px-20'>
    <h2 className='text-5xl font-bold text-white mb-16'>Neler Sunuyoruz?</h2>
    <div className='flex gap-8 w-full'>
      
    <div className='flex-1 border border-blue-400/30 rounded-2xl p-8 backdrop-blur-l hover:border-blue-400 transition-all duration-300'>
        <h3 className='text-2xl font-semibold text-white mb-4'>Web Geliştirme</h3>
        <p className='text-gray-400 leading-relaxed'> React, Next.js ve modern web teknolojileri ile hızlı, ölçeklenebilir ve 
      kullanıcı dostu uygulamalar geliştiriyoruz. SEO uyumlu yapılar ve 
      performans odaklı mimari ile rakiplerinizin önüne geçin.</p>
      </div>

      <div className='flex-1 border border-blue-400/30 rounded-2xl p-8 backdrop-blur-l hover:border-blue-400 transition-all duration-300'>
        <h3 className='text-2xl font-semibold text-white mb-4'>Bulut Çözümleri</h3>
        <p className='text-gray-400 leading-relaxed'> AWS, Google Cloud ve Azure altyapıları ile verilerinizi güvende tutun. 
      Otomatik yedekleme, yüksek erişilebilirlik ve 7/24 izleme ile 
      işiniz hiç durmadan devam eder.</p>
      </div>

      <div className='flex-1 border border-blue-400/30 rounded-2xl p-8 backdrop-blur-l hover:border-blue-400 transition-all duration-300'>
        <h3 className='text-2xl font-semibold text-white mb-4'>Mobil Uygulama</h3>
        <p className='text-gray-400 leading-relaxed'>React Native ile iOS ve Android için tek kod tabanından native 
      performanslı uygulamalar üretiyoruz. Kullanıcı deneyimini 
      ön planda tutarak markanızı ceplere taşıyoruz.</p>
      </div>

    </div>
 


<div className='flex flex-col items-center gap-4  mt-18 mb-12 w-full max-w-l'>
            <div className='flex items-center gap-6 bg-blue-500/10 border border-blue-400/20 rounded-2xl p-4 backdrop-blur-md w-full transition-all duration-300 hover:border-blue-400/40 justify-center shadow-lg shadow-blue-500/5'>
              <div className='flex flex-col items-center'>
                <span className='text-s font-semibold uppercase tracking-wider text-blue-400'>İnovasyon Gücü</span>
                <span className='text-xl font-bold text-white mt-1 min-w-[60px] text-center'>{counter}</span>
              </div>
                <div className='h-10 w-[1px] bg-blue-400/20' />
                <div className='flex flex-col justify-center text-center'>
                  <span className='text-s font-semibold uppercase tracking-wider text-gray-400'>Mevcut Statü</span>
                  <span className='text-base font-medium text-gray-200   min-w-[300px]  mt-1 transition-all duration-300'>
                    {countTitle(counter)}
                  </span>
                </div>
              <div className='h-10 w-[1px] bg-blue-400/20' />
              <button
                onClick={handleCounterClick}
                className='bg-blue-500 hover:bg-blue-600 text-white font-medium px-5 py-2 rounded-xl transition-all duration-300 active:scale-95 shadow-md shadow-blue-500/20 text-sm'
              >
                Arttır
              </button>

              <button
                  onClick={handleReset}
                  className='bg-gray-800 hover:bg-grey-950/40 border border-gray-700 hover:border-blue-500/50 text-gray-400 hover:text-blue-400 font-medium px-3 py-2 rounded-xl transition-all duration-300 active:scale-95 text-sm'
                  title="Sistemi Sıfırla"
                >
                 Sıfırla
                </button>
            </div>
          </div>

</div>
</div>
    </>
  )
}

export default Home 
