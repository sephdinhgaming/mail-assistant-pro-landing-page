import {ArrowLeftRight} from 'lucide-react';
import {useState} from 'react';
import {HARNESS_OPTIONS, MAILBOX_OPTIONS} from '../data/landingContent';

export function CompatibilitySection() {
  const [selectedHarnessId, setSelectedHarnessId] = useState(HARNESS_OPTIONS[0].id);
  const [selectedMailboxId, setSelectedMailboxId] = useState(MAILBOX_OPTIONS[0].id);

  const activeHarness =
    HARNESS_OPTIONS.find((h) => h.id === selectedHarnessId) || HARNESS_OPTIONS[0];
  const activeMailbox =
    MAILBOX_OPTIONS.find((m) => m.id === selectedMailboxId) || MAILBOX_OPTIONS[0];

  return (
    <section id="compatibility" className="py-16 md:py-24 border-b border-black/[0.08]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#1B5AE8] mb-2">
            Universal Compatibility
          </p>
          <h2
            className="font-serif font-medium tracking-tight text-[#141413] leading-tight mb-4"
            style={{fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)'}}
          >
            Any harness. Any mailbox.
          </h2>
          <p className="text-base text-[#5C5A55] leading-relaxed">
            Pair the AI workspace you already live in with every IMAP inbox you rely on. Select any
            combination below to inspect how they connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Selectors */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs font-medium text-[#5C5A55] mb-3">
                1. Choose your AI harness
              </h3>
              <div className="space-y-2.5">
                {HARNESS_OPTIONS.map((harness) => {
                  const selected = harness.id === activeHarness.id;
                  return (
                    <button
                      key={harness.id}
                      type="button"
                      onClick={() => setSelectedHarnessId(harness.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                        selected
                          ? 'bg-[#141413] text-white border-[#141413]'
                          : 'bg-white text-[#141413] border-black/[0.08] hover:bg-[#F1EEE8]'
                      }`}
                    >
                      <div className="font-medium text-sm">{harness.name}</div>
                      <div
                        className={`text-xs mt-0.5 ${
                          selected ? 'text-white/70' : 'text-[#5C5A55]'
                        }`}
                      >
                        {harness.category}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-medium text-[#5C5A55] mb-3">
                2. Choose your IMAP mailbox
              </h3>
              <div className="space-y-2.5">
                {MAILBOX_OPTIONS.map((mailbox) => {
                  const selected = mailbox.id === activeMailbox.id;
                  return (
                    <button
                      key={mailbox.id}
                      type="button"
                      onClick={() => setSelectedMailboxId(mailbox.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                        selected
                          ? 'bg-[#1B5AE8] text-white border-[#1B5AE8]'
                          : 'bg-white text-[#141413] border-black/[0.08] hover:bg-[#F1EEE8]'
                      }`}
                    >
                      <div className="font-medium text-sm">{mailbox.name}</div>
                      <div
                        className={`font-mono text-xs mt-0.5 ${
                          selected ? 'text-white/80' : 'text-[#5C5A55]'
                        }`}
                      >
                        {mailbox.hostPreview}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Pairing Summary Card */}
          <div className="lg:col-span-5 bg-[#181A20] text-[#F5F4F0] rounded-2xl p-6 md:p-8 border border-black/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 pb-5 mb-6 border-b border-white/10">
                <img
                  src="/assets/aistudio/MapAppIcon_1b4bb514.png"
                  alt="Mail Assistant Pro bridge"
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-lg object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white truncate">
                    {activeHarness.name}
                  </div>
                  <div className="text-xs text-white/60 flex items-center gap-1.5">
                    <ArrowLeftRight className="w-3 h-3 shrink-0" />
                    <span className="truncate">{activeMailbox.name}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="text-xs text-[#8AB4FF] mb-1">Harness behavior</div>
                  <p className="text-sm text-white/85 leading-relaxed">
                    {activeHarness.description}
                  </p>
                </div>

                <div>
                  <div className="text-xs text-[#8AB4FF] mb-1">Mailbox bridge</div>
                  <p className="text-sm text-white/85 leading-relaxed">
                    {activeMailbox.description}
                  </p>
                </div>

                <div className="rounded-xl bg-black/35 border border-white/10 p-4 font-mono text-xs text-white/85 space-y-1.5">
                  <div className="text-white/50">Active pairing profile</div>
                  <div>harness: {activeHarness.name}</div>
                  <div>mailbox: {activeMailbox.hostPreview}</div>
                  <div>inference: {activeHarness.modelNote}</div>
                </div>
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-white/10 text-xs text-white/60">
              Connect multiple IMAP accounts simultaneously and query across all of them in one
              sentence.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
