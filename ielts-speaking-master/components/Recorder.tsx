import React, { useState, useRef } from 'react';
import { Mic, Square, Download, RefreshCw, AlertCircle } from 'lucide-react';
import { PracticeState } from '../types';

interface RecorderProps {
  practiceState: PracticeState;
  onStateChange: (state: PracticeState) => void;
  topicTitle: string;
}

export const Recorder: React.FC<RecorderProps> = ({ practiceState, onStateChange, topicTitle }) => {
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [recordingError, setRecordingError] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const chunksRef = useRef<Blob[]>([]);
  const mimeTypeRef = useRef<string>('');

  // Helper to find a supported MIME type for the browser
  const getSupportedMimeType = () => {
    const types = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/ogg',
      'audio/wav'
    ];
    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        return type;
      }
    }
    return ''; // Fallback
  };

  const startRecording = async () => {
    setRecordingError(null);
    setAudioUrl(null);
    chunksRef.current = []; // Clear previous chunks

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const supportedType = getSupportedMimeType();
      mimeTypeRef.current = supportedType;

      const options = supportedType ? { mimeType: supportedType } : undefined;
      const recorder = new MediaRecorder(stream, options);
      
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const type = mimeTypeRef.current || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type });
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          setAudioUrl(url);
        } else {
          setRecordingError("Recording failed: No audio data captured.");
        }
        
        // Stop all tracks to release microphone
        stream.getTracks().forEach(track => track.stop());
      };

      // Start recording with 1000ms timeslice to ensure dataavailable fires regularly
      recorder.start(1000);
      setMediaRecorder(recorder);
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setRecordingError("Could not access microphone. Please ensure permissions are granted.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
      setIsRecording(false);
      // Note: We do NOT set practiceState to FINISHED here. 
      // The session finishes when the timer runs out.
    }
  };

  const handleDownload = () => {
    if (!audioUrl) return;
    const a = document.createElement('a');
    a.href = audioUrl;
    // Determine extension based on mime type
    const ext = mimeTypeRef.current.includes('mp4') ? 'mp4' : 'webm';
    a.download = `IELTS_Speaking_${topicTitle.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0,10)}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const resetRecording = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl(null);
    chunksRef.current = [];
    setRecordingError(null);
    // Do not change global state, just reset local recorder state
  };

  // Recording is allowed if we are in the RECORDING (Speaking) phase
  const canRecord = practiceState === PracticeState.RECORDING;

  return (
    <div className="w-full bg-white p-4 rounded-lg shadow-sm border border-slate-200 mt-4">
      <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <Mic className="w-5 h-5 text-indigo-600" />
        Recording Studio
      </h3>

      {recordingError && (
        <div className="p-3 bg-red-50 text-red-700 rounded-md flex items-center gap-2 mb-4 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {recordingError}
        </div>
      )}

      <div className="flex flex-col items-center gap-4">
        {isRecording && (
           <div className="flex items-center gap-3 animate-pulse text-red-600 font-medium">
             <div className="w-3 h-3 bg-red-600 rounded-full"></div>
             Recording in progress...
           </div>
        )}

        {audioUrl && !isRecording && (
          <div className="w-full">
            {/* Key attribute forces React to re-mount audio element when URL changes */}
            <audio key={audioUrl} controls src={audioUrl} className="w-full mb-4" />
          </div>
        )}

        <div className="flex gap-3 flex-wrap justify-center">
          {/* Start Button */}
          {!isRecording && !audioUrl && canRecord && (
            <button
              onClick={startRecording}
              className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium"
            >
              <Mic className="w-4 h-4" />
              Start Recording
            </button>
          )}

          {/* Stop Button */}
          {isRecording && (
             <button 
             onClick={stopRecording}
             className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-medium"
           >
             <Square className="w-4 h-4" />
             Stop Recording
           </button>
          )}

          {/* Post-Recording Actions */}
          {audioUrl && (
            <>
              <button 
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
              {canRecord && (
                <button 
                  onClick={resetRecording}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-md hover:bg-slate-200 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </button>
              )}
            </>
          )}
          
          {!isRecording && !audioUrl && !canRecord && practiceState !== PracticeState.FINISHED && (
             <p className="text-slate-500 text-sm">Wait for speaking time to record.</p>
          )}
        </div>
      </div>
    </div>
  );
};