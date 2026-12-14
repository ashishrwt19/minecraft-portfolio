import React from 'react';
import { Check, Lock, Trophy, X } from 'lucide-react';
import { ADVANCEMENT_CATALOG, useMinecraftGame } from '../context/MinecraftGameContext';

export const AdvancementsModal: React.FC = () => {
  const { advancementsOpen, setAdvancementsOpen, unlockedAdvancementIds } = useMinecraftGame();
  if (!advancementsOpen) return null;

  const unlockedCount = ADVANCEMENT_CATALOG.filter((a) => unlockedAdvancementIds.has(a.id)).length;
  const pct = Math.round((unlockedCount / ADVANCEMENT_CATALOG.length) * 100);

  return (
    <div
      data-no-break="true"
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={() => setAdvancementsOpen(false)}
    >
      <div
        className="w-full max-w-2xl border-4 border-[#1b1b20] bg-[#c6c6c6] p-4 text-[#262626] shadow-[inset_3px_3px_0_#ffffff,inset_-3px_-3px_0_#555555,0_14px_0_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between border-b-2 border-[#7a7a7a] pb-2">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-[#b5841d]" />
            <h2 className="font-pixel text-[11px] uppercase text-[#212121]">
              World Advancements ({unlockedCount} / {ADVANCEMENT_CATALOG.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setAdvancementsOpen(false)}
            className="flex h-7 w-7 items-center justify-center border-2 border-[#3a3a3a] bg-[#8b8b8b] text-white hover:bg-[#a33d3d]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Completion Progress Bar */}
        <div className="mb-4">
          <div className="h-4 w-full border-2 border-[#3a3a3a] bg-[#2a2a30] p-0.5">
            <div
              className="h-full bg-gradient-to-r from-[#45c924] to-[#7dff4d] transition-all duration-300"
              style={{ width: `${Math.max(4, pct)}%` }}
            />
          </div>
          <div className="mt-1 flex justify-between font-mc text-sm text-[#3a3a3a]">
            <span>Explore biomes, mine blocks, craft, enchant &amp; run /commands to unlock all!</span>
            <strong>{pct}%</strong>
          </div>
        </div>

        <div className="grid max-h-[55vh] gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
          {ADVANCEMENT_CATALOG.map((adv) => {
            const done = unlockedAdvancementIds.has(adv.id);
            return (
              <div
                key={adv.id}
                className={`flex items-start gap-3 border-2 p-3 ${
                  done
                    ? 'border-[#f5d24c] bg-[#1a241c] text-white'
                    : 'border-[#5a5a63] bg-[#36363e] text-white/65'
                }`}
              >
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-black"
                  style={{ backgroundColor: done ? adv.accent : '#222228' }}
                >
                  {done ? (
                    <Check className="h-4 w-4 text-black" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-white/45" />
                  )}
                </div>
                <div className="min-w-0">
                  <div
                    className="font-pixel text-[9px] leading-snug"
                    style={{ color: done ? adv.accent : '#cccccc' }}
                  >
                    {adv.title}
                  </div>
                  <div className="mt-0.5 font-mc text-sm leading-tight text-white/80">
                    {adv.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
