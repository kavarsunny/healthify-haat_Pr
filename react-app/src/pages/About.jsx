import React, { useEffect, useState } from 'react';
import {
  Leaf, Users, Sprout, HardHat, BookOpen,
  HandHeart, Presentation, PackageOpen, Heart, Quote
} from 'lucide-react';
import './About.css';
import './Mission.css';
import './Approach.css';
import { useLanguage } from '../context/LanguageContext';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const About = () => {
  const { t } = useLanguage();
  const [mediaMap, setMediaMap] = useState({});

  useEffect(() => {
    fetch(`${API}/media?section=about`)
      .then(r => r.json())
      .then(d => {
        if (d?.success && Array.isArray(d.data)) {
          const map = {};
          d.data.forEach(m => { if (m.isActive && m.imageUrl) map[m.key] = m.imageUrl; });
          setMediaMap(map);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div id="about" className="about-container">
      {/* ── About Us Hero ── */}
      <section className="about-hero">
        <div className="container about-hero-inner">
          <div className="about-hero-content">
            <h1 className="h1">{t('aboutTitle')}</h1>
            <div className="title-divider">
              <span className="line"></span>
              <Leaf className="leaf-icon" size={24} />
              <span className="line"></span>
            </div>
            <h2 className="h3 mt-4 text-primary">{t('aboutHeroSub')}</h2>
            <p className="mt-4 text-muted">
              {t('aboutHeroDesc')}
            </p>
          </div>
          <div className="about-hero-bg">
            <img src={mediaMap.about_hero_photo || '/image/image-copy.png'} alt="Farmer holding grain" />
            <div className="fade-overlay"></div>
          </div>
        </div>
      </section>

      {/* ── Our Beliefs ── */}
      <section className="beliefs-section container">
        <div className="beliefs-inner card">
          <div className="beliefs-image-wrapper">
            <img src={mediaMap.about_beliefs_photo || '/image/image-copy-2.png'} alt="Grains field" className="grains-img" />
            <div className="beliefs-badge bg-primary">
              <p>Trust in Food.</p>
              <p>Respect for Farmers &amp; Sellers.</p>
              <p>Healthier Future.</p>
              <Leaf size={24} className="badge-icon" />
            </div>
          </div>

          <div className="beliefs-content">
            <h2 className="h2">{t('beliefsTitle')}</h2>
            <div className="title-divider-small"></div>

            <p className="beliefs-intro text-muted">
              {t('beliefsIntro')}
            </p>

            <div className="belief-item">
              <div className="belief-icon bg-green-light">
                <i className="fa-regular fa-user" style={{ fontSize: '24px', color: 'var(--color-primary)' }}></i>
              </div>
              <p className="text-muted">
                {t('belief1')}
              </p>
            </div>

            <div className="belief-item">
              <div className="belief-icon bg-orange-light">
                <i className="fa-regular fa-handshake" style={{ fontSize: '24px', color: 'var(--color-accent)' }}></i>
              </div>
              <p className="text-muted">
                {t('belief2')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Mission (merged) ── */}
      <div className="mission-container">
        <section className="mission-header container">
          <div className="mission-title-wrapper">
            <Leaf className="title-leaf text-primary" size={24} />
            <h2 className="h2">{t('missionTitle')}</h2>
            <Leaf className="title-leaf text-primary" size={24} />
          </div>
          <p className="mission-intro text-muted">
            {t('missionIntro')}
          </p>
        </section>

        <section className="mission-pillars container">
          <div className="pillar-item">
            <div className="pillar-icon-wrapper bg-green-light">
              <div className="pillar-icon bg-primary">
                <Sprout size={32} color="white" />
              </div>
            </div>
            <h3 className="text-primary">{t('pillar1Title')}</h3>
            <p className="text-muted">{t('pillar1Desc')}</p>
          </div>

          <div className="pillar-item">
            <div className="pillar-icon-wrapper bg-orange-light">
              <div className="pillar-icon bg-accent">
                <HardHat size={32} color="white" />
              </div>
            </div>
            <h3 className="text-accent">{t('pillar2Title')}</h3>
            <p className="text-muted">{t('pillar2Desc')}</p>
          </div>

          <div className="pillar-item">
            <div className="pillar-icon-wrapper bg-green-light">
              <div className="pillar-icon bg-primary">
                <Leaf size={32} color="white" />
              </div>
            </div>
            <h3 className="text-primary">{t('pillar3Title')}</h3>
            <p className="text-muted">{t('pillar3Desc')}</p>
          </div>

          <div className="pillar-item">
            <div className="pillar-icon-wrapper bg-orange-light">
              <div className="pillar-icon bg-accent">
                <Users size={32} color="white" />
              </div>
            </div>
            <h3 className="text-accent">{t('pillar4Title')}</h3>
            <p className="text-muted">{t('pillar4Desc')}</p>
          </div>
        </section>

        <section className="community-section container">
          <div className="community-card card">
            <div className="community-content">
              <h2 className="h2 text-primary">{t('communityTitle1')}</h2>
              <h2 className="h2 text-accent">{t('communityTitle2')}</h2>

              <p className="community-text text-muted">
                {t('communityDesc')}
              </p>

              <div className="community-quote bg-green-light">
                <Leaf className="quote-icon text-primary" size={24} />
                <p className="text-primary">
                  {t('communityQuote')}
                </p>
              </div>
            </div>

            <div className="community-image">
              <img src={mediaMap.mission_community_photo || '/image/image-copy-3.png'} alt="Community watching sunset" />
            </div>
          </div>
        </section>
      </div>

      {/* ── Our Approach (merged) ── */}
      <div className="approach-container">
        <section className="approach-hero container">
          <div className="approach-hero-content">
            <div className="approach-subtitle">
              <span className="text-accent uppercase font-bold tracking-wider">{t('approachEyebrow')}</span>
              <Leaf size={20} className="text-primary" />
            </div>
            <h2 className="h1 mt-2">
              <span className="text-primary">{t('approachTitle1')}</span><br />
              <span className="text-accent">{t('approachTitle2')}</span>
            </h2>
            <h3 className="h3 mt-2 text-primary">{t('approachSub')}</h3>

            <p className="mt-4 text-muted">
              {t('approachP1')}
            </p>
            <p className="mt-2 text-muted">
              {t('approachP2')}
            </p>
          </div>

          <div className="approach-hero-visual">
            <div className="approach-main-img">
              <img src={mediaMap.approach_main_photo || '/image/image-copy-4.png'} alt="Farmer and rep" />
            </div>

            <div className="floating-cards">
              <div className="floating-card bg-green-light">
                <div className="f-icon-wrap bg-primary">
                  <Leaf size={20} color="white" />
                </div>
                <div>
                  <h4 className="text-primary font-bold">Supporting Farmers &amp; Sellers</h4>
                  <p className="text-xs text-muted">We guide and support farmers and sellers in adopting natural, chemical-free and sustainable practices.</p>
                </div>
              </div>

              <div className="floating-card bg-orange-light">
                <div className="f-icon-wrap bg-accent">
                  <Users size={20} color="white" />
                </div>
                <div>
                  <h4 className="text-accent font-bold">Building Trust</h4>
                  <p className="text-xs text-muted">We ensure transparency in every process so consumers know exactly where their food comes from.</p>
                </div>
              </div>

              <div className="floating-card bg-green-light">
                <div className="f-icon-wrap bg-primary">
                  <BookOpen size={20} color="white" />
                </div>
                <div>
                  <h4 className="text-primary font-bold">Empowering Consumers</h4>
                  <p className="text-xs text-muted">We provide knowledge, awareness and access to real, chemical-free products for a healthier life.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="steps-section container">
          <div className="step-card">
            <img src="/image/image-copy-5.png" alt="Understanding Farmers" className="step-img" />
            <div className="step-icon">
              <HandHeart size={24} color="white" />
            </div>
            <h3 className="text-primary mt-2">{t('step1Title')}</h3>
            <p className="text-sm text-muted">{t('step1Desc')}</p>
          </div>

          <div className="step-card">
            <img src="/image/image-copy-8.png" alt="Training & Guidance" className="step-img" />
            <div className="step-icon">
              <Presentation size={24} color="white" />
            </div>
            <h3 className="text-primary mt-2">{t('step2Title')}</h3>
            <p className="text-sm text-muted">{t('step2Desc')}</p>
          </div>

          <div className="step-card">
            <img src="/image/image-copy-7.png" alt="Bringing Goodness" className="step-img" />
            <div className="step-icon">
              <PackageOpen size={24} color="white" />
            </div>
            <h3 className="text-primary mt-2">{t('step3Title')}</h3>
            <p className="text-sm text-muted">{t('step3Desc')}</p>
          </div>

          <div className="step-card">
            <img src="/image/image-copy-6.png" alt="Healthier Families" className="step-img" />
            <div className="step-icon">
              <Heart size={24} color="white" />
            </div>
            <h3 className="text-primary mt-2">{t('step4Title')}</h3>
            <p className="text-sm text-muted">{t('step4Desc')}</p>
          </div>
        </section>

        <section className="container mt-12 mb-12">
          <div className="stats-banner">
            <div className="stats-quote">
              <Quote size={40} className="text-primary opacity-20 flex-shrink-0" />
              <p className="text-lg font-bold text-muted ml-4 leading-relaxed">
                From the soil to your table,<br />
                we build the bridge of trust and care.
              </p>
            </div>

            <div className="stats-items">
              <div className="stat-item">
                <div className="stat-icon-wrap">
                  <Users size={32} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-primary h3">100+</h3>
                  <p className="text-sm font-bold text-dark">{t('statsConnectedTitle')}</p>
                  <p className="text-xs text-muted">{t('statsConnectedDesc')}</p>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-icon-wrap">
                  <Leaf size={32} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-primary h3">{t('statsGrowingTitle')}</h3>
                  <p className="text-xs text-muted mt-1">{t('statsGrowingDesc')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
