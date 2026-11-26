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

const AdsterraMobileBanner = () => {
  const bannerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = bannerRef.current;
    if (!container) return;

    // Duplicate script/iframe ban'ne se bachane ke liye
    container.innerHTML = '';

    window.atOptions = {
      key: 'fde51ffe5d291ec3a4822809440600b3',
      format: 'iframe',
      height: 50,
      width: 320,
      params: {},
    };

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://bauval.org/22/fde51ffe5d291ec3a4822809440600b3';
    script.async = true;

    container.appendChild(script);

    return () => {
      container.innerHTML = '';
    };
  }, []);

  return (
    <div className="w-full my-3 flex md:hidden justify-center items-center overflow-hidden">
      <div
        ref={bannerRef}
        className="w-[320px] h-[50px] flex items-center justify-center"
      />
    </div>
  );
};

export default AdsterraMobileBanner;