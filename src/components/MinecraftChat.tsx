import React, { useEffect, useRef, useState } from 'react';
import { Send, Terminal, X } from 'lucide-react';
import { useMinecraftGame } from '../context/MinecraftGameContext';
import { BIOMES, PROFILE } from '../data/profile';
import { mcAudio } from '../utils/mcAudio';

interface ChatLine {
  id: number;
  sender?: string;
  text: string;
  color: string;
}

const QUICK_COMMANDS = [
  '/summon fireworks',
  '/weather snow',
  '/time set night',
  '/enchant all',
  '/tp end',
  '/resume',
  '/help',
];

export const MinecraftChat: React.FC = () => {
  const {
    chatOpen,
    setChatOpen,
    jumpToBiome,
    setDayTime,
    setWeather,
    setGameMode,
    setResumeOpen,
    respawnAll,
    triggerEnchantAll,
    launchFireworks,
    unlockAdvancement,
  } = useMinecraftGame();

  const [input, setInput] = useState('');
  const [lines, setLines] = useState<ChatLine[]>([
    {
      id: 1,
      text: 'Welcome to Ashish Rawat’s Minecraft World! Type /help or click a command below.',
      color: '#ffe875',
    },
    {
      id: 2,
      sender: 'Server',
      text: 'Tip: Right-click any 3D block in the background to place new blocks!',
      color: '#7dff6b',
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(3);

  const pushLine = (text: string, color = '#ffffff', sender?: string) => {
    setLines((prev) => [...prev.slice(-28), { id: nextIdRef.current++, sender, text, color }]);
  };

  useEffect(() => {
    if (chatOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [chatOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, chatOpen]);

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    mcAudio.playCommand();
    pushLine(trimmed, '#e5e7eb', 'Player');

    const lower = trimmed.toLowerCase();

    if (lower.startsWith('/')) {
      unlockAdvancement(
        'command-hacker',
        'Command Block Wizard',
        `Executed "${trimmed}" in the Minecraft Chat Console!`,
        '#5efce8'
      );
    }

    if (lower === '/help' || lower === 'help') {
      pushLine('Commands: /tp <spawn|forest|caverns|jungle|nether|end>', '#4aedd9');
      pushLine('/time set <day|sunset|night> · /weather <clear|rain|snow>', '#4aedd9');
      pushLine('/summon fireworks · /enchant all · /resume · /rebuild', '#4aedd9');
      pushLine('/gamemode <survival|creative> · Or ask about skills, email, projects!', '#ffe875');
      return;
    }

    if (lower.startsWith('/tp ')) {
      const target = lower.replace('/tp ', '').trim();
      const found = BIOMES.find(
        (b) => b.id === target || b.name.toLowerCase().includes(target) || b.sectionTitle.toLowerCase().includes(target)
      );
      if (found) {
        jumpToBiome(found.id);
        pushLine(`Teleported Player to ${found.name} (${found.coords.x}, ${found.coords.y}, ${found.coords.z})`, '#7dff6b');
      } else {
        pushLine('Unknown biome. Try: /tp spawn, forest, caverns, jungle, nether, end', '#ff7a7a');
      }
      return;
    }

    if (lower.startsWith('/time set ')) {
      const t = lower.replace('/time set ', '').trim();
      if (t === 'day' || t === 'sunset' || t === 'night') {
        setDayTime(t);
        pushLine(`Set the time to ${t.toUpperCase()}`, '#ffe875');
      } else {
        pushLine('Usage: /time set day | sunset | night', '#ff7a7a');
      }
      return;
    }

    if (lower.startsWith('/weather ')) {
      const w = lower.replace('/weather ', '').trim();
      if (w === 'clear' || w === 'rain' || w === 'snow') {
        setWeather(w);
        pushLine(`Changing weather to ${w.toUpperCase()}`, '#8fd3ff');
      } else {
        pushLine('Usage: /weather clear | rain | snow', '#ff7a7a');
      }
      return;
    }

    if (lower.startsWith('/gamemode ')) {
      const m = lower.replace('/gamemode ', '').trim();
      if (m === 'creative' || m === 'survival') {
        setGameMode(m);
        pushLine(`Your game mode has been updated to ${m.toUpperCase()} Mode`, '#7dff6b');
      } else {
        pushLine('Usage: /gamemode survival | creative', '#ff7a7a');
      }
      return;
    }

    if (lower === '/summon fireworks' || lower === '/fireworks') {
      launchFireworks(7);
      pushLine('Summoned 7 celebratory Minecraft Firework Rockets!', '#ff9f43');
      return;
    }

    if (lower === '/enchant all') {
      triggerEnchantAll();
      pushLine('Enchanted ALL 31 Skills in Biome 04 to Lead Mastery V!', '#d8b4fe');
      return;
    }

    if (lower === '/resume') {
      setResumeOpen(true);
      pushLine('Opened Signed Written Book Resume!', '#ffe875');
      return;
    }

    if (lower === '/rebuild') {
      respawnAll();
      pushLine('Rebuilt all mined blocks and reset world chunks!', '#7dff6b');
      return;
    }

    // Friendly Architect Q&A responses for plain text
    if (lower.includes('email') || lower.includes('contact') || lower.includes('hire')) {
      pushLine(`Email: ${PROFILE.email} · Phone: ${PROFILE.phone} · Faridabad, India`, '#5efce8', 'Ashish_Rawat');
    } else if (lower.includes('skill') || lower.includes('stack')) {
      pushLine('Core stacks: Angular, Node.js, .NET/C#, Ruby on Rails, React/Next.js, Vue/Nuxt 3, React Native/Expo & DevOps.', '#7dff6b', 'Ashish_Rawat');
    } else if (lower.includes('project') || lower.includes('kpifire')) {
      pushLine('6 shipped products including KPIFire Platform & Mobile, Vision Navigation, ActionStrategy, LinkScout, GrowSkills & JustWines.', '#ff9f43', 'Ashish_Rawat');
    } else {
      pushLine('Try /help for commands, /summon fireworks, /weather snow, or /resume!', '#d1d5db', 'Server');
    }
  };

  if (!chatOpen) return null;

  return (
    <div
      data-no-break="true"
      className="fixed bottom-24 left-3 z-[95] w-[calc(100vw-24px)] max-w-md border-2 border-white/20 bg-black/82 shadow-[0_10px_0_rgba(0,0,0,0.75)] backdrop-blur-sm sm:bottom-28 sm:left-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/15 bg-black/60 px-3 py-1.5">
        <div className="flex items-center gap-1.5 font-pixel text-[9px] text-[#7dff6b]">
          <Terminal className="h-3.5 w-3.5" />
          <span>MINECRAFT CHAT &amp; COMMANDS (/)</span>
        </div>
        <button
          type="button"
          onClick={() => setChatOpen(false)}
          className="text-white/60 hover:text-white"
          aria-label="Close Chat"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Chat History */}
      <div ref={scrollRef} className="max-h-44 space-y-1.5 overflow-y-auto px-3 py-2 font-mc text-base">
        {lines.map((line) => (
          <div key={line.id} className="leading-snug" style={{ color: line.color }}>
            {line.sender && <span className="text-white/60">&lt;{line.sender}&gt; </span>}
            <span>{line.text}</span>
          </div>
        ))}
      </div>

      {/* Quick Clickable Slash Command Chips */}
      <div className="flex flex-wrap gap-1 border-t border-white/10 bg-black/40 px-2.5 py-1.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="border border-white/15 bg-white/10 px-1.5 py-0.5 font-mc text-xs text-[#9ef590] transition-colors hover:border-[#7dff6b] hover:bg-[#1e3d1a]"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Input Row */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          executeCommand(input);
          setInput('');
        }}
        className="flex items-center gap-1.5 border-t border-white/20 bg-black/90 p-2"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type /help, /summon fireworks, /weather rain..."
          className="w-full bg-transparent font-mc text-base text-white outline-none placeholder:text-white/40"
        />
        <button
          type="submit"
          className="mc-btn mc-btn-emerald flex shrink-0 items-center justify-center px-2.5 py-1"
          aria-label="Run command"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
};
