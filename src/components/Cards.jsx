import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Cards({ language = 'eng' }) {
  const [showModal, setShowModal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const translations = {
    eng: {
      places: [
        { name: "Sun Temple, Konark", description: "Marvel at the architectural brilliance of the 13th-century Sun Temple, a UNESCO World Heritage Site.", image: '/src/assets/konark.jpg' },
        { name: "Jagannath Temple, Puri", description: "Experience the spiritual aura of one of India's most sacred pilgrimage sites.", image: '/src/assets/jagannath.png' },
        { name: "Lingaraj Temple, Bhubaneswar", description: "Admire the grandeur of Odisha's largest temple, dedicated to Lord Shiva.", image: '/src/assets/lingraj.jpeg' },
        { name: "Udayagiri Caves", description: "Explore ancient rock-cut caves with intricate carvings and historical significance.", image: '/src/assets/card5.jpg' },
        { name: "Diamond Triangle (Buddhist Circuit)", description: "Discover the tranquil Buddhist sites of Lalitgiri, Ratnagiri, and Udayagiri.", image: '/src/assets/cave.png' },
        { name: "Dhauli Shanti Stupa", description: "Visit the serene white peace pagoda marking the site of the historic Kalinga War.", image: '/src/assets/card2.jpeg' }
      ],
      modalTitle: "Choose Experience Mode",
      vrButton: "VR Mode",
      arButton: "AR Mode",
      cancelButton: "Cancel",
      exploreText: "Explore the unknown facts 👇",
      funFact: "💡 Sun Temple was designed as a massive chariot with 24 wheels pulled by 7 horses, and how its architecture was so precise that sunrise would illuminate the main deity!"
    },
    odia: {
      places: [
        { name: "ସୂର୍ଯ୍ୟ ମନ୍ଦିର, କୋଣାର୍କ", description: "୧୩ଶ ଶତାବ୍ଦୀର ସୂର୍ଯ୍ୟ ମନ୍ଦିରର ସ୍ଥାପତ୍ୟ ଉତ୍କର୍ଷତାରେ ବିସ୍ମିତ ହୁଅନ୍ତୁ, ଏକ ୟୁନେସ୍କୋ ବିଶ୍ୱ ଐତିହ୍ୟ ସ୍ଥଳ।", image: '/src/assets/konark.jpg' },
        { name: "ଜଗନ୍ନାଥ ମନ୍ଦିର, ପୁରୀ", description: "ଭାରତର ଅନ୍ୟତମ ପବିତ୍ର ତୀର୍ଥସ୍ଥଳର ଆଧ୍ୟାତ୍ମିକ ପରିବେଶ ଅନୁଭବ କରନ୍ତୁ।", image: '/src/assets/jagannath.png' },
        { name: "ଲିଙ୍ଗରାଜ ମନ୍ଦିର, ଭୁବନେଶ୍ୱର", description: "ଭଗବାନ ଶିବଙ୍କୁ ଉତ୍ସର୍ଗୀକୃତ ଓଡ଼ିଶାର ବୃହତ୍ତମ ମନ୍ଦିରର ମହିମା ପ୍ରଶଂସା କରନ୍ତୁ।", image: '/src/assets/lingraj.jpeg' },
        { name: "ଉଦୟଗିରି ଗୁମ୍ଫା", description: "ଜଟିଳ ଖୋଦାଇ ଏବଂ ଐତିହାସିକ ମହତ୍ତ୍ୱ ସହିତ ପ୍ରାଚୀନ ପଥର କଟା ଗୁମ୍ଫା ଅନ୍ୱେଷଣ କରନ୍ତୁ।", image: '/src/assets/card5.jpg' },
        { name: "ହୀରକ ତ୍ରିକୋଣ (ବୌଦ୍ଧ ସର୍କିଟ)", description: "ଲଲିତଗିରି, ରତ୍ନଗିରି ଏବଂ ଉଦୟଗିରିର ଶାନ୍ତ ବୌଦ୍ଧ ସ୍ଥାନଗୁଡ଼ିକ ଆବିଷ୍କାର କରନ୍ତୁ।", image: '/src/assets/cave.png' },
        { name: "ଧଉଳି ଶାନ୍ତି ଷ୍ଟୁପା", description: "ଐତିହାସିକ କଳିଙ୍ଗ ଯୁଦ୍ଧର ସ୍ଥାନକୁ ଚିହ୍ନିତ କରୁଥିବା ଶାନ୍ତ ଧଳା ଶାନ୍ତି ପାଗୋଡା ପରିଦର୍ଶନ କରନ୍ତୁ।", image: '/src/assets/card2.jpeg' }
      ],
      modalTitle: "ଅନୁଭବ ମୋଡ୍ ବାଛନ୍ତୁ",
      vrButton: "VR ମୋଡ୍",
      arButton: "AR ମୋଡ୍",
      cancelButton: "ବାତିଲ୍",
      exploreText: "ଅଜ୍ଞାତ ତଥ୍ୟ ଅନ୍ୱେଷଣ କରନ୍ତୁ 👇",
      funFact: "💡 ସୂର୍ଯ୍ୟ ମନ୍ଦିର ୭ଟି ଘୋଡ଼ା ଦ୍ୱାରା ଟାଣାଯାଇଥିବା ୨୪ଟି ଚକ ସହିତ ଏକ ବିଶାଳ ରଥ ଭାବରେ ଡିଜାଇନ୍ କରାଯାଇଥିଲା, ଏବଂ ଏହାର ସ୍ଥାପତ୍ୟ ଏତେ ସଠିକ୍ ଥିଲା ଯେ ସୂର୍ଯ୍ୟୋଦୟ ମୁଖ୍ୟ ଦେବତାଙ୍କୁ ଆଲୋକିତ କରିବ!"
    }
  };

  const currentTranslation = translations[language];

  const handleClick = (e) => { e.preventDefault(); e.stopPropagation(); setShowModal(true); };
  const handleVRMode = () => { setShowModal(false); window.location.href = "https://abhinav-s.itch.io/vr-odisha"; };
  const handleARMode = () => { 
    if (!isMobile) return; // Do nothing on laptop/desktop
    setShowModal(false); 
    alert("AR Mode coming soon!"); 
  };
  const handleCloseModal = () => setShowModal(false);

  const getYouTubeUrl = () => language === 'odia' 
    ? 'https://www.youtube.com/embed/yH103OQoHeM?si=LsPpZRc3d4ROyhd6'
    : 'https://www.youtube.com/embed/zWn3KKp90zE?si=0FLf4Gp27Mhozcb8';

  const containerStyle = { minHeight: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '3rem 1rem', position: 'relative', overflow: 'hidden' };
  const backgroundStyle = { position: 'absolute', top: 0, left: 0, width: '200%', height: '100%', backgroundImage: "url('/bgsite.png')", backgroundSize: '50% 100%', backgroundRepeat: 'repeat-x', backgroundPosition: 'left center', filter: 'blur(3px) brightness(0.5)', zIndex: -2, animation: 'slideRight 40s linear infinite' };
  const vignetteStyle = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.7) 100%)', zIndex: -1 };
  const welcomeImageStyle = { width: '350px', height: '330px', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))', transition: 'transform 0.3s ease, filter 0.3s ease' };
  const cardHolderStyle = { display: 'flex', flexWrap: 'wrap', gap: '65px', justifyContent: 'center', alignItems: 'stretch', width: '100%', maxWidth: '1200px' };
  const cardStyle = { width: '320px', height: '200px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', overflow: 'hidden', transition: 'transform 0.3s ease, box-shadow 0.3s ease, filter 0.3s ease', cursor: 'pointer', backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'flex-end', textDecoration: 'none', color: 'inherit' };
  const contentStyle = { width: '100%', padding: '1rem', background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', color: '#fff' };
  const titleStyle = { fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.3rem', fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit' };
  const descStyle = { fontSize: '0.9rem', color: '#e0e0e0', fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit' };
  const modalOverlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.9)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, animation: 'fadeIn 0.3s ease', padding: '1rem', overflowY: 'auto' };
  const modalContentStyle = { borderRadius: '20px', padding: '2rem', width: '90%', maxWidth: '600px', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)', animation: 'slideUp 0.3s ease', border: '2px solid rgba(255, 255, 255, 0.1)', maxHeight: '90vh', overflowY: 'auto', backgroundSize: 'cover', backgroundPosition: 'center' };
  const modalTitleStyle = { fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '1.5rem', textAlign: 'center', fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit' };
  const buttonContainerStyle = { display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' };
  const buttonStyle = { padding: '1rem', fontSize: '1.1rem', fontWeight: 'bold', border: 'none', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.3s ease', fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)' };
  const vrButtonStyle = { ...buttonStyle, background: 'linear-gradient(135deg, #800000 0%, #990000 100%)', color: '#fff' };
  const arButtonStyle = { 
    ...buttonStyle, 
    background: isMobile ? 'linear-gradient(135deg, #FF8C00 0%, #FF4500 100%)' : 'linear-gradient(135deg, #4a4a4a 0%, #2a2a2a 100%)', 
    color: '#fff',
    cursor: isMobile ? 'pointer' : 'not-allowed',
    opacity: isMobile ? 1 : 0.5
  };
  const closeButtonStyle = { ...buttonStyle, background: 'transparent', color: '#999', border: '2px solid #333', marginTop: '0.5rem' };
  const videoContainerStyle = { width: '100%', aspectRatio: '16 / 9', borderRadius: '12px', overflow: 'hidden', marginTop: '1rem', border: '2px solid rgba(255, 255, 255, 0.1)' };

  const handleCardHover = (e, isEntering) => {
    e.currentTarget.style.transform = isEntering ? 'translateY(-5px) scale(1.02)' : 'translateY(0) scale(1)';
    e.currentTarget.style.boxShadow = isEntering ? '0 8px 20px rgba(0,0,0,0.25), 0 0 30px rgba(255,255,255,0.6)' : '0 4px 12px rgba(0,0,0,0.15)';
    e.currentTarget.style.filter = isEntering ? 'drop-shadow(0 0 15px rgba(255,255,255,0.5))' : 'none';
  };

  const handleWelcomeHover = (e, isEntering) => {
    const img = e.currentTarget.querySelector('img');
    img.style.transform = isEntering ? 'scale(1.05) rotate(5deg)' : 'scale(1) rotate(0deg)';
    img.style.filter = isEntering ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.3)) drop-shadow(0 0 20px rgba(255,165,0,0.8))' : 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))';
  };

  return (
    <div style={containerStyle}>
      <div style={backgroundStyle}></div>
      <div style={vignetteStyle}></div>

      <Link to='/' className='cursor-pointer' onMouseEnter={(e) => handleWelcomeHover(e, true)} onMouseLeave={(e) => handleWelcomeHover(e, false)}>
        <img src="/src/assets/welcome.png" style={welcomeImageStyle} alt="Welcome" />
      </Link>

      <div style={cardHolderStyle}>
        {currentTranslation.places.map((place) => (
          <div key={place.name} style={{ ...cardStyle, backgroundImage: `url(${place.image})` }} onMouseEnter={(e) => handleCardHover(e, true)} onMouseLeave={(e) => handleCardHover(e, false)} onClick={handleClick}>
            <div style={contentStyle}>
              <div style={titleStyle}>{place.name}</div>
              <div style={descStyle}>{place.description}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div style={modalOverlayStyle} onClick={handleCloseModal}>
          <div
            style={{
              ...modalContentStyle,
              backgroundImage: `linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.9)), url('/wall_bg.jpg')`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={modalTitleStyle}>{currentTranslation.modalTitle}</h2>

            <div style={buttonContainerStyle}>
              <button style={vrButtonStyle} onClick={handleVRMode} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>{currentTranslation.vrButton}</button>
              <button 
                style={arButtonStyle} 
                onClick={handleARMode} 
                onMouseEnter={(e) => { if (isMobile) e.currentTarget.style.transform = 'scale(1.05)'; }} 
                onMouseLeave={(e) => { if (isMobile) e.currentTarget.style.transform = 'scale(1)'; }}
              >
                {currentTranslation.arButton}
              </button>
            </div>

            <div className="p-4 my-6">
              <div className="flex items-start gap-3">
                <p className="text-amber-100 text-xl md:text-base leading-relaxed" style={{ fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit' }}>
                  {currentTranslation.exploreText}
                </p>
              </div>
            </div>

            <div style={videoContainerStyle}>
              <iframe width="100%" height="100%" src={getYouTubeUrl()} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ display: 'block' }}></iframe>
            </div>

            <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 border-2 border-amber-700/50 rounded-xl p-4 my-6">
              <div className="flex items-start gap-3">
                <span className="text-3xl"></span>
                <p className="text-amber-100 text-sm md:text-base leading-relaxed" style={{ fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit' }}>
                  {currentTranslation.funFact}
                </p>
              </div>
            </div>

            <button style={closeButtonStyle} onClick={handleCloseModal} onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#666'; e.currentTarget.style.color = '#fff'; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#999'; }}>
              {currentTranslation.cancelButton}
            </button>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Oriya:wght@400;700&display=swap');
        
        /* Custom Scrollbar Styles */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.3);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.8);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 1);
        }
        
        /* Firefox Scrollbar */
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 0, 0, 0.8) rgba(0, 0, 0, 0.3);
        }
        
        @keyframes slideRight {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default Cards;