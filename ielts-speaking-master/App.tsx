import React, { useState, useEffect, useCallback } from 'react';
import { BookOpen, RefreshCw, Lightbulb, ExternalLink } from 'lucide-react';
import { topics } from './data';
import { Topic, PracticeState, NoteState } from './types';
import { Timer } from './components/Timer';
import { Recorder } from './components/Recorder';
import { NoteMatrix } from './components/NoteMatrix';

function App() {
  // Initialize with a random topic
  const [selectedTopicId, setSelectedTopicId] = useState<number>(() => {
    return Math.floor(Math.random() * topics.length) + 1;
  });
  
  // Start immediately in PREPARING
  const [practiceState, setPracticeState] = useState<PracticeState>(PracticeState.PREPARING);
  const [noteState, setNoteState] = useState<NoteState>({});
  
  const activeTopic = topics.find(t => t.id === selectedTopicId) || topics[0];

  // Function to pick a new random topic excluding the current one
  const jumpToRandomTopic = useCallback(() => {
    const currentId = selectedTopicId;
    let newId;
    if (topics.length > 1) {
      do {
        newId = Math.floor(Math.random() * topics.length) + 1;
      } while (newId === currentId);
    } else {
      newId = 1;
    }
    
    setSelectedTopicId(newId);
    setNoteState({});
    setPracticeState(PracticeState.PREPARING);
  }, [selectedTopicId]);

  // Effect to handle auto-advance when timer finishes (State becomes FINISHED)
  useEffect(() => {
    if (practiceState === PracticeState.FINISHED) {
      // Small timeout to allow the UI to show "00:00" briefly before switching
      const timeout = setTimeout(() => {
        jumpToRandomTopic();
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [practiceState, jumpToRandomTopic]);

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-slate-100 overflow-hidden font-sans text-slate-900">
      
      {/* LEFT COLUMN: Controls & Information (Scrollable) */}
      <div className="w-full lg:w-1/2 h-full flex flex-col border-r border-slate-200 bg-white">
        <div className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-8 max-w-3xl mx-auto">
            
            {/* Header Area */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                   <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-xs font-bold uppercase tracking-wider">
                     {activeTopic.category}
                   </span>
                   <span className="text-xs font-medium text-slate-400">#{activeTopic.id}</span>
                </div>
                <h1 className="text-2xl font-bold text-slate-900 leading-tight">
                  {activeTopic.title}
                </h1>
              </div>
              <button 
                onClick={() => {
                   if(window.confirm('Skip to next topic?')) jumpToRandomTopic();
                }}
                className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Random Topic
              </button>
            </div>

            {/* Timer Section */}
            <div>
              <Timer 
                practiceState={practiceState} 
                onStateChange={setPracticeState} 
              />
            </div>

            {/* Recorder Section */}
            <div>
               <Recorder 
                  practiceState={practiceState}
                  onStateChange={setPracticeState}
                  topicTitle={activeTopic.title}
                />
            </div>

            {/* Cue Card */}
            <div className="bg-amber-50 rounded-xl p-6 border border-amber-100 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 left-0 w-1 h-full bg-amber-400"></div>
               <h3 className="text-lg font-bold text-amber-900 mb-3 flex items-center gap-2">
                 <BookOpen className="w-5 h-5" />
                 Cue Card
               </h3>
               <p className="text-amber-900/80 text-lg leading-relaxed font-medium">
                 {activeTopic.cueCard}
               </p>
            </div>

             {/* Sample Sentences */}
             <div className="space-y-4">
                <h3 className="text-md font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                   <Lightbulb className="w-4 h-4" />
                   Sample Ideas
                </h3>
                <div className="space-y-3">
                  {activeTopic.samples.map((sample, idx) => (
                    <div key={idx} className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-slate-700 italic">
                       "{sample}"
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Note Taking (Fixed Height) */}
      <div className="w-full lg:w-1/2 h-full bg-slate-100 p-4 lg:p-6 flex flex-col">
        <NoteMatrix 
           noteState={noteState}
           setNoteState={setNoteState}
           topic={activeTopic}
        />
      </div>

    </div>
  );
}

export default App;