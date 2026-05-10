import { useState } from 'react';
import { BookOpen, Search, Loader2, PlayCircle, Library, Sparkles, HelpCircle } from 'lucide-react';
import { Button, Card } from './ui';
import { explainLesson, createQuizFromContext } from '../lib/gemini';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

export default function LessonExplainer() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [quiz, setQuiz] = useState<string | null>(null);
  const [quizLoading, setQuizLoading] = useState(false);

  const handleExplain = async () => {
    if (!topic) return;
    setLoading(true);
    setExplanation(null);
    setQuiz(null);
    try {
      const res = await explainLesson(topic);
      setExplanation(res || 'Üzgünüm, bu konuyu açıklayamadım.');
    } catch (error) {
      console.error(error);
      setExplanation('Bir hata oluştu. Lütfen tekrar dene.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQuiz = async () => {
    if (!explanation) return;
    setQuizLoading(true);
    try {
      const res = await createQuizFromContext(explanation);
      setQuiz(res);
    } catch (error) {
      console.error(error);
    } finally {
      setQuizLoading(false);
    }
  };

  const suggestions = [
    'Fotosentez nasıl gerçekleşir?',
    'Mitoz ve Mayoz bölünme farkları',
    'İkinci dereceden denklemler',
    'Osmanlı Devleti Kuruluş Dönemi',
    'Atom modelleri nelerdir?'
  ];

  return (
    <div className="space-y-6">
      <Card className="border-emerald-100 bg-emerald-50/30">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-emerald-600 rounded-2xl text-white shadow-lg shadow-emerald-100">
            <BookOpen size={20} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Ders Anlatımı</h2>
            <p className="text-sm text-slate-500">Merak ettiğin konuyu sor, hemen anlatalım.</p>
          </div>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleExplain()}
              placeholder="Örn: Newtonun Hareket Yasaları"
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-100 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all text-slate-700 bg-white"
            />
          </div>
          <Button
            variant="secondary"
            onClick={handleExplain}
            disabled={loading || !topic}
            className="px-8 rounded-2xl"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : 'Anlat'}
          </Button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setTopic(s)}
              className="text-[11px] font-bold uppercase tracking-wider bg-white border border-emerald-100 text-emerald-700 px-4 py-2 rounded-full hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
            >
              {s}
            </button>
          ))}
        </div>
      </Card>

      <AnimatePresence>
        {explanation && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
          >
            <Card className="border-emerald-50 shadow-lg shadow-emerald-100/20 mb-6">
              <div className="flex items-center gap-2 mb-6 text-emerald-700 font-bold bg-emerald-50 w-fit px-4 py-1.5 rounded-full text-sm">
                <PlayCircle size={16} />
                <span>Konu Özeti ve Detaylı Anlatım</span>
              </div>
              <div className="markdown-body prose prose-emerald max-w-none">
                <ReactMarkdown>{explanation}</ReactMarkdown>
              </div>
              
              <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <div className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center">
                    <Library size={16} className="text-indigo-600" />
                  </div>
                  <span className="font-medium">Kendini test etmek ister misin?</span>
                </div>
                <Button 
                  variant="outline" 
                  onClick={handleGenerateQuiz}
                  disabled={quizLoading}
                  className="text-xs h-10 px-6 rounded-xl border-indigo-100 text-indigo-700 hover:bg-indigo-50 gap-2"
                >
                  {quizLoading ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
                  Bilgini Test Et
                </Button>
              </div>
            </Card>

            {quiz && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="border-indigo-100 bg-indigo-50/20">
                   <div className="flex items-center gap-2 mb-6 text-indigo-700 font-bold bg-white w-fit px-4 py-1.5 rounded-full text-sm border border-indigo-100">
                    <HelpCircle size={16} />
                    <span>Öğrenme Testi</span>
                  </div>
                  <div className="markdown-body prose prose-indigo max-w-none">
                    <ReactMarkdown>{quiz}</ReactMarkdown>
                  </div>
                </Card>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
