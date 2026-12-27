import {ArrowLeft, ArrowRight, Check, Copy, Download, FolderArchive, FolderOpen, Lock, Mail} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  decodeAuthorEmail,
  detectUserPlatform,
  FREE_RELEASE_BUILDS,
  PlatformId,
} from '../config/downloads';

interface DownloadsPageProps {
  onNavigateHome: () => void;
}

const PLATFORMS: {id: PlatformId; label: string}[] = [
  {id: 'macos', label: 'macOS'},
  {id: 'windows', label: 'Windows'},
  {id: 'linux', label: 'Linux'},
];

export function DownloadsPage({onNavigateHome}: DownloadsPageProps) {
  const [detectedPlatform, setDetectedPlatform] = useState<PlatformId>('macos');
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('macos');
  const [revealedEmail, setRevealedEmail] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const detected = detectUserPlatform();
    setDetectedPlatform(detected);
    setSelectedPlatform(detected);
  }, []);

  const activeBuild = FREE_RELEASE_BUILDS[selectedPlatform];

  const handleSelectPlatform = (platform: PlatformId) => {
    setSelectedPlatform(platform);
  };

  const handleRevealEmail = () => {
    setRevealedEmail(decodeAuthorEmail());
  };

  const handleCopyEmail = async () => {
    if (!revealedEmail) return;
    try {
      await navigator.clipboard.writeText(revealedEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="py-12 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5C5A55] hover:text-[#141413] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to overview</span>
        </button>

        {/* Header + OS Detector Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-10 border-b border-black/[0.08]">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-sm text-[#5C5A55] mb-2">
              <span>Releases</span>
              <span aria-hidden="true">·</span>
              <span>Detected for {FREE_RELEASE_BUILDS[detectedPlatform].label}</span>
            </div>
            <h1
              className="font-serif font-medium tracking-tight text-[#141413] leading-tight"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.35rem)'}}
            >
              Download Mail Assistant Pro
            </h1>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2">
            <span className="text-xs font-medium text-[#5C5A55]">
              Select your platform
            </span>
            <div
              role="tablist"
              aria-label="Operating system builds"
              className="inline-flex items-center gap-1 p-1 bg-[#F1EEE8] rounded-lg border border-black/[0.07]"
            >
              {PLATFORMS.map((platform) => {
                const isSelected = selectedPlatform === platform.id;
                return (
                  <button
                    key={platform.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectPlatform(platform.id)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#141413] text-white'
                        : 'text-[#5C5A55] hover:text-[#141413]'
                    }`}
                  >
                    {platform.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Editions Grid: Free vs Paid (Secretive Hook) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Free Edition */}
          <section
            aria-label="Free edition download"
            className="lg:col-span-7 bg-white rounded-2xl p-7 md:p-9 border border-black/[0.09] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-6 mb-6 border-b border-black/[0.08]">
                <div>
                  <div className="text-xs font-medium text-[#1B5AE8] mb-2">
                    Free Edition
                  </div>
                  <h2 className="font-serif text-3xl font-medium text-[#141413]">
                    Mail Assistant Pro for {activeBuild.label}
                  </h2>
                </div>
                <img
                  src="/assets/aistudio/MapAppIcon_1b4bb514.png"
                  alt="Mail Assistant Pro"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-contain shrink-0"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 px-5 bg-[#FAF8F4] rounded-xl border border-black/[0.07] mb-7 text-sm">
                <div>
                  <div className="text-xs text-[#5C5A55]">Architecture</div>
                  <div className="font-medium text-[#141413] mt-0.5">
                    {activeBuild.architecture}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#5C5A55]">Requirement</div>
                  <div className="font-medium text-[#141413] mt-0.5">
                    {activeBuild.minimumOs}
                  </div>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-[#141413] mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#1B5AE8] mt-0.5 shrink-0" />
                  <span>
                    Plugs into Claude Work, ChatGPT, Mistral Vibe, or your own local LLM harness
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#1B5AE8] mt-0.5 shrink-0" />
                  <span>
                    Connects to Lark Mail, GMX.de, Gmail, and any standard IMAP-enabled mailbox
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#1B5AE8] mt-0.5 shrink-0" />
                  <span>
                    Proactively filters junk, ads, and automated updates while threading real mail
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#1B5AE8] mt-0.5 shrink-0" />
                  <span>Free forever for personal desks and individual setups</span>
                </li>
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-4">
                {activeBuild.downloadUrl ? (
                  <a
                    href={activeBuild.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3 text-base font-medium text-white bg-[#1B5AE8] hover:bg-[#1448C4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5AE8]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Free for {activeBuild.label}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex items-center gap-2.5 px-6 py-3 text-base font-medium text-[#5C5A55] bg-[#F1EEE8] border border-black/[0.08] rounded-lg whitespace-nowrap shrink-0 cursor-not-allowed"
                  >
                    <span>Coming Soon</span>
                  </button>
                )}
              </div>

              {/* Mac-style visual installation instruction */}
              <div className="mt-6 rounded-xl bg-[#FAF8F4] border border-black/[0.08] p-5">
                <div className="text-xs font-medium text-[#5C5A55] mb-4">
                  Installation · Extract directly into your Harness App
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4">
                  <div className="flex flex-col items-center text-center p-4 rounded-lg bg-white border border-black/[0.07]">
                    <div className="w-12 h-12 rounded-xl bg-[#F1EEE8] flex items-center justify-center text-[#141413] mb-2.5">
                      <FolderArchive className="w-6 h-6" />
                    </div>
                    <div className="text-sm font-medium text-[#141413]">
                      Downloaded Archive
                    </div>
                    <div className="text-xs text-[#5C5A55] mt-0.5">
                      Unzip the .zip file
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center text-[#1B5AE8]"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#1B5AE8]/10 flex items-center justify-center rotate-90 sm:rotate-0">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="flex flex-col items-center text-center p-4 rounded-lg bg-white border border-black/[0.07]">
                    <div className="w-12 h-12 rounded-xl bg-[#181A20] flex items-center justify-center text-white mb-2.5">
                      <FolderOpen className="w-6 h-6 text-[#8AB4FF]" />
                    </div>
                    <div className="text-sm font-medium text-[#141413]">
                      Harness App Folder
                    </div>
                    <div className="text-xs text-[#5C5A55] mt-0.5">
                      ChatGPT · Claude · Mistral Code
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#5C5A55] leading-relaxed mt-4 text-center sm:text-left">
                  Extract the downloaded archive straight into a folder inside your AI Harness app
                  (ChatGPT, Claude, Mistral Code, or your local model workspace).
                </p>
              </div>
            </div>
          </section>

          {/* Paid Edition — Secretive Hook */}
          <section
            aria-label="Paid edition under seal"
            className="lg:col-span-5 bg-[#181A20] text-[#F5F4F0] rounded-2xl p-7 md:p-9 border border-black/20 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-medium text-[#8AB4FF]">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Paid Edition · Under Seal</span>
                </div>
                <span className="text-xs text-white/55">Coming soon</span>
              </div>

              <div className="mb-6">
                <img
                  src="/assets/aistudio/MapAppIcon_1b4bb514.png"
                  alt="Sealed Mail Assistant Pro edition"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-contain opacity-90 mb-5"
                />
                <h2 className="font-serif text-3xl font-medium text-white leading-snug mb-3">
                  A quieter tier for heavier desks.
                </h2>
                <p className="text-sm text-white/75 leading-relaxed mb-4">
                  Everything in the Free Edition works on your machine today. Above it sits a
                  paid edition whose full details remain under seal for now.
                </p>
                <p className="text-sm text-white/60 leading-relaxed">
                  Built for people and teams who want something deeper than a single mailbox
                  connection, without turning everything into another noisy dashboard.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              <p className="text-xs text-white/75 mb-3">
                Interested in early access or team details?
              </p>
              {!revealedEmail ? (
                <button
                  type="button"
                  onClick={handleRevealEmail}
                  aria-label="Reveal author email address"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#141413] bg-[#FAF8F4] hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Author</span>
                </button>
              ) : (
                <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-2 bg-white/[0.06] border border-white/20 rounded-lg">
                  <a
                    href={`mailto:${revealedEmail}`}
                    className="font-mono text-sm text-[#8AB4FF] hover:underline whitespace-nowrap"
                  >
                    {revealedEmail}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy author email address"
                    className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-[#141413] bg-[#FAF8F4] hover:bg-white rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
