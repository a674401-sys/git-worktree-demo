import React, { useState, useEffect } from 'react';
import './CookieConsent.css';

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isClosing, setIsClosing] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookieConsent');
        if (!consent) {
            // Slight delay for better UX
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleConsent = (decision) => {
        // Start closing animation
        setIsClosing(true);
        setTimeout(() => {
            localStorage.setItem('cookieConsent', decision);
            setIsVisible(false);
            setIsClosing(false);
        }, 400); // Matches CSS transition duration
    };

    if (!isVisible) return null;

    return (
        <div className={`cookie-consent-overlay ${isClosing ? 'closing' : ''}`}>
            <div className="cookie-consent-container">
                <div className="cookie-consent-content">
                    <h3>We Value Your Privacy</h3>
                    <p>
                        We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
                    </p>
                </div>
                <div className="cookie-consent-actions">
                    <button 
                        className="btn-reject"
                        onClick={() => handleConsent('rejected')}
                    >
                        Reject All
                    </button>
                    <button 
                        className="btn-accept"
                        onClick={() => handleConsent('accepted')}
                    >
                        Accept All
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CookieConsent;
