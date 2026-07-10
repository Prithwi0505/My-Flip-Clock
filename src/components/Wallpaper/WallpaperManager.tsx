import React, { useEffect, useState } from 'react';
import { getWallpaper } from '../../utils/storage';

interface WallpaperManagerProps {
  blur: number; // 0-30
  brightness: number; // 20-100
  overlayOpacity: number; // 0-80
  refreshTrigger: number;
}

export const WallpaperManager: React.FC<WallpaperManagerProps> = ({ blur, brightness, overlayOpacity, refreshTrigger }) => {
  const [wallpaperUrl, setWallpaperUrl] = useState<string | null>(null);
  const [isVideo, setIsVideo] = useState(false);

  useEffect(() => {
    let currentUrl: string | null = null;
    
    const loadWallpaper = async () => {
      try {
        const file = await getWallpaper();
        if (file) {
          const url = URL.createObjectURL(file);
          currentUrl = url;
          setWallpaperUrl(url);
          setIsVideo(file.type.startsWith('video/'));
        } else {
          setWallpaperUrl(null);
        }
      } catch (error) {
        console.error("Failed to load wallpaper", error);
      }
    };

    loadWallpaper();

    return () => {
      if (currentUrl) {
        URL.revokeObjectURL(currentUrl);
      }
    };
  }, [refreshTrigger]);

  if (!wallpaperUrl) return <div className="fixed inset-0 bg-black z-[-2]" />;

  const filterStyle = {
    filter: `blur(${blur}px) brightness(${brightness}%)`,
    transform: blur > 0 ? `scale(${1 + blur * 0.05})` : 'none', // Prevents blur edges from showing black background
  };

  return (
    <>
      <div className="fixed inset-0 z-[-2] overflow-hidden bg-black">
        {isVideo ? (
          <video 
            src={wallpaperUrl} 
            className="w-full h-full object-cover"
            style={filterStyle}
            autoPlay 
            loop 
            muted 
            playsInline
          />
        ) : (
          <img 
            src={wallpaperUrl} 
            className="w-full h-full object-cover"
            style={filterStyle}
            alt="Wallpaper"
          />
        )}
      </div>
      {/* Dark Overlay */}
      <div 
        className="fixed inset-0 z-[-1] pointer-events-none transition-opacity duration-300"
        style={{ backgroundColor: `rgba(0,0,0,${overlayOpacity / 100})` }}
      />
    </>
  );
};
