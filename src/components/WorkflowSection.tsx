import {ArrowRight, Check, CornerDownLeft, Terminal} from 'lucide-react';
import {useState} from 'react';
import {WORKFLOW_SAMPLES} from '../data/landingContent';

const STEPS = [
  {
    number: '01',
    title: 'Just ask.',
    subtitle: 'Type it the way you would say it.',
    detail:
      'Use natural language inside Claude Work, ChatGPT, Mistral Vibe, or your local LLM harness—no rigid search operators required.',
  },
  {
    number: '02',
    title: 'It does the legwork.',
    subtitle: 'Checks status, lists the mailbox, fetches new mail.',
    detail:
      'Connects directly over IMAP, skips newsletters and automated blasts, and organizes real replies into clean threads.',
  },
  {
    number: '03',
    title: 'Straight to the point.',
    subtitle: 'A short summary, not a wall of mail.',
    detail:
      'Topic, sender, current status, open questions, and exact next actions delivered in one focused reply.',
  },
] as const;

export function WorkflowSection() {
  const [selectedSampleId, setSelectedSampleId] = useState<string>(WORKFLOW_SAMPLES[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(2);

  const sample =
    WORKFLOW_SAMPLES.find((item) => item.id === selectedSampleId) || WORKFLOW_SAMPLES[0];

  const handleSelectSample = (id: string) => {
    setSelectedSampleId(id);
    setActiveStepIndex(0);
  };

  return (
    <section id="how-it-works" className="py-16 md:py-24 border-b border-black/[0.08]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1B5AE8] mb-2">Three-Step Flow</p>
            <h2
              className="font-serif font-medium tracking-tight text-[#141413] leading-tight"
              style={{fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)'}}
            >
              From raw IMAP mailbox to clear next steps.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Sample mailbox queries"
            className="inline-flex items-center gap-1 p-1 bg-[#F1EEE8] rounded-lg border border-black/[0.07] self-start md:self-auto"
          >
            {WORKFLOW_SAMPLES.map((item) => {
              const isSelected = item.id === sample.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectSample(item.id)}
                  className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#141413] text-white'
                      : 'text-[#5C5A55] hover:text-[#141413]'
                  }`}
                >
                  {item.mailboxLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 3-step editorial selector */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {STEPS.map((step, index) => {
              const isActive = activeStepIndex === index;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIndex(index)}
                  className={`text-left p-5 rounded-xl border transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-white border-[#141413]/25 shadow-sm'
                      : 'bg-[#F1EEE8]/65 border-black/[0.07] hover:bg-[#F1EEE8]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-1.5">
                    <span className="font-serif text-2xl font-medium text-[#141413]">
                      {step.number}. {step.title}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#5C5A55]">
                      {step.number} / 03
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#141413] mb-1">{step.subtitle}</p>
                  <p className="text-sm text-[#5C5A55] leading-relaxed">{step.detail}</p>
                </button>
              );
            })}
          </div>

          {/* Right Dark Harness Preview Card */}
          <div className="lg:col-span-7 bg-[#181A20] text-[#F5F4F0] rounded-2xl p-6 md:p-8 border border-black/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10 text-xs text-white/70">
                <div className="flex items-center gap-2">
                  <img
                    src="/assets/aistudio/MapAppIcon_1b4bb514.png"
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-5 h-5 rounded object-contain"
                  />
                  <span className="font-medium text-white">{sample.harnessLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{sample.mailboxLabel}</span>
                </div>
                <span className="font-mono tabular-nums text-white/60">
                  Step {STEPS[activeStepIndex].number} of 03
                </span>
              </div>

              {/* Step 01: Prompt bubble */}
              <div className="flex justify-end mb-6">
                <div className="bg-[#242730] border border-white/10 rounded-xl px-4 py-3 max-w-md text-sm text-white">
                  “{sample.prompt}”
                </div>
              </div>

              {/* Step 02: Autonomous IMAP command */}
              {activeStepIndex >= 1 && (
                <div className="mb-6 rounded-xl bg-black/35 border border-white/10 p-4 font-mono text-xs space-y-2">
                  <div className="flex items-center gap-2 text-[#8AB4FF]">
                    <Terminal className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{sample.command}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/75">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{sample.fetchLog}</span>
                  </div>
                </div>
              )}

              {/* Step 03: Structured summary */}
              {activeStepIndex === 2 && (
                <div className="space-y-4 text-sm leading-relaxed text-[#E6E4DE]">
                  <p className="text-white font-medium">{sample.summary.intro}</p>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-2.5">
                    <div>
                      <span className="text-white/60">Topic: </span>
                      <span className="text-white font-medium">{sample.summary.topic}</span>
                    </div>
                    <div>
                      <span className="text-white/60">From: </span>
                      <span className="text-white">{sample.summary.from}</span>
                    </div>
                    <div>
                      <span className="text-white/60">Status: </span>
                      <span className="text-white">{sample.summary.status}</span>
                    </div>
                    <div>
                      <span className="text-white/60 block mb-1">Open Questions:</span>
                      <ul className="list-disc pl-5 space-y-1 text-white/90">
                        {sample.summary.openQuestions.map((question) => (
                          <li key={question}>{question}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-1 border-t border-white/10">
                      <span className="text-white/60">Action Item: </span>
                      <span className="text-[#8AB4FF] font-medium">{sample.summary.actionItem}</span>
                    </div>
                  </div>
                  <p className="text-xs text-white/60">{sample.summary.noiseNote}</p>
                </div>
              )}

              {activeStepIndex === 0 && (
                <div className="py-8 text-sm text-white/70 flex items-center gap-2">
                  <CornerDownLeft className="w-4 h-4 text-[#8AB4FF]" />
                  <span>Prompt submitted to {sample.harnessLabel}. Advance to see IMAP fetch &amp; filtering.</span>
                </div>
              )}

              {activeStepIndex === 1 && (
                <div className="py-4 text-sm text-white/70">
                  Noise removed and thread grouped. Advance to inspect the structured summary reply.
                </div>
              )}
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between gap-4">
              <span className="text-xs text-white/60">
                Click any step or switch mailboxes above
              </span>
              <button
                type="button"
                onClick={() => setActiveStepIndex((prev) => (prev + 1) % STEPS.length)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1B5AE8] hover:bg-[#1448C4] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{activeStepIndex < 2 ? 'Next step' : 'Replay steps'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
