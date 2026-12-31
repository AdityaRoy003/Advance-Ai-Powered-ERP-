import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaMicrophone, FaMicrophoneSlash, FaTimes, FaVolumeUp,
  FaVolumeMute, FaPaperPlane, FaBolt, FaExclamationTriangle,
  FaCheckCircle, FaTerminal
} from 'react-icons/fa';
import { useVoiceAssistant } from '../../context/VoiceAssistantContext';

const QUICK_PROMPTS = [
  { label: 'Attendance', query: "Show today's attendance summary" },
  { label: 'Check Fees', query: 'Check fee status and pending dues' },
  { label: 'Timetable', query: 'Open my weekly timetable schedule' },
  { label: 'Report Issue', query: 'Report an issue or bug' },
  { label: 'Apply Leave', query: 'Apply for semester leave' },
  { label: 'Open LMS', query: 'Open LMS and course video lectures' },
  { label: 'Switch Theme', query: 'Toggle dark mode theme' },
  { label: 'Track Bus', query: 'Track campus transport bus' },
  { label: 'Campus Map', query: 'Navigate to 3D Digital Campus Twin' },
  { label: 'Doc Vault', query: 'Open Blockchain Document Vault' }
];

export default function VoiceERPAssistantModal() {
  const {
    isOpen,
    isListening,
    transcript,
    interimTranscript,
    voiceOutput,
    isProcessing,
    isSpeaking,
    speechSupported,
    statusMessage,
    permissionError,
    closeVoiceAssistant,
    startListening,
    stopListening,
    stopSpeaking,
    speakText,
    executeVoiceCommand
  } = useVoiceAssistant();

  const [inputQuery, setInputQuery] = useState('');
  const inputRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        closeVoiceAssistant();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeVoiceAssistant]);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;
    executeVoiceCommand(inputQuery.trim());
    setInputQuery('');
  };

  const handlePromptClick = (query) => {
    executeVoiceCommand(query);
  };

  const currentDisplaySpeech = transcript || interimTranscript;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeVoiceAssistant();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Voice Assistant"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative w-full sm:max-w-lg max-h-[90dvh] sm:max-h-[calc(100dvh-3rem)] bg-gradient-to-b from-slate-900 via-[#0b1120] to-slate-950 border-t sm:border border-pink-500/30 rounded-t-3xl sm:rounded-3xl shadow-2xl shadow-pink-950/40 text-white flex flex-col overflow-hidden"
          >
            {/* Top ambient glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-pink-500/20 via-purple-500/10 to-transparent blur-3xl pointer-events-none" />

            {/* ─── Mobile Drag Handle ─── */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-0.5 shrink-0 relative z-10">
              <span className="w-10 h-1 rounded-full bg-slate-700" aria-hidden="true" />
            </div>

            {/* ─── PINNED HEADER BAR ─── */}
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-800/80 relative z-10">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative shrink-0">
                  <span className="w-9 h-9 rounded-xl bg-pink-500/20 text-pink-400 border border-pink-500/30 flex items-center justify-center text-sm">
                    <FaMicrophone />
                  </span>
                  {isListening && (
                    <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm sm:text-base font-black tracking-tight text-white truncate">
                      Voice Assistant
                    </h3>
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-pink-500/20 text-pink-300 border border-pink-500/30 shrink-0">
                      Live
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate">
                    Speak or pick a quick command
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeVoiceAssistant}
                aria-label="Close voice assistant"
                title="Close (Esc)"
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition shrink-0"
              >
                <FaTimes size={15} />
              </button>
            </div>

            {/* ─── SCROLLABLE BODY ─── */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 sm:px-6 sm:py-5 flex flex-col gap-4 relative z-10">
              {/* Permission / Compatibility Notice */}
              {permissionError && (
                <div className="p-3 rounded-2xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs flex items-start gap-2.5">
                  <FaExclamationTriangle className="text-amber-400 shrink-0 mt-0.5" />
                  <div className="flex-1 leading-relaxed">
                    <span className="font-bold block">Microphone Access Notice</span>
                    <span className="text-[11px] text-amber-300/90">{permissionError}</span>
                  </div>
                </div>
              )}

              {!speechSupported && !permissionError && (
                <div className="p-3 rounded-2xl bg-slate-800/60 border border-slate-700 text-slate-300 text-[11px] flex items-center gap-2">
                  <FaTerminal className="text-pink-400 shrink-0" />
                  <span>Voice input isn&apos;t supported in this browser. Type a command or tap a shortcut below.</span>
                </div>
              )}

              {/* Central Voice Orb & Sound Wave */}
              <div className="flex flex-col items-center justify-center py-2 sm:py-3">
                <div className="relative flex items-center justify-center">
                  {isListening && (
                    <>
                      <div className="absolute w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-pink-500/20 animate-ping pointer-events-none" />
                      <div className="absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full border border-pink-500/30 animate-pulse pointer-events-none" />
                    </>
                  )}

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={isListening ? stopListening : startListening}
                    aria-label={isListening ? 'Stop listening' : 'Start speaking'}
                    className={`relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center shadow-2xl transition duration-300 border-2 ${
                      isListening
                        ? 'bg-gradient-to-tr from-rose-600 to-pink-600 border-pink-300 shadow-pink-500/40 text-white'
                        : 'bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 border-slate-700 hover:border-pink-500/60 text-slate-200 hover:text-white shadow-indigo-950/60'
                    }`}
                  >
                    {isListening ? (
                      <FaMicrophone className="text-2xl sm:text-3xl" />
                    ) : (
                      <FaMicrophoneSlash className="text-2xl sm:text-3xl text-slate-400" />
                    )}
                    <span className="text-[9px] font-bold tracking-wider uppercase mt-1 leading-none">
                      {isListening ? 'Listening' : 'Speak'}
                    </span>
                  </motion.button>
                </div>

                {/* Audio Wave Visualizer */}
                <div className="flex items-center justify-center gap-1 h-7 mt-4">
                  {[0.4, 0.8, 1, 0.6, 0.9, 0.5, 0.7, 1, 0.4].map((scale, i) => (
                    <span
                      key={i}
                      className={`w-1 rounded-full transition-all duration-200 ${
                        isListening
                          ? 'bg-gradient-to-t from-pink-500 to-rose-300 animate-pulse'
                          : isSpeaking
                          ? 'bg-indigo-400 animate-pulse'
                          : 'bg-slate-700'
                      }`}
                      style={{
                        height: isListening ? `${scale * 24}px` : isSpeaking ? `${scale * 18}px` : '4px',
                        animationDelay: `${i * 110}ms`
                      }}
                    />
                  ))}
                </div>

                <span className="text-xs font-semibold text-slate-300 mt-1.5 text-center">
                  {isProcessing ? 'Processing command…' : statusMessage}
                </span>
              </div>

              {/* Live Transcript Box */}
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${isListening ? 'bg-rose-500 animate-ping' : 'bg-slate-600'}`} />
                  Transcript
                </span>
                <div className="text-xs sm:text-sm font-medium text-white break-words leading-relaxed">
                  {currentDisplaySpeech ? (
                    <span className="text-pink-300 font-semibold">
                      &ldquo;{currentDisplaySpeech}&rdquo;
                    </span>
                  ) : (
                    <span className="text-slate-500 text-xs">
                      Try saying &ldquo;Show attendance&rdquo;, &ldquo;Check fees&rdquo;, or &ldquo;Open timetable&rdquo;
                    </span>
                  )}
                </div>
              </div>

              {/* Action Execution & Response Box */}
              {voiceOutput && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-2xl bg-pink-950/30 border border-pink-500/40 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="p-1.5 rounded-lg bg-pink-500/20 text-pink-400 text-xs shrink-0">
                        <FaBolt />
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-pink-300 font-bold truncate">
                        {voiceOutput.intent}
                      </span>
                    </div>

                    {isSpeaking ? (
                      <button
                        type="button"
                        onClick={stopSpeaking}
                        aria-label="Stop speech"
                        className="text-pink-300 hover:text-pink-200 text-xs flex items-center gap-1 px-2 py-1 rounded-lg bg-pink-500/15 shrink-0"
                      >
                        <FaVolumeMute /> Stop
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => speakText(voiceOutput.spokenResponse)}
                        aria-label="Replay response"
                        className="text-slate-300 hover:text-white text-xs flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800/80 shrink-0"
                      >
                        <FaVolumeUp /> Replay
                      </button>
                    )}
                  </div>

                  <p className="text-xs font-medium text-white leading-relaxed">
                    {voiceOutput.spokenResponse}
                  </p>

                  {voiceOutput.targetRoute && (
                    <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-bold">
                      <FaCheckCircle className="shrink-0" />
                      <span className="truncate">Opening {voiceOutput.targetRoute}</span>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Symmetrical Quick Commands Grid */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                  Quick Commands
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {QUICK_PROMPTS.map((p) => (
                    <button
                      type="button"
                      key={p.label}
                      onClick={() => handlePromptClick(p.query)}
                      className="px-3 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-pink-300 text-xs font-semibold text-center truncate transition border border-slate-800 hover:border-pink-500/40 active:scale-[0.98]"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* ─── PINNED MANUAL INPUT FOOTER ─── */}
            <form
              onSubmit={handleManualSubmit}
              className="shrink-0 flex items-center gap-2 px-4 py-3 sm:px-6 sm:py-4 border-t border-slate-800/80 bg-slate-950/95 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] sm:pb-4 relative z-10"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Type a command…"
                aria-label="Type a voice command"
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 transition"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim() || isProcessing}
                aria-label="Send command"
                className="px-3.5 sm:px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold transition flex items-center justify-center gap-1.5 text-xs disabled:opacity-50 shadow-lg shadow-pink-600/25 shrink-0"
              >
                <FaPaperPlane size={11} />
                <span className="hidden sm:inline">Run</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
