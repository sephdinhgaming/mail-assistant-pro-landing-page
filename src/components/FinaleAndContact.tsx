import {ArrowRight, Check, Copy, ExternalLink, Mail} from 'lucide-react';
import {useState} from 'react';
import {decodeAuthorEmail} from '../config/downloads';

interface FinaleAndContactProps {
  onNavigate: (path: string, hash?: string) => void;
  showFinaleBand?: boolean;
}

export function FinaleAndContact({
  onNavigate,
  showFinaleBand = true,
}: FinaleAndContactProps) {
  const [revealedEmail, setRevealedEmail] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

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
    <>
      {showFinaleBand && (
        <section className="bg-[#141413] text-[#FAF8F4] py-20 md:py-28">
          <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-start">
            <img
              src="/assets/aistudio/MapAppIcon_1b4bb514.png"
              alt="Mail Assistant Pro"
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-2xl object-contain mb-8"
            />
            <h2
              className="font-serif font-medium tracking-tight text-white leading-[1.04] mb-5 max-w-2xl"
              style={{fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)'}}
            >
              Your inbox, summarized.
            </h2>
            <p className="text-base md:text-lg text-white/70 max-w-xl mb-8 leading-relaxed">
              Ask in plain language, watch it fetch and filter over IMAP, and get the answer you
              need without opening another noisy mail client.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('/downloads')}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-base font-medium text-white bg-[#1B5AE8] hover:bg-[#1448C4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Get Mail Assistant Pro</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-white/55 tracking-wide">
                Ask · Watch it work · Get the answer
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Contact Author Section */}
      <section
        id="contact-author"
        className="py-14 md:py-16 bg-[#F1EEE8] border-t border-black/[0.08]"
      >
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-lg">
            <p className="text-xs font-medium text-[#5C5A55] mb-1.5">Contact Author</p>
            <h3 className="font-serif text-2xl font-medium text-[#141413] mb-2">
              Questions, harness requests, or build feedback?
            </h3>
            <p className="text-sm text-[#5C5A55] leading-relaxed">
              Mail Assistant Pro is crafted by Khang Dinh.{' '}
              <a
                href="https://github.com/Thesephi/mail-assistant-pro/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1B5AE8] underline underline-offset-4 hover:text-[#1448C4] transition-colors"
              >
                Open an issue on GitHub
              </a>{' '}
              or reveal the direct contact address below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/Thesephi/mail-assistant-pro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#141413] bg-white hover:bg-[#FAF8F4] border border-black/15 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>github.com/Thesephi/mail-assistant-pro</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#5C5A55]" />
            </a>

            {!revealedEmail ? (
              <button
                type="button"
                onClick={handleRevealEmail}
                aria-label="Reveal author email address"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#141413] hover:bg-black/85 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-[#1B5AE8]/35 rounded-lg">
                <a
                  href={`mailto:${revealedEmail}`}
                  className="font-mono text-sm text-[#1B5AE8] hover:underline whitespace-nowrap"
                >
                  {revealedEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy author email address"
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-[#141413] bg-[#F1EEE8] hover:bg-[#E5E1D8] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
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
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#FAF8F4] border-t border-black/[0.08] py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5C5A55]">
          <div className="flex items-center gap-2.5">
            <span className="font-serif text-sm font-semibold text-[#141413]">
              Mail Assistant Pro
            </span>
            <span aria-hidden="true">·</span>
            <span>
              © {new Date().getFullYear()}{' '}
              <a
                href="https://khangdinh.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-inherit underline decoration-dotted underline-offset-4 hover:text-[#141413] transition-colors"
              >
                Khang Dinh
              </a>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-[#141413] transition-colors"
            >
              Overview
            </a>
            <a
              href="/downloads"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/downloads');
              }}
              className="hover:text-[#141413] transition-colors"
            >
              Downloads
            </a>
            <a
              href="https://github.com/Thesephi/mail-assistant-pro"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
