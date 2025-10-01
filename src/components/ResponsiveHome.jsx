import React, { useState } from 'react'
import btn from '../../src/assets/btn000.png'
import btn2 from '../../src/assets/btn2.png'
import btn3 from '../../src/assets/btn3.png'
import btn1 from '../../src/assets/btn1.png'
import { Link } from 'react-router-dom'

function ResponsiveHome({ language = 'eng', setLanguage }) {
  const [currentLang, setCurrentLang] = useState(language)
  const [isClicked, setIsClicked] = useState({
    experience: false,
    rewards: false,
    shop: false
  })

  const translations = {
    eng: {
      experienceOdisha: 'Experience Odisha',
      rewards: 'Rewards',
      shop: 'Shop',
      heritage: "Inspired by Odisha's Pattachitra, Pipili Appliqué & Saura art-celebrating our heritage"
    },
    odia: {
      experienceOdisha: 'ଓଡିଶାର ଅଭିଜ୍ଞତା ନିଅନ୍ତୁ',
      rewards: 'ପୁରସ୍କାରଗୁଡ଼ିକ',
      shop: 'ଦୋକାନ',
      heritage: "ଓଡ଼ିଶାର ପଟ୍ଟଚିତ୍ର, ପିପିଲି ଆପ୍ଲିକ୍ୟୁ ଏବଂ ସୌରା କଳା ଦ୍ୱାରା ଅନୁପ୍ରାଣିତ - ଆମର ଐତିହ୍ୟକୁ ପାଳନ କରୁଛି"
    }
  }

  const handleLanguageChange = (lang) => {
    setCurrentLang(lang)
    if (setLanguage) setLanguage(lang)
  }
const handleButtonClick = (buttonType) => {
  // Small delay before the click effect
  setTimeout(() => {
    setIsClicked(prev => ({ ...prev, [buttonType]: true }))

    // Remove the effect after 600ms
    setTimeout(() => setIsClicked(prev => ({ ...prev, [buttonType]: false })), 600)
  }, 100) // 100ms delay before effect starts
}



  const t = translations[currentLang]

  return (
    <>
      {/* Mobile Layout - Hidden on md and larger screens */}
      <div className="block md:hidden h-screen w-screen bg-[url('/mobile.png')] bg-cover bg-center">
        {/* Language Toggle */}
        <div className="absolute top-14 right-18 flex gap-3 z-10">
          <button
            onClick={() => handleLanguageChange('eng')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
              currentLang === 'eng'
                ? 'bg-red-900 text-white shadow-lg'
                : 'bg-white/80 text-gray-700 hover:bg-white hover:shadow-md'
            }`}
          >
            ENG
          </button>
          <button
            onClick={() => handleLanguageChange('odia')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
              currentLang === 'odia'
                ? 'bg-red-900 text-white shadow-lg'
                : 'bg-white/80 text-gray-700 hover:bg-white hover:shadow-md'
            }`}
          >
            ଓଡ଼ିଆ
          </button>
        </div>

        <div className='flex flex-col h-screen w-[100%] justify-center items-center gap-10 pt-55'>
          
          {/* Mobile Experience Odisha Button */}
{/* Mobile Experience Odisha Button */}
<Link 
  to='/site-details' 
  onClick={() => handleButtonClick('experience')}
  className={`absolute top-65 right-26 cursor-pointer transform transition-all duration-300 rounded-full overflow-hidden ${
    isClicked.experience 
      ? 'animate-pulse scale-110 shadow-green-500/80 drop-shadow-[0_0_40px_rgba(0,255,0,1)]' 
      : 'hover:scale-105 shadow-2xl hover:shadow-green-900/50 hover:drop-shadow-[0_0_20px_rgba(0,100,0,0.8)] active:scale-95'
  }`}
  style={{
    animation: isClicked.experience ? 'buttonClick 0.6s ease-out' : 'none'
  }}
>

  <img 
    className={`p-0 w-40 transition-all duration-300 ${
      isClicked.experience ? 'brightness-125 saturate-150' : 'hover:brightness-110'
    }`}
    src={btn} 
    alt="Experience Odisha" 
  />
<div className="absolute inset-0 flex items-center justify-center text-center">
  {currentLang === "eng" ? (
    <span 
      className={`mt-8 text-white font-bold text-sm drop-shadow-lg transition-all duration-300 suse-mono-hkd leading-tight ${
        isClicked.experience ? 'scale-110 text-green-700' : ''
      }`}
    >
      Experience <br />
      <span className="block text-lg md:text-xl font-extrabold">
        Odisha
      </span>
    </span>
  ) : (
    <span 
      className={`mt-5 text-white font-bold text-sm text-center px-2 drop-shadow-lg transition-all duration-300 suse-mono-hkd ${
        isClicked.experience ? 'scale-110 text-green-700' : ''
      }`}
    >
      ଓଡିଶାର <br />ଅଭିଜ୍ଞତା ନିଅନ୍ତୁ
    </span>
  )}
</div>
</Link>
          {/* Mobile Heritage Text */}
          <div className="max-w-[320px] absolute top-145 right-6 text-center">
            <p className="text-white text-sm font-medium rounded-lg p-3 bg-blue-950 border border-white/20 shadow-xl pacifico-regular">
              {t.heritage}
            </p>
          </div>
        </div>
      </div>

      {/* Desktop/Tablet Layout - Hidden on mobile */}
      <div className="hidden md:block h-screen w-screen bg-[url('/bg.jpg')] bg-cover bg-center">
        {/* Language Toggle */}
        <div className="absolute top-6 right-6 flex gap-3 z-10">
          <button
            onClick={() => handleLanguageChange('eng')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
              currentLang === 'eng'
                ? 'bg-green-800 text-white shadow-lg'
                : 'bg-white/80 text-gray-700 hover:bg-white hover:shadow-md'
            }`}
          >
            ENG
          </button>
          <button
            onClick={() => handleLanguageChange('odia')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
              currentLang === 'odia'
                ? 'bg-green-800 text-white shadow-lg'
                : 'bg-white/80 text-gray-700 hover:bg-white hover:shadow-md'
            }`}
          >
            ଓଡ଼ିଆ
          </button>
        </div>

        <div className='flex flex-col h-screen w-[100%] justify-center items-center gap-10 pt-55'>
          {/* Desktop Experience Odisha Button */}
          <Link 
            to='/site-details' 
            onClick={() => handleButtonClick('experience')}
            className={`cursor-pointer transform transition-all duration-300 rounded-4xl overflow-hidden relative ${
              isClicked.experience 
                ? 'animate-pulse scale-110 shadow-green-900/70 drop-shadow-[0_0_30px_rgba(0,255,0,1)]' 
                : 'hover:scale-105 shadow-2xl hover:shadow-green-900/50 hover:shadow-2xl filter hover:drop-shadow-[0_0_20px_rgba(0,100,0,0.8)] active:scale-95'
            }`}
            style={{
              animation: isClicked.experience ? 'buttonClick 0.6s ease-out' : 'none'
            }}
          >
            <img 
              className={`p-0 w-85 transition-all duration-300 ${
                isClicked.experience ? 'brightness-125 saturate-150' : 'hover:brightness-110'
              }`}
              src={btn3} 
              alt="Experience Odisha" 
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-red-900 font-bold text-xl md:text-2xl text-center px-4 drop-shadow-lg pl-16">
                {t.experienceOdisha}
              </span>
            </div>
          </Link>

          {/* Desktop Rewards and Shop Buttons */}
          <div className='flex gap-8'>
            <Link 
              to='/' 
              onClick={() => handleButtonClick('rewards')}
              className={`cursor-pointer w-65 transform transition-all duration-300 rounded-4xl overflow-hidden relative ${
                isClicked.rewards 
                  ? 'animate-pulse scale-110 shadow-blue-900/70 drop-shadow-[0_0_30px_rgba(59,130,246,1)]' 
                  : 'hover:scale-105 shadow-xl hover:shadow-blue-900/50 filter hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.7)] active:scale-95'
              }`}
              style={{
                animation: isClicked.rewards ? 'buttonClick 0.6s ease-out' : 'none'
              }}
            >
              <img 
                className={`w-65 transition-all duration-300 ${
                  isClicked.rewards ? 'brightness-125 saturate-150' : 'hover:brightness-110'
                }`}
                src={btn1} 
                alt="Rewards" 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-red-900 pl-10 font-bold text-lg md:text-xl text-center px-2 drop-shadow-lg">
                  {t.rewards}
                </span>
              </div>
            </Link>
            
            <Link 
  to='/shop' 
  onClick={() => handleButtonClick('shop')}
  className={`cursor-pointer transform transition-all duration-300 rounded-4xl overflow-hidden relative ${
    isClicked.shop 
      ? 'animate-pulse scale-110 shadow-red-800/70 drop-shadow-[0_0_30px_rgba(239,68,68,1)]' 
      : 'hover:scale-105 shadow-xl hover:shadow-red-800/50 filter hover:drop-shadow-[0_0_15px_rgba(239,68,68,0.7)] active:scale-95'
  }`}
  style={{
    animation: isClicked.shop ? 'buttonClick 0.6s ease-out' : 'none'
  }}
>
  <img 
    className={`w-65 transition-all duration-300 ${
      isClicked.shop ? 'brightness-125 saturate-150' : 'hover:brightness-110'
    }`}
    src={btn2} 
    alt="Shop" 
  />
  <div className="absolute inset-0 flex items-center justify-center">
    <span className="text-red-900 font-bold text-lg md:text-xl text-center px-2 drop-shadow-lg">
      {t.shop}
    </span>
  </div>
</Link>

          </div>

          {/* Desktop Heritage Text */}
          <div className="max-w-[500px] text-center px-6 mt-6">
            <p className="text-blue-950 text-lg md:text-xl font-medium rounded-lg px-6 py-4 backdrop-blur-sm border border-white/20 shadow-xl pacifico-regular">
              {t.heritage}
            </p>
          </div>
        </div>
      </div>

      {/* Custom CSS for the click animation */}
      <style jsx>{`
        @keyframes buttonClick {
          0% {
            transform: scale(1);
            filter: brightness(1) saturate(1);
          }
          25% {
            transform: scale(0.95);
            filter: brightness(1.3) saturate(1.5);
          }
          50% {
            transform: scale(1.1);
            filter: brightness(1.5) saturate(2);
          }
          75% {
            transform: scale(1.05);
            filter: brightness(1.2) saturate(1.3);
          }
          100% {
            transform: scale(1);
            filter: brightness(1) saturate(1);
          }
        }
      `}</style>
    </>
  )
}

export default ResponsiveHome