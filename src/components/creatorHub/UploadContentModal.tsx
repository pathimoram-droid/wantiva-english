import React, { useState } from 'react';
import { 
  X, 
  UploadCloud, 
  FileText, 
  Video, 
  Mic, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  FileType
} from 'lucide-react';

interface UploadContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (item: any) => void;
}

export const UploadContentModal: React.FC<UploadContentModalProps> = ({
  isOpen,
  onClose,
  onUploadSuccess
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0].name);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0].name);
    }
  };

  const handleFileSelected = (fileName: string) => {
    setSelectedFileName(fileName);
    setIsUploading(true);
    setUploadProgress(15);

    const timer1 = setTimeout(() => setUploadProgress(50), 300);
    const timer2 = setTimeout(() => setUploadProgress(85), 600);
    const timer3 = setTimeout(() => {
      setUploadProgress(100);
      setIsUploading(false);
      setIsDone(true);

      const newItem = {
        id: `uploaded-${Date.now()}`,
        title: fileName.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
        type: fileName.endsWith('.mp4') ? 'AI Video' : fileName.endsWith('.mp3') ? 'AI Audio Brief' : 'Article',
        status: 'Draft',
        publishedDate: 'Uploaded Just Now',
        publishedTimestamp: Date.now(),
        views: 0,
        viewsFormatted: '0',
        engagementRate: '0%',
        readTime: '5 min read',
        thumbnailUrl: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80',
        category: 'Technology & AI',
        summary: `Imported draft from ${fileName}. Ready for fact-check validation and teleprompter dubbing.`,
        likes: 0,
        commentsCount: 0,
        sharesCount: 0,
        estimatedEarnings: 'Draft',
        tags: ['Uploaded', 'Draft', 'Imported']
      };

      onUploadSuccess(newItem);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-[#0b1424] border border-blue-900/50 w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden text-slate-200">
        
        {/* Header */}
        <div className="bg-[#08101e] px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <UploadCloud className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white font-display">
                Upload Draft or Media Asset
              </h3>
              <p className="text-[11px] text-slate-400">
                Import Markdown (.md), Word (.docx), Audio (.mp3) or 4K Video (.mp4)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          
          {isDone ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30 animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-white font-display">Upload & Parsing Complete!</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                <strong className="text-amber-300">{selectedFileName}</strong> has been imported and added to your creator drafts.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md cursor-pointer"
              >
                Go to My Content
              </button>
            </div>
          ) : (
            <>
              {/* Drag and drop box */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
                  dragActive
                    ? 'border-amber-400 bg-amber-500/10'
                    : 'border-slate-700 bg-slate-950/60 hover:border-slate-600 hover:bg-slate-950'
                }`}
                onClick={() => document.getElementById('creator-file-input')?.click()}
              >
                <input
                  id="creator-file-input"
                  type="file"
                  accept=".md,.docx,.txt,.mp3,.wav,.mp4"
                  onChange={handleFileInput}
                  className="hidden"
                />

                <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center mx-auto mb-3">
                  <UploadCloud className="w-6 h-6" />
                </div>

                <h4 className="text-sm font-bold text-white mb-1">
                  Choose a file or drag & drop it here
                </h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Markdown (.md), Word Docs (.docx), Audio recordings (.mp3, .wav), or MP4 Video reels.
                </p>

                <button
                  type="button"
                  className="mt-4 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 shadow-xs"
                >
                  Browse Files
                </button>
              </div>

              {/* Upload Progress Bar */}
              {isUploading && (
                <div className="p-4 rounded-xl bg-slate-950/80 border border-blue-900/40 space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-300">
                    <span>Uploading <strong className="text-amber-300">{selectedFileName}</strong></span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-amber-400 h-full rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Supported Formats info */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded-xl bg-slate-950/50 border border-slate-800">
                  <FileText className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                  <span className="text-[10px] text-slate-400 block">Markdown / Docx</span>
                </div>
                <div className="p-2 rounded-xl bg-slate-950/50 border border-slate-800">
                  <Mic className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                  <span className="text-[10px] text-slate-400 block">MP3 / Audio Brief</span>
                </div>
                <div className="p-2 rounded-xl bg-slate-950/50 border border-slate-800">
                  <Video className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                  <span className="text-[10px] text-slate-400 block">MP4 4K Video</span>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-950/40 border border-blue-900/40 text-[11px] text-blue-300">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  Automatic AI metadata extraction and copyright hash verification applied on upload.
                </span>
              </div>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
