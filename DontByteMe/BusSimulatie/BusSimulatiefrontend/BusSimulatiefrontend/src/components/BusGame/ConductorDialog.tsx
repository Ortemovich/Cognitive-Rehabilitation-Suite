import React, { useState } from 'react';
import type { ReisRoute, BetaalAntwoord } from '../../types/game';
import { CoinSlot } from './CoinSlot';
import './ConductorDialog.css';
import realDriverImage from '../../assets/driver.png';

const AVATARS = {
    man: "https://cdn-icons-png.flaticon.com/512/3048/3048122.png",
    vrouw: "https://cdn-icons-png.flaticon.com/512/4829/4829583.png"
};

const API_URL = 'https://localhost:7169/api/conducteur';

type SpelStap = 'naamInvoer' | 'laden' | 'begroeting' | 'betalen' | 'resultaat';
type Geslacht = 'man' | 'vrouw';

export const ConductorDialog: React.FC = () => {
    const [stap, setStap] = useState<SpelStap>('naamInvoer');
    const [spelersNaam, setSpelersNaam] = useState<string>('');
    const [tempNaamInput, setTempNaamInput] = useState<string>('');
    const [geslacht, setGeslacht] = useState<Geslacht>('man');

    const [bericht, setBericht] = useState<string>('');
    const [routes, setRoutes] = useState<ReisRoute[]>([]);
    const [gekozenRoute, setGekozenRoute] = useState<ReisRoute | null>(null);

    const startSpelMetNaam = async () => {
        if (tempNaamInput.trim() === '') {
            alert("Voer eerst uw naam in!");
            return;
        }
        setSpelersNaam(tempNaamInput);
        setStap('laden');

        try {
            const res = await fetch(`${API_URL}/start`);
            if (!res.ok) throw new Error('API Error');
            const data = await res.json();
            
            const aanhef = geslacht === 'man' ? 'meneer' : 'mevrouw';
            
            setBericht(`${data.message} Welkom, ${aanhef} ${tempNaamInput}!`);
            setRoutes(data.routes);
            setStap('begroeting');
        } catch (error) {
            setBericht("Kan de conducteur niet bereiken (Check server 7169).");
        }
    };

    const kiesRoute = (route: ReisRoute) => {
        setGekozenRoute(route);
        setBericht(`Ah, u wilt naar ${route.bestemming}? Dat kost ${route.prijs} munten.`);
        setStap('betalen');
    };

    const verwerkBetaling = async (bedrag: number) => {
        if (!gekozenRoute) return;
        
        try {
            const res = await fetch(`${API_URL}/betaal`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ bestemming: gekozenRoute.bestemming, bedrag })
            });
            const resultaat: BetaalAntwoord = await res.json();
            setBericht(resultaat.message);
            if (resultaat.success) setStap('resultaat');
        } catch {
            setBericht("Kassa storing.");
        }
    };

    return (
        <div className="game-scene">
            {stap === 'naamInvoer' && (
                <div className="name-input-screen">
                    <h2>Nieuwe Passagier</h2>
                    <p>Kies uw karakter:</p>
                    
                    <div className="gender-selection">
                        <div 
                            className={`gender-card ${geslacht === 'man' ? 'selected' : ''}`}
                            onClick={() => setGeslacht('man')}
                        >
                            <img src={AVATARS.man} alt="Man" className="gender-icon" />
                            <span className="gender-label">Man</span>
                        </div>
                        
                        <div 
                            className={`gender-card ${geslacht === 'vrouw' ? 'selected' : ''}`}
                            onClick={() => setGeslacht('vrouw')}
                        >
                            <img src={AVATARS.vrouw} alt="Vrouw" className="gender-icon" />
                            <span className="gender-label">Vrouw</span>
                        </div>
                    </div>

                    <p>Hoe heet u?</p>
                    <input 
                        type="text" 
                        placeholder="Uw naam..." 
                        value={tempNaamInput}
                        onChange={(e) => setTempNaamInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && startSpelMetNaam()}
                    />
                    <br/><br/>
                    <button onClick={startSpelMetNaam} style={{ background: '#90ee90', fontWeight: 'bold' }}>
                        Start de rit ▶
                    </button>
                </div>
            )}

            {stap !== 'naamInvoer' && (
                <>
                    <div className="dialog-stage">
                        <div className="character-container player-side">
                            <div className="player-name-tag">{spelersNaam}</div>
                            <img 
                                src={AVATARS[geslacht]} 
                                alt="Speler" 
                                className="avatar-img player-img" 
                            />
                        </div>

                        <div className="character-container conductor-side">
                            <div className="speech-bubble-wrapper">
                                <div className="speech-bubble">
                                    {stap === 'laden' ? '...' : bericht}
                                </div>
                            </div>
                            <img src={realDriverImage} alt="Chauffeur" className="avatar-img conductor-img" />
                        </div>
                    </div>

                    <div className="controls-area">
                        {stap === 'begroeting' && (
                             <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                                {routes.map((r) => (
                                    <button key={r.bestemming} onClick={() => kiesRoute(r)}>
                                        {r.bestemming} ({r.prijs} 🪙)
                                    </button>
                                ))}
                            </div>
                        )}

                        {stap === 'betalen' && gekozenRoute && (
                            <CoinSlot 
                                nodig={gekozenRoute.prijs} 
                                onBetaal={verwerkBetaling} 
                                onAnnuleer={() => { setStap('begroeting'); setBericht("Waar wilt u dan naartoe?"); }}
                            />
                        )}

                        {stap === 'resultaat' && (
                            <button onClick={() => window.location.reload()} style={{ background: '#add8e6' }}>
                                Volgende passagier (Reset)
                            </button>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};