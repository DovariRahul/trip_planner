import axios from 'axios';
import { useEffect, useState } from 'react';
import Chatbot from '../components/Chatbot';

// Simple SVG Icons
const Icons = {
    Home: () => <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
    Schedule: () => <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
    Goals: () => <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
    User: () => <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
    Money: () => <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    Map: () => <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>,
    Star: () => <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.243.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.567-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>,
    Location: () => <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    Notebook: () => <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
};

const Sidebar = ({ isOpen, onClose, onChatClick, onProfileClick, onMapClick, onNotebookClick }) => (
    <>
        <div className={`sidebar-overlay ${isOpen ? 'show' : ''}`} onClick={onClose}></div>
        <div className={`sidebar ${isOpen ? 'mobile-open' : ''}`}>
            <div className="logo">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Globe */}
                    <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" fill="none" />
                    {/* Meridian lines */}
                    <path d="M16 2 C16 2, 10 16, 16 30" stroke="currentColor" strokeWidth="1.5" fill="none" />
                    <path d="M16 2 C16 2, 22 16, 16 30" stroke="currentColor" strokeWidth="1.5" fill="none" />
                    {/* Latitude lines */}
                    <ellipse cx="16" cy="16" rx="14" ry="5" stroke="currentColor" strokeWidth="1.5" fill="none" />
                    <line x1="4" y1="16" x2="28" y2="16" stroke="currentColor" strokeWidth="1.5" />
                    {/* Airplane path */}
                    <path d="M8 10 Q16 6 24 10" stroke="#3b82f6" strokeWidth="2" fill="none" strokeDasharray="2 2" />
                    {/* Airplane icon */}
                    <path d="M20 8 L22 10 L20 11 L18 10 Z" fill="#3b82f6" />
                </svg>
                <span>TripGenius</span>
            </div>
            <div className="nav-links">
                <a href="#" className="nav-item active"><Icons.Home /> Dashboard</a>
                <button
                    onClick={onChatClick}
                    className="nav-item"
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontFamily: 'inherit', fontSize: '1rem', width: '100%', textAlign: 'left'
                    }}
                >
                    <Icons.Schedule /> Chat with Trip Planner
                </button>
                <button
                    onClick={onNotebookClick}
                    className="nav-item"
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontFamily: 'inherit', fontSize: '1rem', width: '100%', textAlign: 'left'
                    }}
                >
                    <Icons.Notebook /> Notebook
                </button>

                <button
                    onClick={onProfileClick}
                    className="nav-item"
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontFamily: 'inherit', fontSize: '1rem', width: '100%', textAlign: 'left'
                    }}
                >
                    <Icons.User /> Profile
                </button>
                <button
                    onClick={onMapClick}
                    className="nav-item"
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontFamily: 'inherit', fontSize: '1rem', width: '100%', textAlign: 'left'
                    }}
                >
                    <Icons.Location /> My Location
                </button>
            </div>
        </div>
    </>
);

function Home() {
    // Add state to control chatbot from sidebar
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const [formData, setFormData] = useState({
        destination: '',
        budget: '',
        distance: '',
        travelStyle: 'standard',
        tripMode: 'car',
        includeAccommodation: true,
        includeActivities: true
    });

    const [dashboardLocationName, setDashboardLocationName] = useState(null);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    const response = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    // Extract city/district/state
                    const addr = response.data.address;
                    const locationName = addr.city || addr.town || addr.village || addr.state_district || addr.state || "Unknown Location";
                    setDashboardLocationName(locationName);
                } catch (error) {
                    console.error("Error fetching location name:", error);
                    setDashboardLocationName("Location Unavailable");
                }
            }, (error) => {
                console.error("Geolocation error:", error);
                setDashboardLocationName("Location Access Denied");
            });
        }
    }, []);
    const [allocation, setAllocation] = useState(null);
    const [itinerary, setItinerary] = useState(null);
    const [budgetWarning, setBudgetWarning] = useState(null);

    // Map State
    const [isMapOpen, setIsMapOpen] = useState(false);
    const [userLocation, setUserLocation] = useState({ lat: 40.7128, lng: -74.0060 }); // Default to NYC
    const [mapDestination, setMapDestination] = useState('');
    const [mapMode, setMapMode] = useState('driving'); // driving, walking, bicycling, transit

    // Notebook State
    const [isNotebookOpen, setIsNotebookOpen] = useState(false);
    const [isNotebookEditing, setIsNotebookEditing] = useState(false);
    const [notes, setNotes] = useState(() => {
        const saved = localStorage.getItem('trip_planner_notes');
        return saved ? JSON.parse(saved) : [
            { id: 1, title: 'Trip Budget Plan', content: "My Trip Budget Plan:\n\n1. Food: $500\n2. Hotel: $1200\n3. Travel: $400\n\nDaily Usage:\n- Day 1: Lunch ($20), Taxi ($15)\n", date: 'Today' },
            { id: 2, title: 'Packing List', content: "- Passport\n- Camera\n- Sunscreen\n", date: 'Yesterday' }
        ];
    });
    const [activeNoteId, setActiveNoteId] = useState(notes[0]?.id || 1);
    const [saveStatus, setSaveStatus] = useState('idle'); // 'idle', 'saving', 'saved'

    // Persist notes
    useEffect(() => {
        localStorage.setItem('trip_planner_notes', JSON.stringify(notes));
    }, [notes]);

    // Derived active note
    const activeNote = notes.find(n => n.id === activeNoteId) || notes[0];

    const handleNoteUpdate = (newContent) => {
        setNotes(notes.map(n =>
            n.id === activeNoteId
                ? { ...n, content: newContent, title: newContent.split('\n')[0] || n.title } // Auto-update title from first line
                : n
        ));
    };

    const createNewNote = () => {
        const newId = Date.now();
        const newNote = { id: newId, title: 'New Note', content: '', date: 'Just now' };
        setNotes([newNote, ...notes]);
        setActiveNoteId(newId);
        setIsNotebookEditing(true);
    };

    // Profile State
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [user, setUser] = useState({
        name: 'Guest',
        email: '',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest',
        isLoggedIn: false,
        tripsCompleted: 0,
        memberSince: 'Dec 2025',
        gender: '',
        age: ''
    });

    // Contact Us Modal State
    const [isContactOpen, setIsContactOpen] = useState(false);

    // Login Form State
    const [showLoginForm, setShowLoginForm] = useState(false);
    const [loginConfig, setLoginConfig] = useState({ email: '', password: '' });

    // Rotating Banner State
    const [bannerIndex, setBannerIndex] = useState(0);
    const bannerMessages = [
        "Plan your perfect journey, from inspiration to destination",
        "Your smart companion for stress-free travel planning",
        "Discover, plan, and explore—everything for your next trip in one place",
        "Turn travel dreams into beautifully organized plans",
        "Effortless trip planning for unforgettable adventures."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setBannerIndex((prevIndex) => (prevIndex + 1) % bannerMessages.length);
        }, 10000); // 10 seconds
        return () => clearInterval(interval);
    }, []);

    // Check for existing session on load
    useEffect(() => {
        const savedEmail = localStorage.getItem('trip_planner_email');
        if (savedEmail) {
            console.log('=== SESSION RESTORE ===');
            console.log('Restoring session for:', savedEmail);
            axios.get(`/api/user-profile?email=${savedEmail}`)
                .then(res => {
                    if (res.data.user) {
                        console.log('User found in DB');
                        console.log('Avatar from DB:', res.data.user.avatar?.substring(0, 50), '...');
                        console.log('Is base64?', res.data.user.avatar?.startsWith('data:image/'));
                        setUser({ ...res.data.user, isLoggedIn: true });
                    } else {
                        // If null, it means expired (36h) or deleted
                        console.log("Session expired or user not found");
                        localStorage.removeItem('trip_planner_email');
                    }
                })
                .catch(err => {
                    console.error("Error restoring session:", err);
                    setIsProfileOpen(true); // Force open if error
                });
        } else {
            // No saved email, force profile open for new implementation
            setIsProfileOpen(true);
        }
    }, []);

    const handleGoogleLoginClick = () => {
        setIsProfileOpen(false); // Close profile dropdown
        setShowLoginForm(true);  // Open login modal
    };

    const performLogin = async (e) => {
        e.preventDefault();
        if (!loginConfig.email) return;

        try {
            // Check if user exists in DB
            const res = await axios.get(`/api/user-profile?email=${loginConfig.email}`);

            if (res.data.user) {
                // User found - restore
                setUser({ ...res.data.user, isLoggedIn: true });
                localStorage.setItem('trip_planner_email', loginConfig.email);
            } else {
                // New user - create basic profile
                const derivedName = loginConfig.email.split('@')[0];
                const newUser = {
                    name: derivedName.charAt(0).toUpperCase() + derivedName.slice(1),
                    email: loginConfig.email,
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${derivedName}`,
                    gender: '',
                    age: '',
                    isLoggedIn: true
                };

                // Save to DB
                await axios.post('/api/user-profile', newUser);

                setUser(newUser);
                localStorage.setItem('trip_planner_email', loginConfig.email);
            }
            setShowLoginForm(false);
            setLoginConfig({ email: '', password: '' });
        } catch (error) {
            console.error("Login Error:", error);
            const msg = error.response?.data?.error || error.message;
            alert("Login failed: " + msg);
        }
    };

    const handleMapClick = () => {
        setIsMapOpen(true);

        // Pre-fill destination from main form if available to show route immediately
        if (formData.destination) {
            setMapDestination(formData.destination);
        }

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    });
                },
                (error) => {
                    console.error("Error getting location:", error);
                    // alert("Could not access your location. Please allow location access.");
                    // Fallback to a default location (e.g., NYC)
                    setUserLocation({ lat: 40.7128, lng: -74.0060 });
                }
            );
        } else {
            console.warn("Geolocation is not supported by your browser.");
        }
    };

    const handleLogout = () => {
        setUser({
            name: 'Guest',
            email: '',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest',
            isLoggedIn: false,
            tripsCompleted: 0,
            memberSince: 'Dec 2025',
            gender: '',
            age: ''
        });
        localStorage.removeItem('trip_planner_email');
        setIsProfileOpen(false);
    };

    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const budget = parseFloat(formData.budget);
        const distance = parseFloat(formData.distance);

        if (!budget || isNaN(budget) || !distance || isNaN(distance)) {
            // alert('Please enter valid numbers for Budget and Distance.');
            return;
        }

        setIsLoading(true);
        setAllocation(null);
        setItinerary(null);
        setBudgetWarning(null);

        try {
            await new Promise(r => setTimeout(r, 600));

            const budgetRes = await axios.post('/api/budget-calculation', {
                totalBudget: budget,
                distance: distance,
                travelStyle: formData.travelStyle,
                includeAccommodation: formData.includeAccommodation,
                includeActivities: formData.includeActivities
            });

            // Check if there's a warning instead of allocation
            if (budgetRes.data.warning) {
                setBudgetWarning(budgetRes.data.warning);
            } else {
                setAllocation(budgetRes.data.allocation);
            }

            const itineraryRes = await axios.get('/api/itinerary', {
                params: {
                    budget: budget,
                    includeAccommodation: formData.includeAccommodation,
                    includeActivities: formData.includeActivities
                }
            });
            setItinerary(itineraryRes.data.suggestions);
        } catch (error) {
            console.error('Backend Request Failed, switching to Client-Side Fallback:', error);
            // alert("⚠️ Server Unreachable. Using Offline Mode to generate plan.");

            // FALLBACK: Client-side Logic since Server failed
            // 1. Calculate Budget (Mirroring server logic)
            const totalBudget = budget;

            // Minimum budget validation
            if (totalBudget <= 100) {
                setBudgetWarning("Budget is very low. Please enter a budget greater than ₹100 to see the breakdown.");
                setAllocation(null);
            }
            // New Rule: If distance <= 70km, assign TOTAL budget to Transport
            else if (distance <= 70) {
                setAllocation({
                    transport: totalBudget,
                    accommodation: 0,
                    activities: 0,
                    food: 0
                });
            }
            // Special rule for low budgets (101-299): transport minimum 100
            else if (totalBudget < 300) {
                const transportFixed = 100;
                const remainingBudget = Math.max(0, totalBudget - transportFixed);

                let accommodationRatio = 0.5;  // 50% of remaining
                let activitiesRatio = 0.3;     // 30% of remaining
                let foodRatio = 0.2;           // 20% of remaining

                // Handle Exclusions
                if (!formData.includeAccommodation) accommodationRatio = 0;
                if (!formData.includeActivities) activitiesRatio = 0;

                // New Rule: Exclude food if distance <= 70
                if (distance <= 70) foodRatio = 0;

                // Normalize ratios if any category is excluded
                const totalRatio = accommodationRatio + activitiesRatio + foodRatio;
                if (totalRatio > 0) {
                    accommodationRatio = accommodationRatio / totalRatio;
                    activitiesRatio = activitiesRatio / totalRatio;
                    foodRatio = foodRatio / totalRatio;
                }

                const foodAmount = remainingBudget * foodRatio;

                setAllocation({
                    transport: transportFixed + (distance <= 70 ? foodAmount : 0),
                    accommodation: remainingBudget * accommodationRatio,
                    activities: remainingBudget * activitiesRatio,
                    food: distance <= 70 ? 0 : foodAmount
                });
            }
            // Special rule for medium budgets (300-499): transport fixed at 300
            else if (totalBudget < 500) {
                const transportFixed = 300;
                const remainingBudget = Math.max(0, totalBudget - transportFixed);

                // Distribute remaining budget among other categories
                let accommodationRatio = 0.5;  // 50% of remaining
                let activitiesRatio = 0.3;     // 30% of remaining
                let foodRatio = 0.2;           // 20% of remaining

                // Handle Exclusions
                if (!formData.includeAccommodation) accommodationRatio = 0;
                if (!formData.includeActivities) activitiesRatio = 0;

                // New Rule: Exclude food if distance <= 70
                if (distance <= 70) foodRatio = 0;

                // Normalize ratios if any category is excluded
                const totalRatio = accommodationRatio + activitiesRatio + foodRatio;
                if (totalRatio > 0) {
                    accommodationRatio = accommodationRatio / totalRatio;
                    activitiesRatio = activitiesRatio / totalRatio;
                    foodRatio = foodRatio / totalRatio;
                }

                const foodAmount = remainingBudget * foodRatio;

                setAllocation({
                    transport: transportFixed + (distance <= 70 ? foodAmount : 0),
                    accommodation: remainingBudget * accommodationRatio,
                    activities: remainingBudget * activitiesRatio,
                    food: distance <= 70 ? 0 : foodAmount
                });
            } else {
                // Normal budget allocation for budgets >= 500
                let transportRatio = 0.3;
                let accommodationRatio = 0.4;
                let activitiesRatio = 0.2;
                let foodRatio = 0.1;

                if (distance > 1000) {
                    transportRatio = 0.4;
                    accommodationRatio = 0.3;
                }
                if (formData.travelStyle === 'luxury') {
                    accommodationRatio += 0.1;
                    foodRatio += 0.1;
                    activitiesRatio = Math.max(0, activitiesRatio - 0.1);
                }

                // Adjust for Trip Mode
                if (formData.tripMode === 'bus' || formData.tripMode === 'train') {
                    transportRatio -= 0.1; // Cheaper than driving
                    activitiesRatio += 0.05; // More money for fun
                    foodRatio += 0.05;
                } else if (formData.tripMode === 'bike') {
                    transportRatio -= 0.15; // Very cheap (fuel only)
                    foodRatio += 0.15; // You get hungry biking!
                }

                // Handle Exclusions
                if (!formData.includeAccommodation) accommodationRatio = 0;
                if (!formData.includeActivities) activitiesRatio = 0;

                // Normalize Ratios
                const totalRatio = transportRatio + accommodationRatio + activitiesRatio + foodRatio;
                if (totalRatio > 0) {
                    transportRatio = transportRatio / totalRatio;
                    accommodationRatio = accommodationRatio / totalRatio;
                    activitiesRatio = activitiesRatio / totalRatio;
                    foodRatio = foodRatio / totalRatio;
                }

                const foodAmount = totalBudget * foodRatio;

                setAllocation({
                    transport: (totalBudget * transportRatio) + (distance <= 70 ? foodAmount : 0),
                    accommodation: totalBudget * accommodationRatio,
                    activities: totalBudget * activitiesRatio,
                    food: distance <= 70 ? 0 : foodAmount
                });
            }

            // 2. Generate Mock Itinerary
            const maxAccommodationCost = totalBudget * accommodationRatio;
            setItinerary([
                { type: 'Accommodation', name: 'Offline Resort (Fallback)', cost: maxAccommodationCost, description: 'Generated in offline mode' },
                { type: 'Activity', name: 'Local Sightseeing', cost: 0, description: 'Explore the area' },
                { type: 'Activity', name: 'Peaceful Walk', cost: 0, description: 'Enjoy nature' }
            ]);

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {(user.isLoggedIn || !isProfileOpen) && (
                <Sidebar
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                    onChatClick={() => { setIsChatOpen(true); setIsSidebarOpen(false); }}
                    onProfileClick={() => { setIsProfileOpen(true); setIsSidebarOpen(false); }}
                    onMapClick={() => { handleMapClick(); setIsSidebarOpen(false); }}
                    onNotebookClick={() => { setIsNotebookOpen(true); setIsSidebarOpen(false); }}
                />
            )}
            <div className="main-content" style={{ position: 'relative' }}>

                {/* Fixed Notebook Sidebar (Left Side) */}
                <div className={`notebook-sidebar ${isNotebookOpen ? 'open' : ''}`}>
                    {/* Left Panel: Note History List */}
                    <div style={{
                        width: '180px',
                        background: '#f3f4f6',
                        borderRight: '1px solid #e5e7eb',
                        display: 'flex', flexDirection: 'column',
                        padding: '1rem 0.5rem'
                    }}>
                        <button
                            onClick={createNewNote}
                            style={{
                                width: '100%', padding: '0.6rem', marginBottom: '1rem',
                                background: '#3b82f6', color: 'white', border: 'none',
                                borderRadius: '6px', cursor: 'pointer', fontWeight: 600,
                                display: 'flex', alignItems: 'center', gap: '5px'
                            }}
                        >
                            <span>+</span> New Note
                        </button>

                        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            {notes.map(note => (
                                <button
                                    key={note.id}
                                    onClick={() => setActiveNoteId(note.id)}
                                    style={{
                                        textAlign: 'left', padding: '0.6rem',
                                        background: activeNoteId === note.id ? '#e0e7ff' : 'transparent',
                                        color: activeNoteId === note.id ? '#3730a3' : '#374151',
                                        border: 'none', borderRadius: '6px',
                                        cursor: 'pointer', fontSize: '0.9rem',
                                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                                    }}
                                >
                                    {note.title || <em>Untitled</em>}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Panel: Editor Area */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', background: '#fffbeb', position: 'relative' }}>

                        {/* Close Button */}
                        <button
                            onClick={() => setIsNotebookOpen(false)}
                            style={{
                                position: 'absolute', top: '0.5rem', right: '0.5rem',
                                background: 'transparent', border: 'none', fontSize: '1.2rem',
                                cursor: 'pointer', color: '#888', zIndex: 10
                            }}
                        >✕</button>

                        <div style={{ padding: '1rem', borderBottom: '1px solid #e5e5e5', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ margin: 0, fontSize: '1rem', color: '#444' }}>{activeNote.date}</h2>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button
                                    onClick={() => {
                                        setSaveStatus('saved');
                                        setTimeout(() => setSaveStatus('idle'), 2000);
                                    }}
                                    style={{
                                        fontSize: '0.9rem', padding: '0.4rem 0.8rem',
                                        borderRadius: '0.375rem',
                                        border: 'none',
                                        background: saveStatus === 'saved' ? '#10b981' : '#3b82f6',
                                        color: 'white',
                                        cursor: 'pointer', fontWeight: 500,
                                        display: 'flex', alignItems: 'center', gap: '5px',
                                        transition: 'background 0.2s',
                                        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
                                    }}
                                >
                                    {saveStatus === 'saved' ? (
                                        <><span>✓</span> Saved</>
                                    ) : (
                                        <><span>💾</span> Save</>
                                    )}
                                </button>
                                <button
                                    onClick={() => setIsNotebookEditing(!isNotebookEditing)}
                                    style={{
                                        fontSize: '0.9rem', padding: '0.4rem 0.8rem',
                                        borderRadius: '0.375rem',
                                        border: '1px solid #d1d5db',
                                        background: 'white', color: '#374151',
                                        cursor: 'pointer', fontWeight: 500,
                                        transition: 'all 0.2s',
                                        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
                                    }}
                                >
                                    {isNotebookEditing ? '👁️ Preview' : '✏️ Edit'}
                                </button>
                            </div>
                        </div>

                        {isNotebookEditing ? (
                            <textarea
                                value={activeNote.content}
                                onChange={(e) => handleNoteUpdate(e.target.value)}
                                style={{
                                    flex: 1, width: '100%', resize: 'none',
                                    border: 'none', background: 'transparent',
                                    fontFamily: 'monospace', fontSize: '1rem',
                                    lineHeight: '1.6', outline: 'none',
                                    padding: '1.5rem',
                                    color: '#334155',
                                    boxSizing: 'border-box'
                                }}
                                placeholder="Start typing..."
                                autoFocus
                            ></textarea>
                        ) : (
                            <div
                                onClick={() => setIsNotebookEditing(true)}
                                style={{
                                    flex: 1, width: '100%', overflowY: 'auto',
                                    fontFamily: 'monospace', fontSize: '1rem',
                                    lineHeight: '1.6',
                                    color: '#334155',
                                    whiteSpace: 'pre-wrap', cursor: 'text',
                                    padding: '1.5rem',
                                    boxSizing: 'border-box'
                                }}
                            >
                                {activeNote.content || <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Empty note...</span>}
                            </div>
                        )}
                    </div>
                </div>

                {/* Map Modal */}
                {isMapOpen && (
                    <div style={{
                        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                        zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }} onClick={() => setIsMapOpen(false)}>
                        <div style={{
                            background: 'white', padding: '1rem', borderRadius: '16px', width: '85%', height: '85%',
                            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', position: 'relative',
                            display: 'flex', flexDirection: 'column', gap: '1rem'
                        }} onClick={e => e.stopPropagation()}>
                            <button
                                onClick={() => setIsMapOpen(false)}
                                style={{
                                    position: 'absolute', top: '1rem', right: '1rem',
                                    background: 'white', border: '1px solid #ddd', borderRadius: '50%',
                                    width: '30px', height: '30px', cursor: 'pointer', zIndex: 10
                                }}
                            >✕</button>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: '2rem' }}>
                                    <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#333' }}>
                                        {mapDestination ? 'Route Preview' : 'Your Location'}
                                    </h2>
                                    <div style={{ display: 'flex', gap: '0.5rem', width: '60%' }}>
                                        <input
                                            type="text"
                                            placeholder="Enter destination for directions..."
                                            value={mapDestination}
                                            onChange={(e) => setMapDestination(e.target.value)}
                                            style={{
                                                flex: 1, padding: '0.5rem', borderRadius: '8px', border: '1px solid #d1d5db'
                                            }}
                                        />
                                        {mapDestination && (
                                            <button
                                                onClick={() => setMapDestination('')}
                                                style={{
                                                    padding: '0.5rem 1rem', background: '#ef4444', color: 'white',
                                                    border: 'none', borderRadius: '8px', cursor: 'pointer'
                                                }}
                                            >
                                                Clear
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {mapDestination && (
                                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                                        {[
                                            { id: 'driving', label: 'Car', icon: '🚗' },
                                            { id: 'transit', label: 'Bus/Train', icon: '🚌' },
                                            { id: 'bicycling', label: 'Bike', icon: '🚲' },
                                            { id: 'walking', label: 'Walk', icon: '🚶' }
                                        ].map(mode => (
                                            <button
                                                key={mode.id}
                                                onClick={() => setMapMode(mode.id)}
                                                style={{
                                                    padding: '0.5rem 1rem',
                                                    borderRadius: '20px',
                                                    border: mapMode === mode.id ? '2px solid #3b82f6' : '1px solid #e5e7eb',
                                                    background: mapMode === mode.id ? '#eff6ff' : 'white',
                                                    color: mapMode === mode.id ? '#1d4ed8' : '#374151',
                                                    cursor: 'pointer', fontWeight: 500,
                                                    display: 'flex', alignItems: 'center', gap: '5px'
                                                }}
                                            >
                                                <span>{mode.icon}</span> {mode.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {userLocation ? (
                                <>
                                    {mapDestination && mapMode === 'bicycling' && (
                                        <div style={{
                                            padding: '0.75rem',
                                            background: '#fef3c7',
                                            borderRadius: '8px',
                                            marginBottom: '0.5rem',
                                            fontSize: '0.9rem',
                                            color: '#92400e'
                                        }}>
                                            ⚠️ Bike routes may not display in embed.
                                            <a
                                                href={`https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${encodeURIComponent(mapDestination)}&travelmode=bicycling`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{
                                                    marginLeft: '0.5rem',
                                                    color: '#1d4ed8',
                                                    fontWeight: 600,
                                                    textDecoration: 'underline'
                                                }}
                                            >
                                                Open in Google Maps →
                                            </a>
                                        </div>
                                    )}
                                    <iframe
                                        key={`${mapMode}-${mapDestination}`}
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0, borderRadius: '12px', flex: 1 }}
                                        loading="lazy"
                                        allowFullScreen
                                        src={
                                            mapDestination
                                                ? `https://maps.google.com/maps?f=d&saddr=${userLocation.lat},${userLocation.lng}&daddr=${encodeURIComponent(mapDestination)}&dirflg=${mapMode === 'driving' ? 'd' : mapMode === 'walking' ? 'w' : mapMode === 'bicycling' ? 'b' : 'r'}&output=embed`
                                                : `https://maps.google.com/maps?q=${userLocation.lat},${userLocation.lng}&hl=en&z=14&output=embed`
                                        }
                                    ></iframe>
                                </>
                            ) : (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#6b7280' }}>
                                    <p>Locating you...</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Login Form Modal */}
                {showLoginForm && (
                    <div style={{
                        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                        zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <div style={{
                            background: 'white', padding: '2rem', borderRadius: '16px', width: '350px',
                            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)'
                        }}>
                            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                                <h2 style={{ margin: '0 0 0.5rem 0', color: '#1f2937' }}>Welcome Back</h2>
                                <p style={{ margin: 0, color: '#6b7280' }}>Sign in to access your planned trips</p>
                            </div>

                            <form onSubmit={performLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: '#374151', marginBottom: '0.4rem' }}>Email</label>
                                    <input
                                        type="email"
                                        required
                                        value={loginConfig.email}
                                        onChange={(e) => setLoginConfig({ ...loginConfig, email: e.target.value })}
                                        style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #d1d5db' }}
                                        placeholder="name@example.com"
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: '#374151', marginBottom: '0.4rem' }}>Password</label>
                                    <input
                                        type="password"
                                        required
                                        value={loginConfig.password}
                                        onChange={(e) => setLoginConfig({ ...loginConfig, password: e.target.value })}
                                        style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid #d1d5db' }}
                                        placeholder="••••••••"
                                    />
                                </div>
                                <button type="submit" style={{
                                    marginTop: '1rem', background: '#3b82f6', color: 'white', padding: '0.8rem',
                                    borderRadius: '8px', border: 'none', fontWeight: 600, cursor: 'pointer'
                                }}>
                                    Sign In
                                </button>
                                <button type="button" onClick={() => setShowLoginForm(false)} style={{
                                    background: 'transparent', color: '#6b7280', border: 'none', cursor: 'pointer', fontSize: '0.9rem'
                                }}>
                                    Cancel
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {/* Profile Modal (Dropdown or Centered if Forced) */}
                {isProfileOpen && (
                    <>
                        <div
                            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1999, backdropFilter: !user.isLoggedIn ? 'blur(5px)' : 'none' }}
                            onClick={() => {
                                if (user.isLoggedIn) setIsProfileOpen(false);
                            }}
                        ></div>
                        <div style={{
                            position: 'fixed',
                            top: user.isLoggedIn ? '80px' : '50%',
                            right: user.isLoggedIn ? '40px' : 'auto',
                            left: user.isLoggedIn ? 'auto' : '50%',
                            transform: user.isLoggedIn ? 'none' : 'translate(-50%, -50%)',
                            width: '350px',
                            background: 'white', borderRadius: '16px', zIndex: 2000,
                            boxShadow: '0 10px 25px rgba(0,0,0,0.2)', overflow: 'hidden',
                            animation: 'slideIn 0.2s ease-out',
                            maxHeight: '80vh', overflowY: 'auto'
                        }}>
                            <div style={{ padding: '1.5rem', textAlign: 'center', background: 'linear-gradient(to right, #3b82f6, #8b5cf6)' }}>
                                {/* Hidden file input for profile picture upload */}
                                <input
                                    type="file"
                                    id="profile-pic-upload"
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    onChange={async (e) => {
                                        const file = e.target.files?.[0];
                                        if (file) {
                                            // Convert image to base64
                                            const reader = new FileReader();
                                            reader.onloadend = async () => {
                                                const base64String = reader.result;
                                                const updatedUser = {
                                                    ...user,
                                                    avatar: base64String
                                                };

                                                // Update state immediately for instant feedback
                                                setUser(updatedUser);

                                                // Save to server
                                                try {
                                                    await axios.post('/api/user-profile', updatedUser);
                                                    localStorage.setItem('trip_planner_email', updatedUser.email);
                                                } catch (err) {
                                                    console.error("Failed to update profile picture", err);
                                                }
                                            };
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                />

                                <div
                                    onClick={() => document.getElementById('profile-pic-upload')?.click()}
                                    style={{
                                        width: '80px', height: '80px', margin: '0 auto 1rem',
                                        borderRadius: '50%', background: 'white', padding: '3px',
                                        cursor: 'pointer', position: 'relative',
                                        transition: 'transform 0.2s, box-shadow 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'scale(1.05)';
                                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'scale(1)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                    title="Click to upload new profile picture"
                                >
                                    <img
                                        src={user.isLoggedIn ? user.avatar : "https://api.dicebear.com/7.x/avataaars/svg?seed=Guest"}
                                        alt="Profile"
                                        style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                                    />
                                    {/* Camera icon overlay */}
                                    <div style={{
                                        position: 'absolute',
                                        bottom: '0',
                                        right: '0',
                                        background: '#3b82f6',
                                        borderRadius: '50%',
                                        width: '24px',
                                        height: '24px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: '2px solid white',
                                        fontSize: '12px'
                                    }}>
                                        📷
                                    </div>
                                </div>
                                <h3 style={{ margin: 0, color: 'white', fontSize: '1.4rem' }}>{user.isLoggedIn ? user.name : 'Setup Profile'}</h3>
                                <p style={{ margin: '0.2rem 0 0', color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                                    {user.isLoggedIn ? user.email : 'Complete your details below'}
                                </p>
                            </div>

                            <div style={{ padding: '1.5rem', background: '#f9fafb' }}>
                                <form onSubmit={async (e) => {
                                    e.preventDefault();
                                    const formData = new FormData(e.target);
                                    const updates = Object.fromEntries(formData.entries());

                                    console.log('=== PROFILE UPDATE DEBUG ===');
                                    console.log('Current user.avatar:', user.avatar?.substring(0, 50), '...');
                                    console.log('Is base64 image?', user.avatar?.startsWith('data:image/'));

                                    const updatedUser = {
                                        ...user,
                                        ...updates,
                                        isLoggedIn: true,
                                        // Preserve uploaded images (base64), otherwise generate new avatar
                                        avatar: user.avatar && user.avatar.startsWith('data:image/')
                                            ? user.avatar  // Keep the uploaded base64 image
                                            : `https://api.dicebear.com/7.x/avataaars/svg?seed=${updates.name || 'User'}`  // Generate new avatar
                                    };

                                    console.log('Avatar to send to server:', updatedUser.avatar?.substring(0, 50), '...');

                                    try {
                                        const res = await axios.post('/api/user-profile', updatedUser);

                                        console.log('Server response avatar:', res.data.user?.avatar?.substring(0, 50), '...');

                                        // Ensure we merge the server response with isLoggedIn flag
                                        const finalUser = {
                                            ...(res.data.user || updatedUser),
                                            isLoggedIn: true,  // Always set this to true on successful save
                                            avatar: res.data.user?.avatar || updatedUser.avatar
                                        };

                                        console.log('Final user avatar:', finalUser.avatar?.substring(0, 50), '...');
                                        console.log('=== END DEBUG ===');

                                        setUser(finalUser);
                                        localStorage.setItem('trip_planner_email', finalUser.email);

                                        // Close the profile modal after successful update
                                        setIsProfileOpen(false);
                                    } catch (err) {
                                        console.error("Failed to update profile", err);
                                        // Silent failure - just keep the modal open
                                    }
                                }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div>
                                            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#4b5563', display: 'block', marginBottom: '0.3rem' }}>Full Name</label>
                                            <input name="name" defaultValue={user.name === 'Guest' ? '' : user.name} required placeholder="John Doe" style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #d1d5db' }} />
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                            <div>
                                                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#4b5563', display: 'block', marginBottom: '0.3rem' }}>Gender</label>
                                                <select name="gender" defaultValue={user.gender || ""} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #d1d5db', background: 'white' }}>
                                                    <option value="" disabled>Select</option>
                                                    <option value="male">Male</option>
                                                    <option value="female">Female</option>
                                                    <option value="other">Other</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#4b5563', display: 'block', marginBottom: '0.3rem' }}>Age</label>
                                                <input name="age" type="number" defaultValue={user.age || ""} placeholder="25" style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #d1d5db' }} />
                                            </div>
                                        </div>

                                        <div>
                                            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#4b5563', display: 'block', marginBottom: '0.3rem' }}>Email Address</label>
                                            <input name="email" type="email" defaultValue={user.email} required placeholder="john@example.com" style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #d1d5db' }} />
                                        </div>

                                        <div>
                                            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#4b5563', display: 'block', marginBottom: '0.3rem' }}>Password</label>
                                            <input name="password" type="password" placeholder="••••••••" style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #d1d5db' }} />
                                        </div>

                                        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem', borderRadius: '8px', fontSize: '0.9rem' }}>
                                            {user.isLoggedIn ? 'Update Profile' : 'Create Profile'}
                                        </button>

                                        {user.isLoggedIn && (
                                            <button
                                                type="button"
                                                onClick={handleLogout}
                                                style={{
                                                    width: '100%', padding: '0.8rem',
                                                    border: '1px solid #ef4444', color: '#ef4444', background: 'white',
                                                    borderRadius: '8px', cursor: 'pointer', fontWeight: 600
                                                }}
                                            >
                                                Log Out
                                            </button>
                                        )}
                                    </div>
                                </form>
                            </div>
                        </div>
                    </>
                )}

                {/* Header */}
                <div className="header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button className="hamburger-btn" onClick={() => setIsSidebarOpen(true)} aria-label="Open Menu">
                            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                        </button>
                        <div>
                            <h3 style={{ margin: 0, color: '#6b7280', fontSize: '0.9rem', fontWeight: 500 }}>
                                {(() => {
                                    const hour = new Date().getHours();
                                    if (hour < 12) return 'Good Morning,';
                                    if (hour < 18) return 'Good Afternoon,';
                                    return 'Good Evening,';
                                })()}
                            </h3>
                            <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#1f2937' }}>{user.isLoggedIn ? user.name.split(' ')[0] : 'Guest'}</h1>
                            {dashboardLocationName && (
                                <p style={{ margin: '0.2rem 0 0', fontSize: '0.9rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                    <Icons.Location /> {dashboardLocationName}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="user-profile" style={{ gap: '1rem' }}>
                        {/* Notification Bell */}
                        <button style={{
                            background: 'white', border: '1px solid #f3f4f6', padding: '0.8rem', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 2px 5px rgba(0,0,0,0.03)', cursor: 'pointer', color: '#6b7280',
                            transition: 'all 0.2s'
                        }} className="hover-scale">
                            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                        </button>

                        {/* User Avatar Button */}
                        <button
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            style={{
                                padding: 0, border: 'none', background: 'transparent', cursor: 'pointer'
                            }}
                            title="Profile"
                        >
                            <div className="avatar" style={{
                                width: '45px', height: '45px',
                                border: `2px solid ${isProfileOpen ? '#3b82f6' : 'white'}`,
                                boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
                                borderRadius: '50%', overflow: 'hidden',
                                transition: 'border 0.2s'
                            }}>
                                <img
                                    src={user.isLoggedIn ? user.avatar : "https://api.dicebear.com/7.x/avataaars/svg?seed=Guest"}
                                    alt="User"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                        </button>
                    </div>
                </div>

                {/* Hero Banner */}
                <div className="banner">
                    <h2 key={bannerIndex} className="fade-in">{bannerMessages[bannerIndex]}</h2>
                </div>

                <div className="content-grid">

                    {/* Left Column: Inputs */}
                    <div className="grid-col">
                        <div className="section-title">
                            <span>Trip Preferences</span>
                        </div>

                        {/* Place Name Input Pill */}
                        <div className="pill-card">
                            <div className="pill-icon red" style={{ background: '#fef2f2', color: '#ef4444' }}><Icons.Location /></div>
                            <div className="pill-content">
                                <span className="pill-label">Destination</span>
                                <input
                                    type="text"
                                    className="pill-input"
                                    placeholder="Where to?"
                                    value={formData.destination}
                                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Budget Input Pill */}
                        <div className="pill-card">
                            <div className="pill-icon blue"><Icons.Money /></div>
                            <div className="pill-content">
                                <span className="pill-label">Total Budget</span>
                                <input
                                    type="number"
                                    className="pill-input"
                                    placeholder="₹0.00"
                                    value={formData.budget}
                                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Distance Input Pill */}
                        <div className="pill-card">
                            <div className="pill-icon purple"><Icons.Map /></div>
                            <div className="pill-content">
                                <span className="pill-label">Distance (km)</span>
                                <input
                                    type="number"
                                    className="pill-input"
                                    placeholder="0 km"
                                    value={formData.distance}
                                    onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Style Selector Pill */}
                        <div style={{
                            background: 'white',
                            borderRadius: '24px',
                            padding: '1.5rem',
                            marginBottom: '1rem',
                            boxShadow: '0 2px 5px rgba(0, 0, 0, 0.02)',
                            border: '1px solid #f0f0f0',
                            display: 'flex', flexDirection: 'column', gap: '1rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div className="pill-icon orange" style={{ marginRight: 0 }}><Icons.Star /></div>
                                <span className="pill-label" style={{ fontSize: '1rem' }}>Travel Style</span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8rem' }}>
                                {[
                                    { id: 'budget', label: 'Budget', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L3 7v4c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V7l-9-5zm-1 16H9v-2h2v2zm0-4H9V7h2v7z" /></svg> },
                                    { id: 'standard', label: 'Standard', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V7H1v13h2v-2h18v2h2v-9c0-2.21-1.79-4-4-4z" /></svg> },
                                    { id: 'luxury', label: 'Luxury', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L7 7l5 5 5-5-5-5zm0 18l-5-5 5-5 5 5-5 5z" /></svg> }
                                ].map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => setFormData({ ...formData, travelStyle: option.id })}
                                        style={{
                                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                            padding: '0.8rem 0.5rem',
                                            borderRadius: '16px',
                                            border: formData.travelStyle === option.id ? '2px solid #f97316' : '1px solid #f3f4f6',
                                            background: formData.travelStyle === option.id ? '#fff7ed' : '#f9fafb',
                                            color: formData.travelStyle === option.id ? '#ea580c' : '#4b5563',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s',
                                            fontWeight: 600,
                                            fontSize: '0.85rem'
                                        }}
                                        className="hover-scale"
                                    >
                                        <div style={{ marginBottom: '0.3rem' }}>{option.icon}</div>
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Trip Mode Selector Pill */}
                        <div style={{
                            background: 'white',
                            borderRadius: '24px',
                            padding: '1.5rem',
                            marginBottom: '1rem',
                            boxShadow: '0 2px 5px rgba(0, 0, 0, 0.02)',
                            border: '1px solid #f0f0f0',
                            display: 'flex', flexDirection: 'column', gap: '1rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div className="pill-icon" style={{ marginRight: 0, background: '#ecfdf5', color: '#059669' }}>
                                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                </div>
                                <span className="pill-label" style={{ fontSize: '1rem' }}>Trip Mode</span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                                {[
                                    { id: 'car', label: 'Car', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" /></svg> },
                                    { id: 'bus', label: 'Bus', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z" /></svg> },
                                    { id: 'train', label: 'Train', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M4 15.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h12v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V5c0-3.5-3.58-4-8-4s-8 .5-8 4v10.5zm8 1.5c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm6-7H6V5h12v5z" /></svg> },
                                    { id: 'bike', label: 'Bike', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM5 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5zm5.8-10l2.4-2.4.8.8c1.3 1.3 3 2.1 5.1 2.1V9c-1.5 0-2.7-.6-3.6-1.5l-1.9-1.9c-.5-.4-1-.6-1.6-.6s-1.1.2-1.4.6L7.8 8.4c-.4.4-.6.9-.6 1.4 0 .6.2 1.1.6 1.4L11 14v5h2v-6.2l-2.2-2.3zM19 12c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5z" /></svg> }
                                ].map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => setFormData({ ...formData, tripMode: option.id })}
                                        style={{
                                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                            padding: '0.6rem 0.2rem',
                                            borderRadius: '12px',
                                            border: formData.tripMode === option.id ? '2px solid #059669' : '1px solid #f3f4f6',
                                            background: formData.tripMode === option.id ? '#ecfdf5' : '#f9fafb',
                                            color: formData.tripMode === option.id ? '#059669' : '#4b5563',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s',
                                            fontWeight: 600,
                                            fontSize: '0.8rem'
                                        }}
                                        className="hover-scale"
                                    >
                                        <div style={{ marginBottom: '0.3rem' }}>{option.icon}</div>
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Feature Selection Pill */}
                        <div style={{
                            background: 'white',
                            borderRadius: '24px',
                            padding: '1.5rem',
                            marginBottom: '1rem',
                            boxShadow: '0 2px 5px rgba(0, 0, 0, 0.02)',
                            border: '1px solid #f0f0f0',
                            display: 'flex', flexDirection: 'column', gap: '1rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div className="pill-icon" style={{ marginRight: 0, background: '#f0f9ff', color: '#0369a1' }}>
                                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                                </div>
                                <span className="pill-label" style={{ fontSize: '1rem' }}>Included Features</span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer', background: formData.includeAccommodation ? '#eff6ff' : 'transparent', border: formData.includeAccommodation ? '1px solid #bfdbfe' : '1px solid transparent' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <img src="/accommodation-icon.svg" alt="" style={{ width: '24px', height: '24px' }} />
                                        <span style={{ color: '#374151', fontWeight: 500 }}>Accommodation</span>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={formData.includeAccommodation}
                                        onChange={(e) => setFormData({ ...formData, includeAccommodation: e.target.checked })}
                                        style={{ width: '1.2rem', height: '1.2rem', cursor: 'pointer' }}
                                    />
                                </label>

                                <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer', background: formData.includeActivities ? '#eff6ff' : 'transparent', border: formData.includeActivities ? '1px solid #bfdbfe' : '1px solid transparent' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <img src="/activities-icon.svg" alt="" style={{ width: '24px', height: '24px' }} />
                                        <span style={{ color: '#374151', fontWeight: 500 }}>Activities</span>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={formData.includeActivities}
                                        onChange={(e) => setFormData({ ...formData, includeActivities: e.target.checked })}
                                        style={{ width: '1.2rem', height: '1.2rem', cursor: 'pointer' }}
                                    />
                                </label>
                            </div>
                        </div>

                        <button
                            className="btn-primary"
                            onClick={handleSubmit}
                            disabled={isLoading}
                            style={{ width: '100%', marginTop: '1rem', opacity: isLoading ? 0.7 : 1, cursor: isLoading ? 'not-allowed' : 'pointer' }}
                        >
                            {isLoading ? (
                                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    <svg className="animate-spin" style={{ width: '20px', height: '20px' }} fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    Planning...
                                </span>
                            ) : 'Plan My Trip'}
                        </button>
                    </div>

                    {/* Right Column: Results */}
                    <div className="grid-col">

                        {/* Allocation Results */}
                        <div className="section-title">
                            <span>Budget Breakdown</span>
                        </div>
                        {budgetWarning ? (
                            <div style={{
                                background: '#fef2f2',
                                padding: '1.5rem',
                                borderRadius: '20px',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.02)',
                                border: '2px solid #fecaca',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚠️</div>
                                <div style={{ color: '#991b1b', fontWeight: 600, fontSize: '1.1rem' }}>
                                    {budgetWarning}
                                </div>
                            </div>
                        ) : allocation ? (
                            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}>
                                {[
                                    { label: 'Transport', val: allocation.transport, color: '#3b82f6' },
                                    formData.includeAccommodation ? { label: 'Accommodation', val: allocation.accommodation, color: '#8b5cf6' } : null,
                                    formData.includeActivities ? { label: 'Activities', val: allocation.activities, color: '#f97316' } : null,
                                    Number(formData.distance) > 70 ? { label: 'Food', val: allocation.food, color: '#10b981' } : null
                                ].filter(Boolean).map((item, idx) => (
                                    <div key={idx} style={{ marginBottom: '1rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                                            <span style={{ fontWeight: 500, color: '#6b7280' }}>{item.label}</span>
                                            <span style={{ fontWeight: 700 }}>₹{item.val.toFixed(2)}</span>
                                        </div>
                                        <div style={{ height: '8px', background: '#f3f4f6', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{ width: `${(item.val / formData.budget * 100)}%`, background: item.color, height: '100%' }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af', border: '2px dashed #e5e7eb', borderRadius: '20px' }}>
                                Enter your details to see the breakdown
                            </div>
                        )}

                        {/* Itinerary Suggestion Preview */}
                        {itinerary && (
                            <div style={{ marginTop: '2rem' }}>
                                <div className="section-title">
                                    <span>Recommended Places</span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {itinerary.slice(0, 3).map((item, idx) => (
                                        <div key={idx} className="pill-card" style={{ margin: 0, borderRadius: '15px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                                                    <div style={{ fontSize: '0.85rem', color: '#6b7280' }}>{item.type}</div>
                                                </div>
                                                <div style={{ fontWeight: 700, color: '#3b82f6' }}>₹{Number(item.cost).toFixed(2)}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>
                </div>

                {/* Chatbot Fixed Bottom Right */}
                <div className="chatbot-overlay">
                    <Chatbot isOpenControlled={isChatOpen} setOpenControlled={setIsChatOpen} />
                </div>

                {/* Contact Us Floating Button */}
                <button
                    onClick={() => setIsContactOpen(true)}
                    style={{
                        position: 'fixed',
                        bottom: '30px',
                        left: '30px',
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #007BFF 0%, #00C6FF 100%)',
                        border: 'none',
                        boxShadow: '0 4px 15px rgba(0, 123, 255, 0.4)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.75rem',
                        fontWeight: 'bold',
                        color: 'white',
                        zIndex: 1500,
                        transition: 'all 0.3s ease',
                        fontFamily: 'monospace'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                    }}
                    title="Contact Developer"
                >
                    &lt;/&gt;
                </button>

                {/* Contact Us Modal */}
                {isContactOpen && (
                    <>
                        <div
                            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 2000 }}
                            onClick={() => setIsContactOpen(false)}
                        ></div>
                        <div style={{
                            position: 'fixed',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '400px',
                            background: 'white',
                            borderRadius: '20px',
                            zIndex: 2001,
                            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                            overflow: 'hidden'
                        }} onClick={(e) => e.stopPropagation()}>
                            {/* Header */}
                            <div style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                padding: '2rem',
                                textAlign: 'center',
                                position: 'relative'
                            }}>
                                <button
                                    onClick={() => setIsContactOpen(false)}
                                    style={{
                                        position: 'absolute',
                                        top: '1rem',
                                        right: '1rem',
                                        background: 'rgba(255,255,255,0.2)',
                                        border: 'none',
                                        borderRadius: '50%',
                                        width: '30px',
                                        height: '30px',
                                        color: 'white',
                                        cursor: 'pointer',
                                        fontSize: '1.2rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                >
                                    ✕
                                </button>
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '50%',
                                    background: 'white',
                                    margin: '0 auto 1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '2.5rem'
                                }}>
                                    👨‍💻
                                </div>
                                <h2 style={{ margin: 0, color: 'white', fontSize: '1.5rem' }}>Contact Us</h2>
                                <p style={{ margin: '0.5rem 0 0', color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                                    Get in touch with the developer
                                </p>
                            </div>

                            {/* Content */}
                            <div style={{ padding: '2rem' }}>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#6b7280', marginBottom: '0.5rem' }}>
                                        Developer Name
                                    </label>
                                    <div style={{
                                        padding: '0.75rem 1rem',
                                        background: '#dbeafe', // Bright light blue
                                        borderRadius: '8px',
                                        fontSize: '1.1rem',
                                        fontWeight: 700,
                                        color: '#1e40af', // Deep bright blue
                                        border: '1px solid #bfdbfe'
                                    }}>
                                        DOVARI RAHUL
                                    </div>
                                </div>

                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#6b7280', marginBottom: '0.5rem' }}>
                                        Email Address
                                    </label>
                                    <div style={{
                                        padding: '0.75rem 1rem',
                                        background: '#dbeafe',
                                        borderRadius: '8px',
                                        fontSize: '1rem',
                                        color: '#1e40af',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        border: '1px solid #bfdbfe'
                                    }}>
                                        <span>📧</span>
                                        <a
                                            href="mailto:rahuldovari90@gmail.com"
                                            style={{ color: '#2563eb', textDecoration: 'none', flex: 1, fontWeight: '600' }}
                                        >
                                            rahuldovari90@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <a
                                    href="mailto:rahuldovari90@gmail.com?subject=Inquiry about Trip Planner&body=Hi Rahul,%0D%0A%0D%0AI have a question about the Trip Planner application.%0D%0A%0D%0A"
                                    style={{
                                        display: 'block',
                                        width: '60%', // Medium width
                                        margin: '0 auto', // Center it
                                        padding: '0.8rem 1.5rem', // Medium padding
                                        background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
                                        color: 'white',
                                        textAlign: 'center',
                                        borderRadius: '12px',
                                        textDecoration: 'none',
                                        fontWeight: 700,
                                        fontSize: '1rem', // Medium font size
                                        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
                                        transition: 'all 0.2s',
                                        letterSpacing: '0.5px',
                                        cursor: 'pointer'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(37, 99, 235, 0.5)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.4)';
                                    }}
                                >
                                    📩 Send Email
                                </a>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
axios.get(`${import.meta.env.VITE_API_URL}/api/trips`)
    .then(res => console.log(res.data))
    .catch(err => console.log(err));
export default Home;

