import React, { useState } from 'react';

interface CoinSlotProps {
    nodig: number;
    onBetaal: (totaal: number) => void;
    onAnnuleer: () => void;
}

export const CoinSlot: React.FC<CoinSlotProps> = ({ nodig, onBetaal, onAnnuleer }) => {
    const [huidigBedrag, setHuidigBedrag] = useState<number>(0);

    const voegMuntToe = (waarde: number) => {
        setHuidigBedrag((prev) => prev + waarde);
    };

    return (
        <div className="coin-slot-container" style={{ border: '2px dashed #d3d3d3', padding: '15px', marginTop: '10px' }}>
            <h4>Kassa</h4>
            <p>Te betalen: <strong>{nodig} munten</strong></p>
            <p>Inworp: <strong>{huidigBedrag} munten</strong></p>
            
            <div className="coins" style={{ display: 'flex', gap: '10px', margin: '10px 0' }}>
                {[1, 2, 5].map((munt) => (
                    <button 
                        key={munt} 
                        onClick={() => voegMuntToe(munt)}
                        style={{ 
                            borderRadius: '50%', 
                            width: '40px', 
                            height: '40px', 
                            backgroundColor: '#FFD700', 
                            border: '1px solid #B8860B',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        {munt}
                    </button>
                ))}
            </div>

            <div className="actions">
                <button 
                    onClick={() => setHuidigBedrag(0)} 
                    style={{ marginRight: '10px', background: '#ffcccb' }}
                >
                    Reset
                </button>
                <button 
                    onClick={() => onBetaal(huidigBedrag)}
                    style={{ background: '#90ee90', fontWeight: 'bold' }}
                >
                    Betalen
                </button>
                <button 
                    onClick={onAnnuleer}
                    style={{ marginLeft: '10px' }}
                >
                    Annuleren
                </button>
            </div>
        </div>
    );
};