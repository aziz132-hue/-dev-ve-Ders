/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { GraduationCap, BrainCircuit, FileText, LayoutDashboard, Settings, User, Clock, Star, Trophy } from 'lucide-react';
import { cn } from './lib/utils';
import HomeworkSolver from './components/HomeworkSolver';
import LessonExplainer from './components/LessonExplainer';
import PomodoroTimer from './components/PomodoroTimer';
import { Card } from './components/ui';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'solver' | 'lessons'>('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Panel', icon: LayoutDashboard },
    { id: 'solver', label: 'Ödev Çözücü', icon: FileText },
    { id: 'lessons', label: 'Ders Anlatımı', icon: GraduationCap },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans overflow-x-hidden">
      {/* Header Navigation */}
      <nav className="h-20 bg-white border-b border-slate-200 px-6 md:px-8 flex items-center justify-between shrink-0 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-indigo-100">A</div>
          <span className="text-2xl font-black text-slate-800 tracking-tight hidden sm:block">Aurex</span>
        </div>
        
        <div className="flex items-center gap-2 md:gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-bold transition-all",
                activeTab === item.id 
                  ? "text-indigo-600 bg-indigo-50 md:bg-transparent md:border-b-2 md:border-indigo-600 md:rounded-none md:pb-1" 
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex bg-amber-100 text-amber-700 px-4 py-2 rounded-full font-bold text-sm items-center gap-2">
            <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
            1,250 Puan
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center text-slate-500">
            <User size={20} />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6"
            >
              {/* Left Column: AI Tools */}
              <div className="md:col-span-8 flex flex-col gap-6">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 relative overflow-hidden group">
                  <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:opacity-80 transition-opacity" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-3">
                        <Star size={14} className="fill-indigo-600" />
                        <span>Yeni Özellik</span>
                      </div>
                      <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-4">Akıllı Çalışma Asistanın Aurex</h2>
                      <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                        Ödevlerini yükle, bilmediğin konuları sor ve Pomodoro tekniği ile odaklanarak başarıya ulaş.
                      </p>
                      <div className="flex gap-4">
                        <button 
                          onClick={() => setActiveTab('solver')}
                          className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all hover:-translate-y-1"
                        >
                          Ödev Çöz
                        </button>
                        <button 
                           onClick={() => setActiveTab('lessons')}
                           className="bg-white text-slate-700 border border-slate-200 px-8 py-3 rounded-2xl font-bold hover:bg-slate-50 transition-all"
                        >
                          Konu Anlatımı
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm group hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 shadow-inner">
                        <Trophy size={24} />
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Haftalık Hedef</span>
                    </div>
                    <div className="mb-3 flex justify-between items-end">
                      <div className="flex items-baseline gap-1">
                         <span className="text-4xl font-black text-slate-900">12</span>
                         <span className="text-slate-400 font-bold">/ 15</span>
                      </div>
                      <span className="text-xs font-black text-rose-500 bg-rose-50 px-2 py-1 rounded-lg">80%</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-[2px]">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '80%' }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-rose-400 to-rose-600 rounded-full shadow-[0_0_12px_rgba(244,63,94,0.4)]"
                      />
                    </div>
                    <p className="mt-4 text-xs text-slate-500 font-bold leading-relaxed uppercase tracking-wide">HEDEFİNE SADECE <span className="text-rose-600">3 TEST</span> KALDI!</p>
                  </div>

                  <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow">
                     <div className="flex items-center justify-between mb-2">
                        <div className="flex items-baseline gap-1.5">
                           <span className="text-5xl font-black text-slate-900 tracking-tighter">4.2</span>
                           <div className="flex flex-col">
                              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest leading-none">Saat</span>
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Bugün</span>
                           </div>
                        </div>
                        <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 shadow-sm">
                           <Clock size={20} />
                        </div>
                     </div>
                     <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-6 mt-2">AKTİVİTE TAKİBİ</p>
                     <div className="mt-auto flex gap-1.5 items-end h-20">
                        {[ 
                          { h: 40, d: 'PT' },
                          { h: 70, d: 'SA' },
                          { h: 45, d: 'ÇA' },
                          { h: 90, d: 'PE' },
                          { h: 60, d: 'CU' },
                          { h: 85, d: 'CT' },
                          { h: 70, d: 'PZ' }
                        ].map((day, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-2">
                            <div className="w-full bg-slate-50 rounded-t-xl h-full relative overflow-hidden">
                              <motion.div 
                                initial={{ height: 0 }}
                                animate={{ height: `${day.h}%` }}
                                transition={{ duration: 1.2, delay: i * 0.1, ease: "backOut" }}
                                className={cn(
                                  "absolute bottom-0 w-full rounded-t-xl transition-all",
                                  i === 6 ? "bg-gradient-to-t from-indigo-600 to-indigo-400 shadow-[0_0_12px_rgba(79,70,229,0.3)]" : "bg-indigo-100"
                                )}
                              />
                            </div>
                            <span className={cn(
                              "text-[8px] font-black tracking-tighter",
                              i === 6 ? "text-indigo-600" : "text-slate-400"
                            )}>{day.d}</span>
                          </div>
                        ))}
                     </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                   <h2 className="text-xl font-bold text-slate-800 mb-6">Önerilen Dersler</h2>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="group cursor-pointer">
                        <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-100 mb-3 group-hover:shadow-lg transition-all">
                           <img src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                           <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                           <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-lg px-2 py-1 text-[10px] font-bold text-indigo-600 uppercase">Fizik</div>
                        </div>
                        <h4 className="font-bold text-slate-800">Newton Mekaniğine Giriş</h4>
                        <p className="text-xs text-slate-500 mt-1">15 Dakika • 3 Soru Uygulaması</p>
                      </div>
                      <div className="group cursor-pointer">
                        <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-100 mb-3 group-hover:shadow-lg transition-all">
                           <img src="https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                           <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                           <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-lg px-2 py-1 text-[10px] font-bold text-emerald-600 uppercase">Biyoloji</div>
                        </div>
                        <h4 className="font-bold text-slate-800">Hücre Zarından Geçiş</h4>
                        <p className="text-xs text-slate-500 mt-1">22 Dakika • Konu Özeti</p>
                      </div>
                   </div>
                </div>
              </div>

              {/* Right Column: Interactive Widgets */}
              <div className="md:col-span-4 flex flex-col gap-6">
                <PomodoroTimer />
                
                <Card className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white border-0 shadow-xl overflow-hidden relative group">
                  <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:w-48 transition-all" />
                  <div className="relative z-10">
                    <h3 className="font-bold text-lg mb-2">Premiuma Geç</h3>
                    <p className="text-xs text-indigo-100 opacity-80 mb-6 font-medium">Sınırsız AI kullanımı ve özel içerikler için yükseltme yap.</p>
                    <button className="w-full bg-white text-indigo-700 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-indigo-900/20 hover:shadow-xl transition-all">
                      Detayları Gör
                    </button>
                  </div>
                </Card>

                <Card className="bg-white border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Star size={16} className="text-amber-400 fill-amber-400" />
                    Liderlik Tablosu
                  </h3>
                  <div className="space-y-4">
                    {[
                      { name: 'Arda Yılmaz', score: 2450, rank: 1 },
                      { name: 'Derya G.', score: 2100, rank: 2 },
                      { name: 'Sen', score: 1250, rank: 14, highlight: true },
                      { name: 'Murat K.', score: 1100, rank: 15 }
                    ].map((user, i) => (
                      <div key={i} className={cn(
                        "flex items-center justify-between p-2 rounded-xl transition-colors",
                        user.highlight ? "bg-indigo-50" : "hover:bg-slate-50"
                      )}>
                        <div className="flex items-center gap-3">
                          <span className={cn(
                            "w-6 text-[10px] font-black uppercase tracking-widest flex justify-center items-center h-6 rounded-lg",
                            user.rank === 1 ? "bg-amber-100 text-amber-700" : 
                            user.rank === 2 ? "bg-slate-100 text-slate-600" : "text-slate-400"
                          )}>
                            #{user.rank}
                          </span>
                          <span className={cn("text-sm font-bold", user.highlight ? "text-indigo-700" : "text-slate-700")}>
                            {user.name}
                          </span>
                        </div>
                        <span className="text-xs font-black text-slate-900">{user.score}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </motion.div>
          )}

          {activeTab === 'solver' && (
            <motion.div
              key="solver"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <HomeworkSolver />
            </motion.div>
          )}

          {activeTab === 'lessons' && (
            <motion.div
              key="lessons"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <LessonExplainer />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Status Bar */}
      <footer className="h-12 bg-slate-800 px-6 flex items-center justify-between text-white/50 text-[10px] font-medium uppercase tracking-widest">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span> AI Sunucusu Aktif</span>
          <span className="hidden sm:inline">Son senkronizasyon: 1 dk önce</span>
        </div>
        <div>© 2024 Aurex Eğitim Sistemleri</div>
      </footer>
    </div>
  );
}
