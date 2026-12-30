import React, { useEffect } from 'react';

const StoreRedirect = () => {
  const storeUrl = 'https://www.tronix365.in/e-commerse/';

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hostname.includes('tronix365.in')) {
      window.location.replace('/e-commerse/');
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1018] text-[#EAF2F8] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-[#182330] border border-[rgba(145,164,183,0.2)] rounded-[6px] p-8 text-center">
        <p className="font-plex-mono text-xs text-[#00D9F5] mb-3">TRONIX365 STORE</p>
        <h1 className="font-space text-2xl font-bold mb-3">Hardware &amp; Electronics Store</h1>
        <p className="font-inter text-sm text-[#91A4B7] mb-6">
          Continue to the Tronix365 E-Commerce Store for components, modules, and development kits.
        </p>
        <a
          href={storeUrl}
          className="inline-flex items-center justify-center px-6 py-3 rounded-[4px] bg-[#00D9F5] hover:bg-[#00B8D4] text-[#06131A] font-space font-semibold text-sm transition-colors"
        >
          Open Tronix365 Store
        </a>
      </div>
    </div>
  );
};

export default StoreRedirect;
