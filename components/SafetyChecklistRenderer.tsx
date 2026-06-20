'use client';

import React, { useState } from 'react';
import { Check, Square, CheckSquare, RefreshCw, AlertTriangle } from 'lucide-react';

interface Task {
  id: string;
  category: 'pre-pour' | 'during-pour' | 'stripping';
  text: string;
}

const CHECKLIST_TASKS: Task[] = [
  // Pre-Pour
  { id: '1', category: 'pre-pour', text: 'Inspect shoring props verticality. Maximum allowable deviation is 1.5% of height.' },
  { id: '2', category: 'pre-pour', text: 'Verify mudsills are placed under all props on raw soil. Do not place props directly on earth.' },
  { id: '3', category: 'pre-pour', text: 'Confirm original high-tensile steel pins are loaded in all props. Scraps of rebar are forbidden.' },
  { id: '4', category: 'pre-pour', text: 'Ensure quick-release drophead wedges are locked tightly in position.' },
  { id: '5', category: 'pre-pour', text: 'Secure perimeter guardrail barriers and verify edge clamps are compressed.' },
  { id: '6', category: 'pre-pour', text: 'Check joints between adjacent aluminum panels to minimize concrete slurry leakage.' },
  { id: '7', category: 'pre-pour', text: 'Apply form release agent consistently across forming surfaces.' },
  
  // During Pour
  { id: '8', category: 'during-pour', text: 'Station standby watchmen underneath the deck to monitor shoring prop deflections.' },
  { id: '9', category: 'during-pour', text: 'Coordinate boom pump discharge paths to limit sudden heavy concrete piling.' },
  { id: '10', category: 'during-pour', text: 'Inspect for signs of mudsill settlement or localized support shifting.' },
  { id: '11', category: 'during-pour', text: 'Verify form tie hardware tension during active hydrostatic load climbs.' },

  // Stripping
  { id: '12', category: 'stripping', text: 'Acknowledge concrete cylinder test results or maturity sensor readings exceed 1,500 PSI.' },
  { id: '13', category: 'stripping', text: 'Hammer drophead wedges to drop frame rails by 60mm. Do not release shoring props.' },
  { id: '14', category: 'stripping', text: 'Extract handset aluminum panels from below. Wear safety helmets and protective glasses.' },
  { id: '15', category: 'stripping', text: 'Verify re-shoring patterns remain correctly positioned under stripped concrete slabs.' }
];

export default function SafetyChecklistRenderer() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const handleToggle = (id: string) => {
    if (checkedIds.includes(id)) {
      setCheckedIds(checkedIds.filter((item) => item !== id));
    } else {
      setCheckedIds([...checkedIds, id]);
    }
  };

  const handleReset = () => {
    setCheckedIds([]);
  };

  const completedCount = checkedIds.length;
  const totalCount = CHECKLIST_TASKS.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const getByCategory = (cat: 'pre-pour' | 'during-pour' | 'stripping') => {
    return CHECKLIST_TASKS.filter((t) => t.category === cat);
  };

  return (
    <div id="safety-checklist-app" className="space-y-6">
      
      {/* Progress Bar Header */}
      <div className="rounded-sm border border-zinc-200 bg-zinc-50 p-4 shrink-0 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
            <span className="text-zinc-700">Audit Completion Progress</span>
            <span className="font-mono text-zinc-900">{progressPercent}% ({completedCount}/{totalCount})</span>
          </div>
          <div className="h-2 w-full bg-zinc-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="inline-flex items-center justify-center space-x-1 border border-zinc-200 bg-white rounded-sm px-3 py-1.5 text-xs text-zinc-600 hover:bg-zinc-100 transition-colors"
        >
          <RefreshCw className="h-3 w-3" />
          <span>Reset Form</span>
        </button>
      </div>

      {/* Safety Alert callout */}
      <div className="flex items-start space-x-3 rounded-sm border border-dashed border-zinc-300 bg-amber-50/20 p-4">
        <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs text-zinc-600 leading-relaxed font-semibold">
          <strong>OSHA Compliance Standard 1926.701:</strong> Shoring equipment must be inspected prior to, during,
          and immediately after concrete placement. This checklist is a digital reference tool and does not substitute for
          a licensed Professional Engineer (P.E.) formal layout inspection or standard peer review operations.
        </p>
      </div>

      {/* Categories */}
      <div className="space-y-6">
        
        {/* Pre-Pour Phase */}
        <div className="space-y-3">
          <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-200 pb-1.5">
            01 / Pre-Pour Structural Inspection
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {getByCategory('pre-pour').map((task) => {
              const isChecked = checkedIds.includes(task.id);
              return (
                <div
                  key={task.id}
                  onClick={() => handleToggle(task.id)}
                  className={`flex items-start p-3 rounded-sm border transition-all cursor-pointer text-xs ${
                    isChecked
                      ? 'border-emerald-250 bg-emerald-50/20 text-zinc-700'
                      : 'border-zinc-200 hover:bg-zinc-50/50 text-zinc-600 bg-white'
                  }`}
                >
                  <span className="mr-2.5 mt-0.5 shrink-0 text-zinc-400">
                    {isChecked ? (
                      <CheckSquare className="h-4.5 w-4.5 text-emerald-600" />
                    ) : (
                      <Square className="h-4.5 w-4.5 text-zinc-300" />
                    )}
                  </span>
                  <span>{task.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* During Pour Phase */}
        <div className="space-y-3">
          <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-200 pb-1.5">
            02 / Active Pour Monitoring
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {getByCategory('during-pour').map((task) => {
              const isChecked = checkedIds.includes(task.id);
              return (
                <div
                  key={task.id}
                  onClick={() => handleToggle(task.id)}
                  className={`flex items-start p-3 rounded-sm border transition-all cursor-pointer text-xs ${
                    isChecked
                      ? 'border-emerald-250 bg-emerald-50/20 text-zinc-700'
                      : 'border-zinc-200 hover:bg-zinc-50/50 text-zinc-600 bg-white'
                  }`}
                >
                  <span className="mr-2.5 mt-0.5 shrink-0 text-zinc-400">
                    {isChecked ? (
                      <CheckSquare className="h-4.5 w-4.5 text-emerald-600" />
                    ) : (
                      <Square className="h-4.5 w-4.5 text-zinc-300" />
                    )}
                  </span>
                  <span>{task.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stripping Phase */}
        <div className="space-y-3">
          <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-200 pb-1.5">
            03 / Early Stripping & Reshoring
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {getByCategory('stripping').map((task) => {
              const isChecked = checkedIds.includes(task.id);
              return (
                <div
                  key={task.id}
                  onClick={() => handleToggle(task.id)}
                  className={`flex items-start p-3 rounded-sm border transition-all cursor-pointer text-xs ${
                    isChecked
                      ? 'border-emerald-250 bg-emerald-50/20 text-zinc-700'
                      : 'border-zinc-200 hover:bg-zinc-50/50 text-zinc-600 bg-white'
                  }`}
                >
                  <span className="mr-2.5 mt-0.5 shrink-0 text-zinc-400">
                    {isChecked ? (
                      <CheckSquare className="h-4.5 w-4.5 text-emerald-600" />
                    ) : (
                      <Square className="h-4.5 w-4.5 text-zinc-300" />
                    )}
                  </span>
                  <span>{task.text}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
