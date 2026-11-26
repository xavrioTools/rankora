import { useEffect, useState } from 'react';
import AdsterraLeaderboardBanner from './AdsterraLeaderboardBanner';
import AdsterraMobileBanner from './AdsterraMobileBanner';

const useIsMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < breakpoint : false
  );

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < breakpoint);
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);

  return isMobile;
};

const ResponsiveBannerSlot = () => {
  const isMobile = useIsMobile(768);

  return isMobile ? <AdsterraMobileBanner /> : <AdsterraLeaderboardBanner />;
};

export default ResponsiveBannerSlot;