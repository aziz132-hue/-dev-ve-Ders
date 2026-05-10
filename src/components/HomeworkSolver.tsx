import { useState, useRef } from 'react';
import { Camera, Image as ImageIcon, Send, Loader2, Sparkles, FileText as FileIcon, X } from 'lucide-react';
import { Button, Card } from './ui';
import { solveQuestion } from '../lib/gemini';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

export default function HomeworkSolver() {
  const [input, setInput] = useState('');
  const [file, setFile] = useState<{ data: string, type: string, name: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFile({
          data: reader.result as string,
          type: uploadedFile.type,
          name: uploadedFile.name
        });
      };
      reader.readAsDataURL(uploadedFile);
    }
  };

  const handleSolve = async () => {
    if (!input && !file) return;
    setLoading(true);
    setResult(null);
    try {
      const base64Data = file ? file.data.split(',')[1] : undefined;
      const res = await solveQuestion(input || 'Bu dökümandaki/görseldeki soruları çöz ve içeriği anlat.', base64Data, file?.type);
      setResult(res || 'Üzgünüm, bir cevap oluşturulamadı.');
    } catch (error) {
      console.error(error);
      setResult('Bir hata oluştu. Lütfen tekrar dene.');
    } finally {
      setLoading(false);
    }
  };

  const isImage = file?.type.startsWith('image/');

  return (
    <div className="space-y-6">
      <Card className="border-indigo-100 bg-indigo-50/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-100">
            <Camera size={20} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Dosya & Ödev Analizi</h2>
            <p className="text-sm text-slate-500">PDF yükle, fotoğraf çek veya sorunu yaz.</p>
          </div>
        </div>

        <div className="space-y-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Eklemek istediğin notları veya sorunu buraya yazabilirsin..."
            className="w-full min-h-[140px] p-5 rounded-3xl border border-slate-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none text-slate-700 bg-white"
          />

          <div className="flex items-center gap-3">
            <input
              type="file"
              accept="image/*,application/pdf"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileUpload}
            />
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="gap-2 rounded-2xl"
            >
              <ImageIcon size={18} />
              {file ? 'Dosyayı Değiştir' : 'Dosya/Fotoğraf Yükle'}
            </Button>
            
            <Button
              className="ml-auto gap-2 rounded-2xl"
              onClick={handleSolve}
              disabled={loading || (!input && !file)}
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
              Hemen Çöz
            </Button>
          </div>

          {file && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-[200px]"
            >
              <div className="rounded-3xl overflow-hidden border-2 border-indigo-100 shadow-md bg-white p-2">
                {isImage ? (
                  <img src={file.data} alt="Uploaded" className="w-full h-32 object-cover rounded-2xl" />
                ) : (
                  <div className="h-32 flex flex-col items-center justify-center gap-2 bg-slate-50 rounded-2xl">
                    <FileIcon size={32} className="text-indigo-600" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase px-2 text-center truncate w-full">
                      {file.name}
                    </span>
                  </div>
                )}
                <button
                  onClick={() => setFile(null)}
                  className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full p-1.5 shadow-lg hover:bg-rose-600 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </Card>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="prose prose-slate max-w-none border-indigo-50">
              <div className="flex items-center gap-2 mb-6 text-indigo-600 font-bold bg-indigo-50 w-fit px-4 py-1.5 rounded-full text-sm">
                <Sparkles size={16} />
                <span>AI Çözümü ve Açıklama</span>
              </div>
              <div className="markdown-body">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
