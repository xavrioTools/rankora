import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    atOptions?: {
      key: string;
      format: string;
      height: number;
      width: number;
      params: Record<string, unknown>;
    };
  }
}

const AdsterraLeaderboardBanner = () => {
  const bannerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = bannerRef.current;
    if (!container) return;

    // Duplicate script/iframe ban'ne se bachane ke liye
    container.innerHTML = '';

    window.atOptions = {
      key: '9a92cdeb09a0756079883c92adf59aff',
      format: 'iframe',
      height: 90,
      width: 728,
      params: {},
    };

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://bauval.org/22/9a92cdeb09a0756079883c92adf59aff';
    script.async = true;

    container.appendChild(script);

    return () => {
      container.innerHTML = '';
    };
  }, []);

  return (
    <div className="w-full my-4 hidden md:flex justify-center items-center overflow-hidden">
      <div
        ref={bannerRef}
        className="w-[728px] h-[90px] flex items-center justify-center"
      />
    </div>
  );
};

export default AdsterraLeaderboardBanner;