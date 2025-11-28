import React from 'react';
import { Download, PenTool } from 'lucide-react';
import { NoteState, Topic } from '../types';

interface NoteMatrixProps {
  noteState: NoteState;
  setNoteState: React.Dispatch<React.SetStateAction<NoteState>>;
  topic: Topic;
}

export const NoteMatrix: React.FC<NoteMatrixProps> = ({ noteState, setNoteState, topic }) => {

  const handleChange = (index: number, value: string) => {
    setNoteState(prev => ({ ...prev, [index.toString()]: value }));
  };

  const handleDownloadNotes = () => {
    let content = `Topic: ${topic.title}\n\n`;
    
    topic.vocabMatrix.forEach((row, index) => {
      const note = noteState[index.toString()] || '';
      content += `[${row.focus}] ${row.prompt}\n`;
      content += `Vocabulary Hints: ${row.items.join(', ')}\n`;
      content += `My Notes:\n${note}\n\n-------------------\n\n`;
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Notes_${topic.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
       <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center shrink-0">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <PenTool className="w-5 h-5 text-indigo-600" />
          Vocab & Idea Matrix
        </h3>
        <button
          onClick={handleDownloadNotes}
          className="flex items-center gap-2 text-sm text-indigo-700 bg-indigo-50 hover:bg-indigo-100 font-semibold px-4 py-2 rounded-md transition-colors"
        >
          <Download className="w-4 h-4" />
          Save Notes
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-slate-100/50">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full min-h-0">
          {topic.vocabMatrix.map((row, index) => (
            <div key={index} className="flex flex-col bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow h-full min-h-[220px]">
              {/* Box Header: Prompt & Vocab */}
              <div className="bg-gradient-to-r from-slate-50 to-white p-3 border-b border-slate-100">
                 <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-white bg-indigo-500 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {row.focus}
                    </span>
                 </div>
                 <h4 className="text-sm font-semibold text-slate-800 mb-2 leading-tight">
                   {row.prompt}
                 </h4>
                 {/* Vocab Chips */}
                 <div className="flex flex-wrap gap-1.5">
                   {row.items.map((item, i) => (
                     <span key={i} className="inline-block text-[10px] sm:text-xs text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                       {item}
                     </span>
                   ))}
                 </div>
              </div>

              {/* Text Area */}
              <textarea
                value={noteState[index.toString()] || ''}
                onChange={(e) => handleChange(index, e.target.value)}
                placeholder="Take notes here..."
                className="flex-1 w-full p-4 text-sm text-slate-700 placeholder:text-slate-400 resize-none outline-none focus:bg-slate-50/50"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};