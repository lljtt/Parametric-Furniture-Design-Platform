/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Scene } from './components/ThreeViewer/Scene';
import { ParameterSliders } from './components/ControlPanel/ParameterSliders';
import { ChatBot } from './components/ChatBot/ChatBot';
import { CaptureButton } from './components/RenderStudio/CaptureButton';
import { Separator } from './components/ui/separator';
import { Box, Sparkles, Settings2, MessageSquare } from 'lucide-react';

import { useTableStore } from './store/useTableStore';
import { ShowcasePage } from './pages/ShowcasePage';

export default function App() {
  const { viewMode } = useTableStore();

  if (viewMode === 'showcase') {
    return <ShowcasePage />;
  }

  return (
    <div className="h-screen bg-slate-50 flex flex-col font-sans text-slate-900 overflow-hidden">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-50 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
            <Box size={22} />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-900">参数化 AI 设计</h1>
            <p className="text-[9px] text-slate-500 font-medium uppercase tracking-widest leading-none">家具设计工作室</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full border border-slate-200">
            <Sparkles size={11} className="text-indigo-500" />
            <span className="text-[9px] font-bold text-slate-600 uppercase tracking-wider">由 Gemini AI 驱动</span>
          </div>
          <CaptureButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Side: 3D Viewer & AI Chat */}
        <div className="flex-[1.5] p-4 flex flex-col gap-4 overflow-hidden">
          <div className="flex-1 relative min-h-0">
            <Scene />
            {/* Minimal label overlay */}
            <div className="absolute top-4 left-4 pointer-events-none">
              <div className="bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200/50 shadow-sm flex items-center gap-2">
                <Box size={14} className="text-indigo-500" />
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">3D 实时编辑器</span>
              </div>
            </div>
          </div>
          
          {/* AI Designer Chat at bottom left */}
          <div className="h-64 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col shrink-0">
            <div className="px-4 py-2 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2 shrink-0">
              <MessageSquare size={13} className="text-indigo-500" />
              <span className="text-[10px] font-bold text-slate-800 uppercase tracking-widest">AI 设计助手</span>
            </div>
            <div className="flex-1 min-h-0">
              <ChatBot />
            </div>
          </div>
        </div>

        {/* Right Side: Parameter Controls ONLY */}
        <div className="w-80 md:w-96 bg-white border-l border-slate-200 flex flex-col overflow-hidden min-h-0 shrink-0">
          <div className="px-5 pt-5 pb-3 flex items-center gap-2 shrink-0">
            <Settings2 size={15} className="text-indigo-500" />
            <h2 className="text-[11px] font-bold text-slate-800 uppercase tracking-widest">参数精细化控制</h2>
          </div>
          <div className="flex-1 min-h-0 px-4 pb-4 overflow-hidden">
            <ParameterSliders />
          </div>
        </div>
      </main>
    </div>
  );
}

