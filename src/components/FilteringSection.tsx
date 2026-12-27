import {useState} from 'react';
import {INBOX_FILTER_MESSAGES} from '../data/landingContent';

type FilterMode = 'filtered' | 'raw';

export function FilteringSection() {
  const [mode, setMode] = useState<FilterMode>('filtered');

  const visibleMessages =
    mode === 'filtered'
      ? INBOX_FILTER_MESSAGES.filter((msg) => msg.classification === 'important')
      : INBOX_FILTER_MESSAGES;

  const importantCount = INBOX_FILTER_MESSAGES.filter(
    (msg) => msg.classification === 'important',
  ).length;
  const junkCount = INBOX_FILTER_MESSAGES.filter(
    (msg) => msg.classification === 'junk',
  ).length;

  return (
    <section id="filtering" className="py-16 md:py-24 border-b border-black/[0.08]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#1B5AE8] mb-2">
            Proactive Noise Filtering
          </p>
          <h2
            className="font-serif font-medium tracking-tight text-[#141413] leading-tight mb-4"
            style={{fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)'}}
          >
            Junk stays out. Real conversations stay threaded.
          </h2>
          <p className="text-base text-[#5C5A55] leading-relaxed">
            Promotional blasts, newsletters, and automated alerts are filtered before you ever ask.
            Messages that require a human reply remain grouped in their own clean threads.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Dominant 2-col Interactive Filter Card */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 md:p-8 border border-black/[0.08]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-black/[0.08]">
              <div>
                <h3 className="font-serif text-xl font-medium text-[#141413]">
                  Live Inbox Triage Preview
                </h3>
                <p className="text-xs text-[#5C5A55] mt-1 tabular-nums">
                  {importantCount} active threads · {junkCount} ads &amp; digests filtered
                </p>
              </div>

              <div
                role="group"
                aria-label="Inbox filter view"
                className="inline-flex items-center gap-1 p-1 bg-[#F1EEE8] rounded-lg border border-black/[0.07] self-start sm:self-auto"
              >
                <button
                  type="button"
                  onClick={() => setMode('filtered')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === 'filtered'
                      ? 'bg-[#141413] text-white'
                      : 'text-[#5C5A55] hover:text-[#141413]'
                  }`}
                >
                  Filtered Threads ({importantCount})
                </button>
                <button
                  type="button"
                  onClick={() => setMode('raw')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === 'raw'
                      ? 'bg-[#141413] text-white'
                      : 'text-[#5C5A55] hover:text-[#141413]'
                  }`}
                >
                  Raw Inbox ({INBOX_FILTER_MESSAGES.length})
                </button>
              </div>
            </div>

            <div className="divide-y divide-black/[0.07]">
              {visibleMessages.map((msg) => {
                const isJunk = msg.classification === 'junk';
                return (
                  <div
                    key={msg.id}
                    className={`py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
                      isJunk ? 'opacity-55' : ''
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5C5A55]">
                        <span className="font-medium text-[#141413]">{msg.sender}</span>
                        <span aria-hidden="true">·</span>
                        <span>{msg.mailbox}</span>
                        {msg.threadCount && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{msg.threadCount} messages in thread</span>
                          </>
                        )}
                      </div>
                      <div
                        className={`text-sm font-medium ${
                          isJunk ? 'line-through text-[#5C5A55]' : 'text-[#141413]'
                        }`}
                      >
                        {msg.subject}
                      </div>
                      <p className="text-sm text-[#5C5A55] line-clamp-1">{msg.preview}</p>
                    </div>

                    <div className="flex sm:flex-col sm:items-end justify-between gap-1 shrink-0 text-xs">
                      <span className="font-mono tabular-nums text-[#5C5A55]">{msg.time}</span>
                      <span
                        className={`font-medium ${
                          isJunk ? 'text-[#5C5A55]' : 'text-[#1B5AE8]'
                        }`}
                      >
                        {isJunk ? `Filtered · ${msg.reason}` : msg.reason}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 1-col Stacked Complementary Cards */}
          <div className="flex flex-col gap-6">
            <div className="flex-1 bg-[#181A20] text-[#F5F4F0] rounded-2xl p-6 md:p-7 border border-black/15 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#8AB4FF] mb-3">
                  Your Existing Model
                </p>
                <h3 className="font-serif text-2xl font-medium text-white mb-3 leading-snug">
                  Ask with natural language - cloud or local.
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Mail Assistant Pro does not force a separate subscription model. It uses the LLM
                  already running in your harness, including your own local weights via Ollama or
                  llama.cpp.
                </p>
              </div>
              <div className="pt-5 mt-6 border-t border-white/10 text-xs text-white/65">
                Follow-ups · Cross-mailbox queries · Deadline checks
              </div>
            </div>

            <div className="flex-1 bg-[#F1EEE8] rounded-2xl p-6 md:p-7 border border-black/[0.08] flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#5C5A55] mb-3">
                  Dedicated Thread Structure
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#141413] mb-3 leading-snug">
                  Important replies stay isolated in context.
                </h3>
                <p className="text-sm text-[#5C5A55] leading-relaxed">
                  Every substantive exchange keeps its own conversation thread with sender history,
                  open questions, and pending action items ready for instant retrieval.
                </p>
              </div>
              <div className="pt-5 mt-6 border-t border-black/[0.08] text-xs text-[#5C5A55]">
                Direct IMAP sync · No inbox clutter carried over
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
