import { useState } from 'react';

interface Settings {
  format12Hour: boolean;
  showSeconds: boolean;
  wallpaperBlur: number;
  wallpaperBrightness: number;
  wallpaperOverlay: number;
  cardStyle: 'solid' | 'translucent';
  cardOpacity: number;
}

const defaultSettings: Settings = {
  format12Hour: false,
  showSeconds: true,
  wallpaperBlur: 0,
  wallpaperBrightness: 100,
  wallpaperOverlay: 0,
  cardStyle: 'solid',
  cardOpacity: 40,
};

export const useSettings = () => {
  const [settings, setSettingsState] = useState<Settings>(() => {
    const saved = localStorage.getItem('flipclock_settings');
    if (saved) {
      try {
        return { ...defaultSettings, ...JSON.parse(saved) };
      } catch (e) {
        return defaultSettings;
      }
    }
    return defaultSettings;
  });

  const setSettings = (newSettings: Partial<Settings>) => {
    setSettingsState((prev) => {
      const updated = { ...prev, ...newSettings };
      localStorage.setItem('flipclock_settings', JSON.stringify(updated));
      return updated;
    });
  };

  return { settings, setSettings };
};
