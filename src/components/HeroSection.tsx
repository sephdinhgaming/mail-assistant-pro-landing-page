import {ArrowRight, Pause, Play, RotateCcw, Volume2, VolumeX} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';

interface HeroSectionProps {
  onNavigateDownloads: () => void;
}

export function HeroSection({onNavigateDownloads}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play();
    setIsPlaying(true);
  };

  return (
    <section className="pt-10 pb-16 md:pt-14 md:pb-24 border-b border-black/[0.08]">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="flex items-center gap-2.5 text-sm text-[#5C5A55] mb-6">
            <span>Any AI Harness</span>
            <span aria-hidden="true">·</span>
            <span>Any IMAP Mailbox</span>
            <span aria-hidden="true">·</span>
            <span>Local Model Ready</span>
          </div>

          <h1
            className="font-serif font-medium tracking-tight text-[#141413] leading-[1.03] mb-6"
            style={{fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)'}}
          >
            Ask your inbox anything.
          </h1>

          <p className="text-lg md:text-xl text-[#5C5A55] leading-relaxed max-w-[56ch] mb-8">
            Mail Assistant Pro plugs into Claude Work, ChatGPT, Mistral Vibe, or your own local
            model. It reads, parses, filters out junk, and summarizes important IMAP threads so you
            never wade through walls of mail again.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <button
              type="button"
              onClick={onNavigateDownloads}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-base font-medium text-white bg-[#1B5AE8] hover:bg-[#1448C4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5AE8]"
            >
              <span>Try Mail Assistant Pro</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#how-it-works"
              className="inline-flex items-center px-5 py-3 text-base font-medium text-[#141413] bg-[#F1EEE8] hover:bg-[#E7E3DA] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              See how it works
            </a>
          </div>

          <div className="pt-6 border-t border-black/[0.08] w-full max-w-xl grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
            <div>
              <div className="font-medium text-[#141413]">Proactive filtering</div>
              <div className="text-[#5C5A55] mt-0.5">Ads &amp; updates stripped out</div>
            </div>
            <div>
              <div className="font-medium text-[#141413]">Thread memory</div>
              <div className="text-[#5C5A55] mt-0.5">Real messages stay grouped</div>
            </div>
            <div>
              <div className="font-medium text-[#141413]">Zero lock-in</div>
              <div className="text-[#5C5A55] mt-0.5">Lark, GMX, Gmail &amp; IMAP</div>
            </div>
          </div>
        </div>

        {/* Right Launch Video Showcase */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-[330px] bg-[#181A20] rounded-2xl p-3 border border-black/15 shadow-[0_24px_60px_-20px_rgba(20,20,19,0.28)]">
            <div className="flex items-center justify-between px-1.5 pb-2.5 text-xs text-white/75">
              <span className="font-medium text-white">Launch Film</span>
              <span className="text-white/60">Mail Assistant Pro</span>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-[#FAF8F4] aspect-[9/16] max-h-[520px] w-full">
              <video
                ref={videoRef}
                src="/assets/aistudio/MAP_Launch_Video_2026-12-18_00.33_92771eb8.mp4"
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                aria-label="Mail Assistant Pro launch video demonstrating natural language email queries and summaries"
              />

              <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/75 via-black/35 to-transparent flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause launch video' : 'Play launch video'}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-black/55 hover:bg-black/80 text-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Restart launch video"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-black/55 hover:bg-black/80 text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg bg-black/55 hover:bg-black/80 text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Sound on</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
