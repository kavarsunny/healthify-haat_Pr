import React from 'react';
import { Globe, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGES } from '../i18n/translations';
import './LanguagePopup.css';

const LanguagePopup = () => {
  const { lang, setLang, showLangPopup, closeLangPopup, t } = useLanguage();

  if (!showLangPopup) return null;

  return (
    <div className="lang-popup-overlay" role="dialog" aria-modal="true" aria-labelledby="lang-popup-title">
      <div className="lang-popup-card">
        <button
          type="button"
          className="lang-popup-close"
          onClick={() => {
            if (!localStorage.getItem('hh_lang')) {
              setLang(lang);
            } else {
              closeLangPopup();
            }
          }}
          aria-label="Close language selector"
        >
          <X size={18} />
        </button>

        <div className="lang-popup-header">
          <div className="lang-popup-icon">
            <Globe size={24} />
          </div>
          <h2 id="lang-popup-title" className="lang-popup-title">{t('langPopupTitle')}</h2>
          <p className="lang-popup-sub">{t('langPopupSub')}</p>
        </div>

        <div className="lang-popup-options">
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button"
              className={`lang-option-btn ${lang === item.code ? 'active' : ''}`}
              onClick={() => setLang(item.code)}
            >
              <span className="lang-option-native">{item.native}</span>
              <span className="lang-option-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguagePopup;
