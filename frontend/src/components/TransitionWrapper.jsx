import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * TransitionWrapper Component
 * Implements the "Cassandra Rossal" smooth transition effect.
 * Features a slide-up and fade-in animation using Tailwind CSS.
 */
const TransitionWrapper = ({ children }) => {
    const location = useLocation();
    const [displayLocation, setDisplayLocation] = useState(location);
    const [transitionStage, setTransitionStage] = useState('fadeIn');

    useEffect(() => {
        if (location !== displayLocation) {
            setTransitionStage('fadeOut');
        }
    }, [location, displayLocation]);

    const onAnimationEnd = () => {
        if (transitionStage === 'fadeOut') {
            setTransitionStage('fadeIn');
            setDisplayLocation(location);
        }
    };

    return (
        <div
            className={`
        transform transition-all duration-500 ease-in-out
        ${transitionStage === 'fadeIn' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
      `}
            onTransitionEnd={onAnimationEnd}
        >
            {children}
        </div>
    );
};

export default TransitionWrapper;
