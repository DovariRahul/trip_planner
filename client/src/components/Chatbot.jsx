import axios from 'axios';
import { useState } from 'react';

function Chatbot({ isOpenControlled, setOpenControlled }) {
    const [isOpenInternal, setIsOpenInternal] = useState(false);
    const [userLocation, setUserLocation] = useState(null);
    const [loadingLoc, setLoadingLoc] = useState(false);

    // Determine if state is controlled externally or internally
    const isOpen = isOpenControlled !== undefined ? isOpenControlled : isOpenInternal;
    const setIsOpen = setOpenControlled || setIsOpenInternal;

    const getLocation = () => {
        setLoadingLoc(true);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    const response = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    const addr = response.data.address;
                    const locationName = [
                        addr.city || addr.town || addr.village,
                        addr.state,
                        addr.country
                    ].filter(Boolean).join(', ');
                    setUserLocation(locationName);
                } catch (error) {
                    setUserLocation("Location unavailable");
                } finally {
                    setLoadingLoc(false);
                }
            }, () => {
                setUserLocation("Permission denied");
                setLoadingLoc(false);
            });
        } else {
            setUserLocation("Not supported");
            setLoadingLoc(false);
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                style={{
                    width: '60px', height: '60px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                    color: 'white', border: 'none',
                    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.5)',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    pointerEvents: 'auto',
                    zIndex: 2000
                }}
            >
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
            </button>
        );
    }

    return (
        <div style={{
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 10px 40px -5px rgba(0,0,0,0.1)',
            width: '400px',
            height: '600px',
            overflow: 'hidden', border: '1px solid #f3f4f6',
            pointerEvents: 'auto',
            display: 'flex', flexDirection: 'column'
        }}>
            <div style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                padding: '0.8rem 1rem', color: 'white',
                display: 'flex', flexDirection: 'column', gap: '0.5rem',
                flexShrink: 0
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: 0, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span>🤖</span> AI Travel Assistant
                    </h3>
                    <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}>
                        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                {/* Location Feature */}
                <div style={{
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    padding: '0.4rem 0.8rem',
                    fontSize: '0.85rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                }}>
                    {userLocation ? (
                        <span>📍 You are at: <strong>{userLocation}</strong></span>
                    ) : (
                        <span>📍 Where am I?</span>
                    )}

                    {!userLocation && (
                        <button
                            onClick={getLocation}
                            disabled={loadingLoc}
                            style={{
                                background: 'white', color: '#3b82f6', border: 'none',
                                borderRadius: '4px', padding: '2px 8px', fontSize: '0.75rem',
                                fontWeight: 'bold', cursor: 'pointer'
                            }}
                        >
                            {loadingLoc ? 'Locating...' : 'Identify'}
                        </button>
                    )}
                </div>
            </div>

            <iframe
                src="https://www.stack-ai.com/chat/695209e19d21bc738242ccba-3VSNSs74qievmXrqBIudtB"
                title="Stack AI Chatbot"
                style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    flex: 1
                }}
                allow="microphone"
            />
        </div>
    );
}

export default Chatbot;
