import { useState } from 'react';
import { Clock } from './components/FlipClock/Clock';
import { WallpaperManager } from './components/Wallpaper/WallpaperManager';
import { SettingsPanel } from './components/Settings/SettingsPanel';
import { useSettings } from './hooks/useSettings';

function App() {
  const { settings, setSettings } = useSettings();
  const [wallpaperRefresh, setWallpaperRefresh] = useState(0);

  const handleWallpaperChange = () => {
    setWallpaperRefresh(prev => prev + 1);
  };

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center relative"
      style={{ '--card-opacity': settings.cardOpacity / 100 } as React.CSSProperties}
    >
      <WallpaperManager 
        blur={settings.wallpaperBlur}
        brightness={settings.wallpaperBrightness}
        overlayOpacity={settings.wallpaperOverlay}
        refreshTrigger={wallpaperRefresh}
      />
      
      <Clock 
        format12Hour={settings.format12Hour}
        showSeconds={settings.showSeconds}
        cardStyle={settings.cardStyle}
      />

      <SettingsPanel 
        settings={settings}
        updateSettings={setSettings}
        onWallpaperChange={handleWallpaperChange}
      />
    </div>
  );
}

export default App;
