import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';
import { useLanguage } from '../contexts/LanguageContext'; // Zorg dat het pad klopt

const HomePage = () => {
  const { t, setLang, lang } = useLanguage(); // Haal de taal-functies op
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const API_URL = `${API_BASE_URL}/Player/login`;

  const handleLogin = async (e) => {
    e.preventDefault();
    if (username.trim().length < 3) {
      setError(t('error_name_short')); // Vertaalde error
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Name: username })
      });

      if (response.ok) {
        const playerData = await response.json();
        localStorage.setItem('player', JSON.stringify(playerData));
        if (playerData.isAdmin) {
          navigate('/admin');
        } else {
          setIsLoggedIn(true);
          setError('');
        }
      } else {
        setError(t('error_server_refused'));
      }
    } catch {
      setError(t('error_no_connection'));
    }
  };

  return (
    <div className="home">
      {/* TAAL SWITCHER BOVENIN */}
      <div className="language-switch" style={{ position: 'absolute', top: '20px', right: '20px' }}>
        <button className={`lang-btn ${lang === 'nl' ? 'active' : ''}`} onClick={() => setLang('nl')}>NL</button>
        <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
        <button onClick={() => setLang('fr')}>FR</button>
        <button onClick={() => setLang('de')}>DE</button>
      </div>

      <div className="container">
        <h1 className="title">{t('game_title')}</h1>

        {!isLoggedIn ? (
          <>
            <input
              className="input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t('placeholder_name')} // Vertaalde placeholder
            />

            {error && <p style={{ color: 'red' }}>{error}</p>}

            <button className="button" onClick={handleLogin}>
              {t('btn_start')}
            </button>
          </>
        ) : (
          <>
            <button className="button" onClick={() => navigate('/game', { state: { difficulty: 'easy' } })}>
              {t('diff_easy')}
            </button>
            <button className="button" onClick={() => navigate('/game', { state: { difficulty: 'medium' } })}>
              {t('diff_medium')}
            </button>
            <button className="button" onClick={() => navigate('/game', { state: { difficulty: 'hard' } })}>
              {t('diff_hard')}
            </button>

            <button
              style={{ fontSize: '0.8rem', background: 'none', border: 'none', cursor: 'pointer', marginTop: '10px' }}
              onClick={() => {
                setIsLoggedIn(false);
                setUsername('');
              }}
            >
              {t('btn_other_player')}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;