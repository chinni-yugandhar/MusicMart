import React, { useState, useEffect, useRef } from 'react';
import { useProduct } from '../../context/ProductContext';
import Hero from '../../components/Hero/Hero';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import ProductCard from '../../components/ProductCard/ProductCard';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import { 
  FiShield, FiTruck, FiSmile, FiPlay, FiPause, FiSkipForward, 
  FiSkipBack, FiVolume2, FiMusic 
} from 'react-icons/fi';

const Home = () => {
  const { products, categories, loading } = useProduct();

  // Audio Player states
  const demoTracks = [
    {
      id: 1,
      title: "Fender Stratocaster Classic Tone",
      artist: "Lead Guitar Demo",
      duration: "0:42",
      image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=200&auto=format&fit=crop&q=60",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
      id: 2,
      title: "Grand Piano Concert Nocturne",
      artist: "Yamaha Keyboard Demo",
      duration: "1:05",
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=200&auto=format&fit=crop&q=60",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
      id: 3,
      title: "Roland V-Drums Solid Groove",
      artist: "Percussion Session",
      duration: "0:50",
      image: "https://images.unsplash.com/photo-1524412519660-a79b06a1bb29?w=200&auto=format&fit=crop&q=60",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
      id: 4,
      title: "XD Analog Synthwave Loop",
      artist: "Korg Synthesizer Demo",
      duration: "1:15",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=200&auto=format&fit=crop&q=60",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    }
  ];

  const [currentTrack, setCurrentTrack] = useState(demoTracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef(null);

  // Initialize Audio
  useEffect(() => {
    audioRef.current = new Audio(currentTrack.audioUrl);
    
    const handleTimeUpdate = () => {
      setCurrentTime(audioRef.current.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audioRef.current.duration);
    };

    const handleEnded = () => {
      handleNextTrack();
    };

    audioRef.current.addEventListener('timeupdate', handleTimeUpdate);
    audioRef.current.addEventListener('loadedmetadata', handleLoadedMetadata);
    audioRef.current.addEventListener('ended', handleEnded);

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeEventListener('timeupdate', handleTimeUpdate);
        audioRef.current.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audioRef.current.removeEventListener('ended', handleEnded);
      }
    };
  }, [currentTrack]);

  // Handle Play/Pause
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTrackSelect = (track) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setCurrentTrack(track);
    setIsPlaying(true);
    setCurrentTime(0);
  };

  const handleNextTrack = () => {
    const currentIndex = demoTracks.findIndex(t => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % demoTracks.length;
    handleTrackSelect(demoTracks[nextIndex]);
  };

  const handlePrevTrack = () => {
    const currentIndex = demoTracks.findIndex(t => t.id === currentTrack.id);
    const prevIndex = (currentIndex - 1 + demoTracks.length) % demoTracks.length;
    handleTrackSelect(demoTracks[prevIndex]);
  };

  const handleProgressChange = (e) => {
    const time = Number(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  if (loading) {
    return <Loader fullPage />;
  }

  // Get featured products (isFeatured: true)
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);

  return (
    <div className="pb-5">
      {/* Hero Section */}
      <Hero />

      {/* Featured Categories */}
      <section className="container mb-5">
        <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom border-secondary border-opacity-25">
          <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            Shop by Category
          </h2>
        </div>

        {categories.length === 0 ? (
          <EmptyState title="No Categories Available" />
        ) : (
          <div className="row g-4">
            {categories.map(cat => (
              <div className="col-sm-6 col-md-4 col-lg-3" key={cat.id}>
                <CategoryCard category={cat} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Featured Products */}
      <section className="container mb-5 py-3">
        <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom border-secondary border-opacity-25">
          <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            Featured Instruments
          </h2>
        </div>

        {featuredProducts.length === 0 ? (
          <EmptyState title="No Featured Products" />
        ) : (
          <div className="row g-4">
            {featuredProducts.map(prod => (
              <div className="col-sm-6 col-lg-3" key={prod.id}>
                <ProductCard product={prod} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Luthier Demo Lounge (Music Player Section) */}
      <section className="container mb-5 py-4">
        <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom border-secondary border-opacity-25">
          <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            Luthier Demo Room
          </h2>
          <span className="text-muted fw-semibold d-none d-sm-inline">Experience the Voice of MusicMart Instruments</span>
        </div>

        <div className="row g-4 justify-content-center">
          {/* Now Playing Frosted Glass Panel */}
          <div className="col-lg-6 col-xl-5 fade-in">
            <div className="card h-100 card-premium border-0 p-4 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <span className="badge bg-warning text-dark fw-bold uppercase rounded-pill px-3 py-1 fs-8">Now Playing</span>
                  
                  {/* Wave Animation Visualizer */}
                  <div className="audio-wave-container">
                    <span className={`wave-bar ${isPlaying ? 'active' : ''}`} />
                    <span className={`wave-bar ${isPlaying ? 'active' : ''}`} />
                    <span className={`wave-bar ${isPlaying ? 'active' : ''}`} />
                    <span className={`wave-bar ${isPlaying ? 'active' : ''}`} />
                    <span className={`wave-bar ${isPlaying ? 'active' : ''}`} />
                  </div>
                </div>

                {/* Cover & Title Details */}
                <div className="text-center py-3">
                  <div className="d-inline-block rounded-4 overflow-hidden shadow-lg mb-4 border border-light border-opacity-10 position-relative" style={{ width: '200px', height: '200px' }}>
                    <img 
                      src={currentTrack.image} 
                      alt={currentTrack.title} 
                      className={`w-100 h-100 object-fit-cover ${isPlaying ? 'animate-spin-slow' : ''}`} 
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop'; }}
                      style={{ borderRadius: '16px', animation: isPlaying ? 'spin 20s linear infinite' : 'none' }}
                    />
                    {!isPlaying && (
                      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-40 d-flex align-items-center justify-content-center">
                        <FiMusic size={40} className="text-light opacity-50" />
                      </div>
                    )}
                  </div>
                  <h4 className="fw-bold text-white text-truncate mb-1">{currentTrack.title}</h4>
                  <span className="text-warning fw-semibold fs-7">{currentTrack.artist}</span>
                </div>
              </div>

              {/* Progress Slider */}
              <div className="mt-4">
                <input 
                  type="range" 
                  className="form-range filter-slider" 
                  min="0" 
                  max={duration || 100} 
                  value={currentTime} 
                  onChange={handleProgressChange}
                />
                <div className="d-flex justify-content-between text-muted fs-8 mt-1 font-semibold">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>

                {/* Player Controls */}
                <div className="d-flex align-items-center justify-content-center gap-4 mt-4 mb-2">
                  <button 
                    type="button" 
                    onClick={handlePrevTrack}
                    className="btn btn-transparent p-0 text-muted hover-light border-0 d-flex align-items-center justify-content-center"
                    style={{ width: '40px', height: '40px' }}
                  >
                    <FiSkipBack size={24} />
                  </button>

                  <button 
                    type="button" 
                    onClick={togglePlay}
                    className="btn btn-warning rounded-circle d-flex align-items-center justify-content-center shadow-lg border-0"
                    style={{ width: '56px', height: '56px', backgroundColor: 'var(--secondary-color)', color: '#05070f' }}
                  >
                    {isPlaying ? <FiPause size={24} /> : <FiPlay size={24} className="ms-1" />}
                  </button>

                  <button 
                    type="button" 
                    onClick={handleNextTrack}
                    className="btn btn-transparent p-0 text-muted hover-light border-0 d-flex align-items-center justify-content-center"
                    style={{ width: '40px', height: '40px' }}
                  >
                    <FiSkipForward size={24} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Playlist Panel */}
          <div className="col-lg-6 col-xl-5 fade-in" style={{ animationDelay: '0.15s' }}>
            <div className="card h-100 card-premium border-0 p-4">
              <h5 className="fw-bold mb-4 text-light border-bottom border-secondary border-opacity-25 pb-2 d-flex align-items-center gap-2">
                <FiMusic className="text-warning" /> Instrument Playlist
              </h5>

              <div className="d-flex flex-column gap-3 overflow-auto pr-1" style={{ maxHeight: '350px' }}>
                {demoTracks.map((track) => {
                  const isActive = track.id === currentTrack.id;
                  return (
                    <div 
                      key={track.id}
                      onClick={() => handleTrackSelect(track)}
                      className={`d-flex align-items-center justify-content-between p-3 rounded-4 cursor-pointer transition-fast ${
                        isActive 
                          ? 'bg-warning-subtle bg-opacity-10 border border-warning' 
                          : 'bg-white bg-opacity-5 hover-bg-white hover-bg-opacity-10 border border-light border-opacity-5'
                      }`}
                      style={{ transition: 'var(--transition-fast)' }}
                    >
                      <div className="d-flex align-items-center gap-3 w-80">
                        <div className="bg-dark rounded p-1 text-center" style={{ width: '48px', height: '48px' }}>
                          <img src={track.image} alt={track.title} className="img-fluid h-100 object-fit-cover rounded" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop'; }} />
                        </div>
                        <div className="text-truncate">
                          <span className={`fw-bold d-block text-truncate fs-7 ${isActive ? 'text-warning' : 'text-light'}`}>
                            {track.title}
                          </span>
                          <span className="text-muted fs-8">{track.artist}</span>
                        </div>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        {isActive && isPlaying ? (
                          <FiPause size={16} className="text-warning" />
                        ) : (
                          <FiPlay size={16} className="text-muted" />
                        )}
                        <span className="text-muted fs-8 fw-semibold">{track.duration}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges / Services */}
      <section className="container my-5 py-4 card-premium border-0">
        <div className="row g-4 justify-content-center text-center">
          <div className="col-md-4 px-4 border-end border-light border-opacity-10 border-md-0">
            <div className="text-warning mb-3">
              <FiTruck size={36} />
            </div>
            <h5 className="fw-bold mb-2">Insured Global Delivery</h5>
            <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
              Every package is heavily padded, sealed, and covered by shipping insurance.
            </p>
          </div>

          <div className="col-md-4 px-4 border-end border-light border-opacity-10 border-md-0">
            <div className="text-warning mb-3">
              <FiShield size={36} />
            </div>
            <h5 className="fw-bold mb-2">Luthier Pre-Setups</h5>
            <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
              Guitars and brass instruments are inspected and set up prior to shipment.
            </p>
          </div>

          <div className="col-md-4 px-4">
            <div className="text-warning mb-3">
              <FiSmile size={36} />
            </div>
            <h5 className="fw-bold mb-2">30-Day Support Guarantee</h5>
            <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>
              Get answers and help regarding tunings, setups, or return assistance round the clock.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
