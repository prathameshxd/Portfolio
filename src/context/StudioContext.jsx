import React, { createContext, useContext, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { playTick, playSwitch, playPop } from '../utils/soundEngine';

const StudioContext = createContext({
  soundEnabled: false,
  toggleSound: () => {},
  triggerSound: () => {},
});

export function StudioProvider({ children }) {
  const [soundEnabled, setSoundEnabled] = useState(false);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playSwitch(true);
      return next;
    });
  }, []);

  const triggerSound = useCallback(
    (type = 'tick') => {
      if (!soundEnabled) return;
      if (type === 'pop') playPop();
      else if (type === 'switchOn') playSwitch(true);
      else if (type === 'switchOff') playSwitch(false);
      else playTick();
    },
    [soundEnabled]
  );

  return (
    <StudioContext.Provider value={{ soundEnabled, toggleSound, triggerSound }}>
      {children}
    </StudioContext.Provider>
  );
}

StudioProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useStudio() {
  return useContext(StudioContext);
}
