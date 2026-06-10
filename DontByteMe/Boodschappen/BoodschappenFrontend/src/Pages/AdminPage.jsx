import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import './AdminPage.css';

const AdminPage = () => {
  const { t } = useLanguage();
  const [players, setPlayers] = useState([]);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const fetchPlayers = async () => {
    try {
      const player = JSON.parse(localStorage.getItem('player'));
      const response = await fetch(`${API_BASE_URL}/Player`, {
        headers: { 'X-Player-Name': player?.name || player?.Name || '' }
      });

      if (response.ok) {
        const data = await response.json();
        const filtered = data.filter(p => {
          const playerName = (p.name || p.Name || "").toLowerCase();
          return playerName !== "admin";
        });
        setPlayers(filtered);
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error("Fout bij ophalen spelers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, [API_BASE_URL, navigate]);

  const handlePlayerClick = async (player) => {
    setSelectedPlayer(player);
    try {
      const response = await fetch(`${API_BASE_URL}/score?playerId=${player.id}`);
      if (response.ok) {
        const data = await response.json();
        setScores(data);
      }
    } catch (error) {
      console.error("Fout bij ophalen scores:", error);
    }
  };

  const handleDeletePlayer = async (e, player) => {
    e.stopPropagation();
    const confirmDelete = window.confirm(
      `${t('btn_delete')} ${player.name}?`
    );

    if (confirmDelete) {
      try {
        const response = await fetch(`${API_BASE_URL}/Player/${player.id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          if (selectedPlayer?.id === player.id) {
            setSelectedPlayer(null);
            setScores([]);
          }
          fetchPlayers();
        }
      } catch (error) {
        console.error("Delete error:", error);
      }
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-sidebar">
        <h2 className="sidebar-title">{t('admin_players')}</h2>
        <div className="player-list">
          {loading ? (
            <p>{t('placeholder_name')}...</p>
          ) : (
            players.map((p) => (
              <div 
                key={p.id} 
                className={`player-item-row ${selectedPlayer?.id === p.id ? 'active' : ''}`}
                onClick={() => handlePlayerClick(p)}
              >
                <span className="player-name">{p.name}</span>
                <button 
                  className="delete-x" 
                  onClick={(e) => handleDeletePlayer(e, p)}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>
        <button className="back-button" onClick={() => navigate('/')}>
          {t('btn_back')}
        </button>
      </div>

      <div className={`admin-main-content ${selectedPlayer ? 'has-selection' : ''}`}>
        {selectedPlayer ? (
          <div className="scores-wrapper">
            <h1 className="title-dark">{t('admin_subtitle')} {selectedPlayer.name}</h1>
            <div className="scores-scroll-area">
              {scores.length > 0 ? (
                scores.map((s) => (
                  <div key={s.scoreId} className="score-card">
                    <div className="score-header">
                      <strong>{t('diff_' + s.difficulty?.toLowerCase())}</strong>
                      <span>
                        {s.playDate 
                        ? `${new Date(s.playDate).toLocaleDateString()} - ${new Date(s.playDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}` 
                        : '---'}
                    </span>
                    </div>
                    <div className="score-details">
                      <p>{t('score_time')}: <strong>{s.durationInSeconds}s</strong></p>
                      <p>{t('score_list')}: <strong>{s.checkListAmount}</strong></p>
                      <p>{t('score_cart_err')}: <strong>{s.incorrectCheckoutAttempts}</strong></p>
                      <p>{t('score_pay_err')}: <strong>{s.incorrectPaymentAttempts}</strong></p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-scores">{t('no_games_played')}</p>
              )}
            </div>
          </div>
        ) : (
          <h1 className="placeholder-text">{t('admin_subtitle')}</h1>
        )}
      </div>
    </div>
  );
};

export default AdminPage;