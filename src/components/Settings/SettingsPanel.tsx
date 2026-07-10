import React, { useRef, useState, useEffect } from 'react';
import { saveWallpaper, removeWallpaper } from '../../utils/storage';

interface SettingsPanelProps {
  settings: {
    format12Hour: boolean;
    showSeconds: boolean;
    wallpaperBlur: number;
    wallpaperBrightness: number;
    wallpaperOverlay: number;
    cardStyle: 'solid' | 'translucent';
    cardOpacity: number;
  };
  updateSettings: (newSettings: any) => void;
  onWallpaperChange: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, updateSettings, onWallpaperChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsOpen(false);
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await saveWallpaper(file);
      onWallpaperChange();
    }
  };

  const handleRemoveWallpaper = async () => {
    await removeWallpaper();
    onWallpaperChange();
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="bg-[#111] border border-[#333] rounded-lg p-4 w-72 shadow-xl text-sm text-gray-300 flex flex-col gap-4">
          
          <div className="flex justify-between items-center">
            <h3 className="text-white font-bold text-base">Settings</h3>
            <button onClick={() => setIsOpen(false)} className="hover:text-white transition">✕</button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block mb-1">Wallpaper</label>
              <div className="flex gap-2">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 bg-[#222] hover:bg-[#333] py-1.5 rounded transition text-center text-white"
                >
                  Upload
                </button>
                <button 
                  onClick={handleRemoveWallpaper}
                  className="flex-1 bg-[#222] hover:bg-[#333] py-1.5 rounded transition text-center text-red-400"
                >
                  Remove
                </button>
              </div>
              <input 
                type="file" 
                ref={fileInputRef}
                className="hidden" 
                accept="image/*,video/mp4,video/webm,image/gif"
                onChange={handleFileUpload}
              />
            </div>

            <div>
              <label className="flex justify-between mb-1">
                <span>Blur</span>
                <span>{settings.wallpaperBlur}px</span>
              </label>
              <input 
                type="range" min="0" max="30" 
                value={settings.wallpaperBlur}
                onChange={(e) => updateSettings({ wallpaperBlur: Number(e.target.value) })}
                className="w-full accent-white"
              />
            </div>

            <div>
              <label className="flex justify-between mb-1">
                <span>Brightness</span>
                <span>{settings.wallpaperBrightness}%</span>
              </label>
              <input 
                type="range" min="20" max="100" 
                value={settings.wallpaperBrightness}
                onChange={(e) => updateSettings({ wallpaperBrightness: Number(e.target.value) })}
                className="w-full accent-white"
              />
            </div>

            <div>
              <label className="flex justify-between mb-1">
                <span>Dark Overlay</span>
                <span>{settings.wallpaperOverlay}%</span>
              </label>
              <input 
                type="range" min="0" max="80" 
                value={settings.wallpaperOverlay}
                onChange={(e) => updateSettings({ wallpaperOverlay: Number(e.target.value) })}
                className="w-full accent-white"
              />
            </div>

            <div>
              <label className="block mb-1">Card Style</label>
              <div className="flex gap-2">
                {(['solid', 'translucent'] as const).map(style => (
                  <button
                    key={style}
                    onClick={() => updateSettings({ cardStyle: style })}
                    className={`flex-1 py-1.5 rounded transition text-center capitalize ${
                      settings.cardStyle === style 
                        ? 'bg-white text-black font-bold' 
                        : 'bg-[#222] hover:bg-[#333] text-gray-300'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {settings.cardStyle === 'translucent' && (
              <div>
                <label className="flex justify-between mb-1">
                  <span>Card Opacity</span>
                  <span>{settings.cardOpacity}%</span>
                </label>
                <input 
                  type="range" min="0" max="100" 
                  value={settings.cardOpacity}
                  onChange={(e) => updateSettings({ cardOpacity: Number(e.target.value) })}
                  className="w-full accent-white"
                />
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-[#333]">
              <label>12-Hour Format</label>
              <input 
                type="checkbox" 
                checked={settings.format12Hour}
                onChange={(e) => updateSettings({ format12Hour: e.target.checked })}
                className="w-4 h-4 accent-white"
              />
            </div>

            <div className="flex items-center justify-between">
              <label>Show Seconds</label>
              <input 
                type="checkbox" 
                checked={settings.showSeconds}
                onChange={(e) => updateSettings({ showSeconds: e.target.checked })}
                className="w-4 h-4 accent-white"
              />
            </div>
          </div>
        </div>
      )}

      {!isFullscreen && (
        <div className="flex gap-2">
          <button 
            onClick={toggleFullscreen}
            className="p-3 rounded-full bg-black/50 hover:bg-black/80 text-white/50 hover:text-white transition backdrop-blur border border-white/10"
            aria-label="Toggle Fullscreen"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path></svg>
          </button>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-3 rounded-full bg-black/50 hover:bg-black/80 text-white/50 hover:text-white transition backdrop-blur border border-white/10"
            aria-label="Settings"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};
