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
        <p className="t365-label-mono text-[#00D9F5] mb-3">TRONIX365 STORE</p>
        <h1 className="t365-subsection-title text-2xl mb-3">Hardware &amp; Electronics Store</h1>
        <p className="t365-body mb-6">
          Browse sensors, microcontroller boards, robotics components, and development kits in the Tronix365 store.
        </p>
        <a
          href={storeUrl}
          className="t365-btn-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9F5]"
        >
          Open Tronix365 Store
        </a>
      </div>
    </div>
  );
};

export default StoreRedirect;
