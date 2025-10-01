import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function OdishaMarketplace({ language = 'eng' }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState([]);

  const translations = {
    eng: {
      pageTitle: "Odisha Handicrafts Marketplace",
      subtitle: "Support Local Artisans & Craftspeople",
      categories: {
        all: "All Products",
        paintings: "Pattachitra Paintings",
        textiles: "Sambalpuri Textiles",
        artifacts: "Traditional Artifacts",
        jewelry: "Silver Filigree"
      },
      addToCart: "Add to Cart",
      viewCart: "View Cart",
      backToHome: "Back to Heritage Sites",
      cartItems: "items in cart",
      products: [
        {
          id: 1,
          name: "Pattachitra - Lord Jagannath",
          category: "paintings",
          price: "₹2,500",
          description: "Hand-painted traditional Pattachitra depicting Lord Jagannath",
          artist: "Raghurajpur Village Artisan",
          image: "/src/assets/pattachitra1.jpeg"
        },
        {
          id: 2,
          name: "Sambalpuri Saree - Bomkai",
          category: "textiles",
          price: "₹4,200",
          description: "Pure silk Sambalpuri saree with traditional Bomkai weave",
          artist: "Sonepur Weavers Cooperative",
          image: "/src/assets/saree1.webp"
        },
        {
          id: 3,
          name: "Dhokra Horse Figurine",
          category: "artifacts",
          price: "₹1,800",
          description: "Ancient lost-wax casting technique brass horse",
          artist: "Tribal Artisan, Keonjhar",
          image: "/src/assets/dhokra1.jpg"
        },
        {
          id: 4,
          name: "Silver Filigree Pendant",
          category: "jewelry",
          price: "₹3,500",
          description: "Intricate silver filigree work pendant with traditional motifs",
          artist: "Cuttack Silver Artisan",
          image: "/src/assets/filigree1.webp"
        },
        {
          id: 5,
          name: "Pattachitra - Konark Wheel",
          category: "paintings",
          price: "₹3,200",
          description: "Detailed Pattachitra of the iconic Konark Sun Temple wheel",
          artist: "Raghurajpur Village Artisan",
          image: "/src/assets/pattachitra2.jpg"
        },
        {
          id: 6,
          name: "Sambalpuri Dupatta",
          category: "textiles",
          price: "₹1,500",
          description: "Cotton dupatta with traditional Sambalpuri Ikat design",
          artist: "Bargarh Weavers",
          image: "/src/assets/dupatta1.jpg"
        },
        {
          id: 7,
          name: "Stone Carved Ganesha",
          category: "artifacts",
          price: "₹5,600",
          description: "Hand-carved stone Ganesha in traditional Odia style",
          artist: "Bhubaneswar Stone Carver",
          image: "/src/assets/stone1.jpg"
        },
        {
          id: 8,
          name: "Silver Filigree Earrings",
          category: "jewelry",
          price: "₹2,200",
          description: "Delicate silver filigree earrings with peacock design",
          artist: "Cuttack Silver Artisan",
          image: "/src/assets/filigree2.jpg"
        },
        {
          id: 9,
          name: "Palm Leaf Engraving",
          category: "artifacts",
          price: "₹1,200",
          description: "Traditional palm leaf manuscript art with ancient script",
          artist: "Puri Palm Leaf Artist",
          image: "/src/assets/palm1.jpg"
        },
        {
          id: 10,
          name: "Sambalpuri Bedsheet Set",
          category: "textiles",
          price: "₹2,800",
          description: "Cotton bedsheet with pillow covers in Sambalpuri design",
          artist: "Sambalpur Weavers Society",
          image: "/src/assets/bedsheet1.jpg"
        },
        {
          id: 11,
          name: "Pattachitra - Radha Krishna",
          category: "paintings",
          price: "₹4,500",
          description: "Elaborate Pattachitra depicting Radha and Krishna",
          artist: "Master Artisan, Raghurajpur",
          image: "/src/assets/pattachitra3.jpg"
        },
        {
          id: 12,
          name: "Terracotta Temple Model",
          category: "artifacts",
          price: "₹980",
          description: "Miniature terracotta model of Lingaraj Temple",
          artist: "Bhubaneswar Terracotta Artist",
          image: "/src/assets/terracotta1.jpg"
        }
      ]
    },
    odia: {
      pageTitle: "ଓଡ଼ିଶା ହସ୍ତଶିଳ୍ପ ବଜାର",
      subtitle: "ସ୍ଥାନୀୟ କାରିଗର ଓ ଶିଳ୍ପୀମାନଙ୍କୁ ସମର୍ଥନ କରନ୍ତୁ",
      categories: {
        all: "ସମସ୍ତ ଉତ୍ପାଦ",
        paintings: "ପଟ୍ଟଚିତ୍ର",
        textiles: "ସମ୍ବଲପୁରୀ ବସ୍ତ୍ର",
        artifacts: "ପାରମ୍ପରିକ କଳାକୃତି",
        jewelry: "ରୂପା ତାର କାମ"
      },
      addToCart: "କାର୍ଟରେ ଯୋଡନ୍ତୁ",
      viewCart: "କାର୍ଟ ଦେଖନ୍ତୁ",
      backToHome: "ଐତିହ୍ୟ ସ୍ଥାନକୁ ଫେରନ୍ତୁ",
      cartItems: "କାର୍ଟରେ ଆଇଟମ୍",
      products: [
        {
          id: 1,
          name: "ପଟ୍ଟଚିତ୍ର - ଜଗନ୍ନାଥ",
          category: "paintings",
          price: "₹2,500",
          description: "ହାତରେ ଅଙ୍କିତ ପାରମ୍ପରିକ ପଟ୍ଟଚିତ୍ର ଜଗନ୍ନାଥଙ୍କ ଚିତ୍ର",
          artist: "ରଘୁରାଜପୁର ଗ୍ରାମ ଶିଳ୍ପୀ",
          image: "/src/assets/pattachitra1.jpg"
        },
        {
          id: 2,
          name: "ସମ୍ବଲପୁରୀ ଶାଢ଼ୀ - ବୋମକାଇ",
          category: "textiles",
          price: "₹4,200",
          description: "ଶୁଦ୍ଧ ରେଶମ ସମ୍ବଲପୁରୀ ଶାଢ଼ୀ ବୋମକାଇ ବୁଣା ସହିତ",
          artist: "ସୋନପୁର ବୁଣାକାର ସମବାୟ",
          image: "/src/assets/saree1.jpg"
        },
        {
          id: 3,
          name: "ଢୋକରା ଘୋଡ଼ା ମୂର୍ତ୍ତି",
          category: "artifacts",
          price: "₹1,800",
          description: "ପ୍ରାଚୀନ ମହମ-କାଷ୍ଟିଂ କୌଶଳ ପିତ୍ତଳ ଘୋଡ଼ା",
          artist: "ଆଦିବାସୀ ଶିଳ୍ପୀ, କେନ୍ଦୁଝର",
          image: "/src/assets/dhokra1.jpg"
        },
        {
          id: 4,
          name: "ରୂପା ତାର କାମ ପେଣ୍ଡାଣ୍ଟ",
          category: "jewelry",
          price: "₹3,500",
          description: "ପାରମ୍ପରିକ ମୋଟିଫ ସହିତ ଜଟିଳ ରୂପା ତାର କାମ",
          artist: "କଟକ ରୂପା ଶିଳ୍ପୀ",
          image: "/src/assets/filigree1.jpg"
        },
        {
          id: 5,
          name: "ପଟ୍ଟଚିତ୍ର - କୋଣାର୍କ ଚକ",
          category: "paintings",
          price: "₹3,200",
          description: "ପ୍ରସିଦ୍ଧ କୋଣାର୍କ ସୂର୍ଯ୍ୟ ମନ୍ଦିର ଚକ୍ରର ବିସ୍ତୃତ ପଟ୍ଟଚିତ୍ର",
          artist: "ରଘୁରାଜପୁର ଗ୍ରାମ ଶିଳ୍ପୀ",
          image: "/src/assets/pattachitra2.jpg"
        },
        {
          id: 6,
          name: "ସମ୍ବଲପୁରୀ ଦୁପଟା",
          category: "textiles",
          price: "₹1,500",
          description: "ପାରମ୍ପରିକ ସମ୍ବଲପୁରୀ ଇକତ୍ ଡିଜାଇନ୍ ସହିତ ସୂତା ଦୁପଟା",
          artist: "ବରଗଡ଼ ବୁଣାକାର",
          image: "/src/assets/dupatta1.jpg"
        },
        {
          id: 7,
          name: "ପଥର ଖୋଦିତ ଗଣେଶ",
          category: "artifacts",
          price: "₹5,600",
          description: "ପାରମ୍ପରିକ ଓଡ଼ିଆ ଶୈଳୀରେ ହାତରେ ଖୋଦିତ ପଥର ଗଣେଶ",
          artist: "ଭୁବନେଶ୍ୱର ପଥର ଖୋଦକ",
          image: "/src/assets/stone1.jpg"
        },
        {
          id: 8,
          name: "ରୂପା ତାର କାମ କାନଫୁଲ",
          category: "jewelry",
          price: "₹2,200",
          description: "ମୟୂର ଡିଜାଇନ୍ ସହିତ ସୂକ୍ଷ୍ମ ରୂପା ତାର କାମ କାନଫୁଲ",
          artist: "କଟକ ରୂପା ଶିଳ୍ପୀ",
          image: "/src/assets/filigree2.jpg"
        },
        {
          id: 9,
          name: "ତାଳପତ୍ର ଖୋଦାଇ",
          category: "artifacts",
          price: "₹1,200",
          description: "ପ୍ରାଚୀନ ଲିପି ସହିତ ପାରମ୍ପରିକ ତାଳପତ୍ର ପାଣ୍ଡୁଲିପି କଳା",
          artist: "ପୁରୀ ତାଳପତ୍ର ଶିଳ୍ପୀ",
          image: "/src/assets/palm1.jpg"
        },
        {
          id: 10,
          name: "ସମ୍ବଲପୁରୀ ବେଡସିଟ୍ ସେଟ୍",
          category: "textiles",
          price: "₹2,800",
          description: "ସମ୍ବଲପୁରୀ ଡିଜାଇନ୍ରେ ତକିଆ କଭର ସହିତ ସୂତା ବେଡସିଟ୍",
          artist: "ସମ୍ବଲପୁର ବୁଣାକାର ସମାଜ",
          image: "/src/assets/bedsheet1.jpg"
        },
        {
          id: 11,
          name: "ପଟ୍ଟଚିତ୍ର - ରାଧା କୃଷ୍ଣ",
          category: "paintings",
          price: "₹4,500",
          description: "ରାଧା ଏବଂ କୃଷ୍ଣଙ୍କ ବିସ୍ତୃତ ପଟ୍ଟଚିତ୍ର",
          artist: "ମାଷ୍ଟର ଶିଳ୍ପୀ, ରଘୁରାଜପୁର",
          image: "/src/assets/pattachitra3.jpg"
        },
        {
          id: 12,
          name: "ମାଟି ମନ୍ଦିର ମଡେଲ୍",
          category: "artifacts",
          price: "₹980",
          description: "ଲିଙ୍ଗରାଜ ମନ୍ଦିରର କ୍ଷୁଦ୍ର ମାଟି ମଡେଲ୍",
          artist: "ଭୁବନେଶ୍ୱର ମାଟି ଶିଳ୍ପୀ",
          image: "/src/assets/terracotta1.jpg"
        }
      ]
    }
  };

  const currentTranslation = translations[language];

  const filteredProducts = selectedCategory === 'all' 
    ? currentTranslation.products 
    : currentTranslation.products.filter(p => p.category === selectedCategory);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const containerStyle = {
    minHeight: '100vh',
    width: '100vw',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#0a0a0a'
  };

  const backgroundStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '200%',
    height: '100%',
    backgroundImage: "url('/shop.png')",
    backgroundSize: '50% 100%',
    backgroundRepeat: 'repeat-x',
    backgroundPosition: 'left center',
    filter: 'blur(3px) brightness(0.3)',
    zIndex: 0,
    animation: 'slideRight 40s linear infinite'
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 1,
    padding: '2rem 1rem',
    maxWidth: '1400px',
    margin: '0 auto'
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '3rem',
    color: '#fff'
  };

  const titleStyle = {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    background: 'linear-gradient(135deg, #ff6b6b, #ffd93d, #6bcf7f)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit'
  };

  const subtitleStyle = {
    fontSize: '1.2rem',
    color: '#aaa',
    fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit'
  };

  const navBarStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem',
    backgroundColor: 'rgba(26, 26, 26, 0.9)',
    padding: '1rem 1.5rem',
    borderRadius: '15px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  };

  const categoryContainerStyle = {
    display: 'flex',
    gap: '0.75rem',
    flexWrap: 'wrap'
  };

  const categoryButtonStyle = (isActive) => ({
    padding: '0.6rem 1.2rem',
    border: isActive ? '2px solid #ff6b6b' : '2px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '25px',
    backgroundColor: isActive ? 'rgba(255, 107, 107, 0.2)' : 'rgba(255, 255, 255, 0.05)',
    color: isActive ? '#ff6b6b' : '#fff',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontSize: '0.9rem',
    fontWeight: '600',
    fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit'
  });

  const cartButtonStyle = {
    padding: '0.6rem 1.5rem',
    backgroundColor: '#ff6b6b',
    color: '#fff',
    border: 'none',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)',
    fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit'
  };

  const backButtonStyle = {
    padding: '0.6rem 1.5rem',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: '#fff',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    display: 'inline-block',
    fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit'
  };

  const productsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '2rem',
    marginBottom: '3rem'
  };

  const productCardStyle = {
    backgroundColor: 'rgba(26, 26, 26, 0.9)',
    borderRadius: '15px',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)'
  };

  const productImageStyle = {
    width: '100%',
    height: '250px',
    backgroundColor: '#333',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#666',
    fontSize: '3rem',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  };

  const productInfoStyle = {
    padding: '1.5rem'
  };

  const productNameStyle = {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: '0.5rem',
    fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit'
  };

  const productDescStyle = {
    fontSize: '0.9rem',
    color: '#aaa',
    marginBottom: '0.5rem',
    lineHeight: '1.4',
    fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit'
  };

  const artistStyle = {
    fontSize: '0.85rem',
    color: '#888',
    fontStyle: 'italic',
    marginBottom: '1rem',
    fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit'
  };

  const priceRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '1rem'
  };

  const priceStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#ffd93d'
  };

  const addButtonStyle = {
    padding: '0.6rem 1.2rem',
    backgroundColor: '#6bcf7f',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    fontFamily: language === 'odia' ? '"Noto Sans Oriya", sans-serif' : 'inherit'
  };

  const handleProductHover = (e, isEntering) => {
    if (isEntering) {
      e.currentTarget.style.transform = 'translateY(-8px)';
      e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 107, 107, 0.3)';
      e.currentTarget.style.borderColor = 'rgba(255, 107, 107, 0.5)';
    } else {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    }
  };

  return (
    <div style={containerStyle}>
      <div style={backgroundStyle}></div>
      
      <div style={contentStyle}>
        <header style={headerStyle}>
          <h1 style={titleStyle}>{currentTranslation.pageTitle}</h1>
          <p style={subtitleStyle}>{currentTranslation.subtitle}</p>
        </header>

        <nav style={navBarStyle}>
          <div style={categoryContainerStyle}>
            {Object.entries(currentTranslation.categories).map(([key, label]) => (
              <button
                key={key}
                style={categoryButtonStyle(selectedCategory === key)}
                onClick={() => setSelectedCategory(key)}
                onMouseEnter={(e) => {
                  if (selectedCategory !== key) {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== key) {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Link to="/" style={backButtonStyle}>
              {currentTranslation.backToHome}
            </Link>
            <button 
              style={cartButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 107, 107, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';
              }}
            >
              {currentTranslation.viewCart} ({cart.length})
            </button>
          </div>
        </nav>

        <div style={productsGridStyle}>
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              style={productCardStyle}
              onMouseEnter={(e) => handleProductHover(e, true)}
              onMouseLeave={(e) => handleProductHover(e, false)}
            >
              <div 
                style={{
                  ...productImageStyle,
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${product.image})`
                }}
              >
                🎨
              </div>
              <div style={productInfoStyle}>
                <h3 style={productNameStyle}>{product.name}</h3>
                <p style={productDescStyle}>{product.description}</p>
                <p style={artistStyle}>By: {product.artist}</p>
                <div style={priceRowStyle}>
                  <span style={priceStyle}>{product.price}</span>
                  <button 
                    style={addButtonStyle}
                    onClick={() => addToCart(product)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                      e.currentTarget.style.backgroundColor = '#5ab56a';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.backgroundColor = '#6bcf7f';
                    }}
                  >
                    {currentTranslation.addToCart}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Oriya:wght@400;600;700&display=swap');
        
        @keyframes slideRight {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @media (max-width: 768px) {
          h1 {
            font-size: 2rem !important;
          }
          
          nav {
            flex-direction: column;
            align-items: stretch !important;
          }
          
          .category-container {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}

export default OdishaMarketplace;