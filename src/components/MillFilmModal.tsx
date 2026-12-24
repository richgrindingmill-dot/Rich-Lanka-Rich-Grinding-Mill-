import {
  Loader2,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BRAND, IMAGES, MILL_FILM_URL } from '../data/siteData';

export interface MillFilmModalProps {
  open: boolean;
  onClose: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MillFilmModal({ open, onClose }: MillFilmModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!open) {
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
      setPlaying(false);
      setEnded(false);
      setCurrentTime(0);
      return;
    }

    setLoadError(false);
    setLoading(true);
    setEnded(false);
    setCurrentTime(0);

    if (video) {
      video.currentTime = 0;
      video.muted = false;
      setMuted(false);
      video.load();
      video
        .play()
        .then(() => {
          setPlaying(true);
          setLoading(false);
        })
        .catch(() => {
          // If unmuted autoplay is blocked by browser policy, retry muted
          video.muted = true;
          setMuted(true);
          video
            .play()
            .then(() => {
              setPlaying(true);
              setLoading(false);
            })
            .catch(() => {
              setPlaying(false);
            });
        });
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' && e.target === document.body) {
        e.preventDefault();
        if (video) {
          if (video.paused || video.ended) {
            if (video.ended) {
              video.currentTime = 0;
              setEnded(false);
            }
            video
              .play()
              .then(() => setPlaying(true))
              .catch(() => setPlaying(false));
          } else {
            video.pause();
            setPlaying(false);
          }
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      if (video) {
        video.pause();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      if (video.ended) {
        video.currentTime = 0;
        setEnded(false);
      }
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
  };

  const handleSeek = (ratio: number) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    const target = clamped * duration;
    video.currentTime = target;
    setCurrentTime(target);
    if (ended && clamped < 1) {
      setEnded(false);
    }
  };

  const handleFullscreen = () => {
    const el = stageRef.current ?? videoRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (
      videoRef.current &&
      'webkitEnterFullscreen' in videoRef.current
    ) {
      (
        videoRef.current as HTMLVideoElement & {
          webkitEnterFullscreen: () => void;
        }
      ).webkitEnterFullscreen();
    }
  };

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Rich Grinding Mill Film"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-white/15 bg-[#0A0A0A] shadow-2xl flex flex-col max-h-[94vh]">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#0A0A0A] shrink-0">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
            <span className="text-[#D3FF33]">/ THE FILM</span>
            <span className="text-neutral-600 hidden sm:inline">—</span>
            <span className="text-neutral-300 hidden sm:inline">
              {BRAND.subName}, NEGOMBO
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close film"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-neutral-300 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video stage — framed cleanly for portrait 9:16 video */}
        <div
          ref={stageRef}
          className="relative flex-1 min-h-[300px] h-[min(70vh,680px)] w-full bg-[#050505] flex items-center justify-center overflow-hidden"
        >
          {/* Ambient blurred backdrop so dark sides feel cohesive */}
          <img
            src={IMAGES.shopfront}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-15 blur-2xl scale-110"
          />

          {!loadError ? (
            <video
              ref={videoRef}
              poster={IMAGES.shopfront}
              playsInline
              preload="auto"
              onClick={togglePlay}
              onLoadStart={() => setLoading(true)}
              onWaiting={() => setLoading(true)}
              onCanPlay={() => setLoading(false)}
              onPlaying={() => {
                setLoading(false);
                setPlaying(true);
                setEnded(false);
              }}
              onPlay={() => {
                setPlaying(true);
                setEnded(false);
              }}
              onPause={() => setPlaying(false)}
              onEnded={() => {
                setPlaying(false);
                setLoading(false);
                setEnded(true);
              }}
              onLoadedMetadata={(e) => {
                setDuration(e.currentTarget.duration || 0);
                setLoading(false);
              }}
              onTimeUpdate={(e) => {
                setCurrentTime(e.currentTarget.currentTime || 0);
              }}
              onVolumeChange={(e) => {
                setMuted(e.currentTarget.muted);
              }}
              onError={() => {
                setLoading(false);
                setLoadError(true);
              }}
              className="relative z-10 h-full w-auto max-w-full object-contain cursor-pointer shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            >
              <source src={MILL_FILM_URL} type="video/mp4" />
            </video>
          ) : (
            <div className="relative z-10 flex flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#D3FF33]">
                Video unavailable
              </p>
              <p className="text-sm text-neutral-400 max-w-sm">
                Could not load the mill film right now. Please try again.
              </p>
              <button
                type="button"
                onClick={() => {
                  setLoadError(false);
                  setLoading(true);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#D3FF33] text-[#0A0A0A] font-mono text-[11px] font-semibold tracking-[0.16em] uppercase px-5 py-2.5 hover:bg-[#e1ff66] transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                RETRY
              </button>
            </div>
          )}

          {/* Buffering spinner */}
          {!loadError && loading && (
            <div
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-black/35"
              aria-live="polite"
            >
              <Loader2 className="w-9 h-9 text-[#D3FF33] animate-spin" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-200">
                LOADING FILM…
              </span>
            </div>
          )}

          {/* Center play / replay overlay when paused and ready */}
          {!loadError && !loading && !playing && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={ended ? 'Replay film' : 'Play film'}
              className="absolute inset-0 m-auto z-20 inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#D3FF33] text-[#0A0A0A] shadow-[0_12px_40px_rgba(211,255,51,0.32)] hover:scale-105 transition-transform cursor-pointer"
            >
              {ended ? (
                <RotateCcw className="w-7 h-7 stroke-[2.2]" aria-hidden="true" />
              ) : (
                <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        {/* Controls bar */}
        <div className="px-5 py-4 bg-[#0D0D0D] border-t border-white/10 space-y-3 shrink-0">
          {/* Interactive timeline scrubber */}
          <div
            className="group relative h-2 w-full bg-white/15 rounded-full overflow-hidden cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              handleSeek((e.clientX - rect.left) / rect.width);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                handleSeek((currentTime + 5) / (duration || 1));
              } else if (e.key === 'ArrowLeft') {
                handleSeek((currentTime - 5) / (duration || 1));
              }
            }}
            role="slider"
            aria-label="Film timeline"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            tabIndex={0}
          >
            <div
              className="h-full bg-[#D3FF33] transition-[width] duration-75 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-2 rounded-full bg-[#D3FF33] text-[#0A0A0A] font-mono text-[11px] font-semibold tracking-[0.16em] uppercase px-4 py-2 hover:bg-[#e1ff66] transition cursor-pointer"
              >
                {ended ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" />
                    REPLAY
                  </>
                ) : playing ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    PAUSE
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    PLAY
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white font-mono text-[11px] tracking-[0.16em] uppercase px-4 py-2 hover:border-white/50 transition cursor-pointer"
              >
                {muted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    MUTED
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    SOUND ON
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.16em] tabular-nums text-neutral-300">
                {formatTime(currentTime)}{' '}
                <span className="text-neutral-600">/</span>{' '}
                {formatTime(duration)}
              </span>

              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Toggle fullscreen"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/20 text-neutral-300 hover:text-white hover:border-white/50 transition cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
