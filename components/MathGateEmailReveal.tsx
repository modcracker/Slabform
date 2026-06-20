'use client';

import React, { useState, useEffect } from 'react';
import { Copy, Check, ShieldAlert } from 'lucide-react';

interface MathQuestion {
  question: string;
  answer: number;
}

const QUESTIONS_POOL: MathQuestion[] = [
  { question: "What is 7 + 5?", answer: 12 },
  { question: "What is 9 x 3?", answer: 27 },
  { question: "What is 20 - 6?", answer: 14 },
  { question: "What is 15 + 8?", answer: 23 },
  { question: "What is 6 x 4?", answer: 24 },
  { question: "What is 30 - 11?", answer: 19 },
  { question: "What is 8 + 14?", answer: 22 },
  { question: "What is 7 x 6?", answer: 42 },
  { question: "What is 25 - 9?", answer: 16 }
];

export default function MathGateEmailReveal() {
  const [currentQ, setCurrentQ] = useState<MathQuestion | null>(null);
  const [userInput, setUserInput] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  // Initialize randomly on component mount client-side
  useEffect(() => {
    loadRandomQuestion();
  }, []);

  function loadRandomQuestion() {
    const randomIndex = Math.floor(Math.random() * QUESTIONS_POOL.length);
    setCurrentQ(QUESTIONS_POOL[randomIndex]);
    setUserInput('');
    setErrorMsg('');
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQ) return;

    const parsed = parseInt(userInput.trim(), 10);
    if (parsed === currentQ.answer) {
      setIsVerified(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Not quite. Let’s try another standard arithmetic check.');
      loadRandomQuestion();
    }
  };

  const handleCopy = () => {
    // Obfuscating the email address from simple scraping bots
    const user = ['i', 'n', 'f', 'o'].join('');
    const domain = ['s', 'l', 'a', 'b', 'f', 'o', 'r', 'm'].join('');
    const ext = ['c', 'o', 'm'].join('');
    const fullEmail = `${user}@${domain}.${ext}`;

    navigator.clipboard.writeText(fullEmail).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const getEmailString = () => {
    const user = ['i', 'n', 'f', 'o'].join('');
    const domain = ['s', 'l', 'a', 'b', 'f', 'o', 'r', 'm'].join('');
    const ext = ['c', 'o', 'm'].join('');
    return `${user}@${domain}.${ext}`;
  };

  return (
    <div id="math-gate-container" className="mx-auto max-w-md rounded-sm border border-zinc-200 bg-white p-6 md:p-8 shadow-sm">
      
      <div className="text-center">
        <span className="inline-flex h-2 w-2 rounded-full bg-zinc-950"></span>
        <h3 className="mt-2 font-sans text-base font-bold text-zinc-900">
          {isVerified ? "Direct Procurement Email" : "Quick check before we hand you our email"}
        </h3>
        <p className="mt-1.5 text-xs text-zinc-500">
          {isVerified 
            ? "You successfully solved the safety gate. Copy our direct inbox address below."
            : "We keep our inbox spam-free the old-fashioned way. Solve this basic arithmetic problem to reveal our email."
          }
        </p>
      </div>

      {/* Math gate challenge layout */}
      {!isVerified ? (
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col space-y-4">
          {currentQ && (
            <div className="rounded-sm bg-zinc-50 px-4 py-3 text-center border border-zinc-150">
              <span className="font-mono text-zinc-400 text-[10px] uppercase tracking-wider block mb-1">SPAM VERIFICATION</span>
              <span className="font-mono text-md font-bold text-zinc-800">{currentQ.question}</span>
            </div>
          )}

          <div>
            <label htmlFor="math-answer" className="sr-only">Your Answer</label>
            <input
              id="math-answer"
              type="number"
              required
              placeholder="Enter numerical answer"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="w-full rounded-sm border border-zinc-300 bg-white px-3 py-2 text-center text-sm font-semibold tracking-wider text-zinc-900 focus:border-zinc-900 focus:outline-hidden"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-sm bg-zinc-900 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-500 hover:bg-zinc-800 transition-colors"
          >
            Verify and Reveal Email
          </button>

          {errorMsg && (
            <div className="flex items-center space-x-1.5 justify-center text-zinc-600 text-xs text-center border border-dashed border-red-200 bg-red-50/50 p-2 rounded-sm">
              <ShieldAlert className="h-4 w-4 text-red-500 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </form>
      ) : (
        /* Email Reveal State */
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between rounded-sm border border-zinc-200 bg-zinc-50 px-4 py-3">
            {/* The real email string is never rendered statically in initial build output */}
            <span className="font-mono text-sm font-semibold text-zinc-900 select-all">
              {getEmailString()}
            </span>

            <button
              onClick={handleCopy}
              className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-600 hover:text-zinc-900 transition-colors"
              title="Copy to clipboard"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>

          <button
            onClick={loadRandomQuestion}
            className="w-full text-center font-mono text-[10px] uppercase tracking-wider text-zinc-400 hover:text-zinc-600 transition-colors"
          >
            Reset Verification Gate
          </button>
        </div>
      )}

      <div className="mt-5 text-center">
        <span className="text-[10px] text-zinc-400 font-mono">
          Protected by simple mathematics &bull; No marketing lists stored
        </span>
      </div>
    </div>
  );
}
