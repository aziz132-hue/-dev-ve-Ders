import { useState, useEffect } from 'react';
import { Timer, Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import { Button, Card } from './ui';

export default function PomodoroTimer() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          setIsActive(false);
          // Auto switch mode
          if (mode === 'work') {
            setMode('break');
            setMinutes(5);
          } else {
            setMode('work');
            setMinutes(25);
          }
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds, minutes, mode]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    if (mode === 'work') {
      setMinutes(25);
    } else {
      setMinutes(5);
    }
    setSeconds(0);
  };

  return (
    <Card className="bg-white border-slate-100 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <Timer size={120} />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-6">
          {mode === 'work' ? (
            <div className="bg-rose-100 text-rose-600 p-2 rounded-xl">
              <Brain size={20} />
            </div>
          ) : (
            <div className="bg-emerald-100 text-emerald-600 p-2 rounded-xl">
              <Coffee size={20} />
            </div>
          )}
          <div>
            <h3 className="font-bold text-slate-800">{mode === 'work' ? 'Odaklanma Vakti' : 'Mola Zamanı'}</h3>
            <p className="text-xs text-slate-500">Pomodoro tekniği ile verimini artır.</p>
          </div>
        </div>

        <div className="text-6xl font-black text-slate-900 tracking-tighter mb-8 tabular-nums">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>

        <div className="flex gap-2">
          <Button 
            variant={mode === 'work' ? 'primary' : 'secondary'}
            onClick={toggleTimer}
            className="flex-1 gap-2 rounded-2xl h-12"
          >
            {isActive ? <Pause size={18} /> : <Play size={18} />}
            {isActive ? 'Durdur' : 'Başlat'}
          </Button>
          <Button 
            variant="outline"
            onClick={resetTimer}
            className="w-12 h-12 p-0 rounded-2xl border-slate-200"
          >
            <RotateCcw size={18} className="text-slate-500" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
