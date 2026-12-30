import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';

const RoboticArmCanvas = lazy(() => import('./RoboticArmCanvas'));

function canRunWebGL2() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGL2RenderingContext && canvas.getContext('webgl2'));
  } catch {
    return false;
  }
}

const HeroRoboticsStage = () => {
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [is3DReady, setIs3DReady] = useState(false);
  const [contextFailed, setContextFailed] = useState(false);
  const [poseMode, setPoseMode] = useState('inspect');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isDesktop && !prefersReducedMotion && canRunWebGL2()) {
      setShouldMount3D(true);
    }
  }, []);

  const handleReady = useCallback(() => {
    setIs3DReady(true);
  }, []);

  const handleContextLost = useCallback(() => {
    setContextFailed(true);
    setShouldMount3D(false);
  }, []);

  const showLive3D = shouldMount3D && !contextFailed;

  return (
    <div
      className="relative w-full h-[320px] sm:h-[420px] lg:h-[560px] rounded-[6px] border border-[rgba(145,164,183,0.18)] bg-[#111924] overflow-hidden"
      aria-label="Tronix365 6-Axis Robotics Bench and PCB Test Fixture"
    >
      {/* Subtle calibrated bench grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(145,164,183,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(145,164,183,0.08) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Corner registration ticks */}
      <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#00D9F5]/60 pointer-events-none z-20" />
      <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#00D9F5]/60 pointer-events-none z-20" />
      <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#00D9F5]/60 pointer-events-none z-20" />
      <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#00D9F5]/60 pointer-events-none z-20" />

      {/* Top technical telemetry bar */}
      <div className="absolute top-4 left-6 right-6 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 font-plex-mono text-[11px] tracking-wider text-[#91A4B7]">
          <span className="inline-block w-2 h-2 rounded-full bg-[#00D9F5]" />
          <span>LAB-CELL-01 // 6-DOF BENCH</span>
        </div>
        <span className="font-plex-mono text-[11px] text-[#91A4B7]/80 hidden sm:inline">
          {showLive3D && is3DReady ? 'DRAG TO ORBIT' : 'STATIC BENCH VIEW'}
        </span>
      </div>

      {/* Static poster fallback (always rendered underneath until 3D is ready, and used exclusively on mobile / reduced-motion) */}
      <img
        src="/hero-arm-poster.png"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = '/hero-lab.png';
        }}
        alt="Tronix365 6-axis robotic arm poised over an embedded PCB test fixture"
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
          showLive3D && is3DReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t from-[#0B1018]/80 via-transparent to-[#0B1018]/30 pointer-events-none transition-opacity duration-500 ${
          showLive3D && is3DReady ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Lazy-loaded 3D Canvas on desktop */}
      {showLive3D && (
        <div
          className={`relative z-10 w-full h-full transition-opacity duration-500 ${
            is3DReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Suspense fallback={null}>
            <RoboticArmCanvas
              onReady={handleReady}
              onContextLost={handleContextLost}
              activePreset={poseMode}
            />
          </Suspense>
        </div>
      )}

      {/* Bottom control strip */}
      <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 z-20 flex items-center justify-between gap-2 sm:gap-4">
        <div className="font-plex-mono text-[10px] sm:text-[11px] whitespace-nowrap text-[#91A4B7] bg-[#0B1018]/80 border border-[rgba(145,164,183,0.16)] rounded-[4px] px-2.5 py-1 backdrop-blur-sm">
          ACTUATOR: <span className="text-[#EAF2F8]">6-AXIS</span> &nbsp;|&nbsp; FIXTURE:{' '}
          <span className="text-[#EAF2F8]">ESP32-CTRL</span>
        </div>

        {showLive3D && is3DReady && (
          <div className="flex items-center gap-1.5 bg-[#0B1018]/85 border border-[rgba(145,164,183,0.22)] rounded-[4px] p-1 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setPoseMode('inspect')}
              className={`px-2.5 py-1 rounded-[2px] font-plex-mono text-[11px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5] ${
                poseMode === 'inspect'
                  ? 'bg-[#00D9F5] text-[#06131A] font-semibold'
                  : 'text-[#91A4B7] hover:text-[#EAF2F8]'
              }`}
            >
              Inspect
            </button>
            <button
              type="button"
              onClick={() => setPoseMode('probe')}
              className={`px-2.5 py-1 rounded-[2px] font-plex-mono text-[11px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5] ${
                poseMode === 'probe'
                  ? 'bg-[#FF7438] text-[#06131A] font-semibold'
                  : 'text-[#91A4B7] hover:text-[#EAF2F8]'
              }`}
            >
              Probe PCB
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroRoboticsStage;
