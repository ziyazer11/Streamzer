import { useState, useRef, useEffect } from 'react';
import './index.css';

function App() {
  const [isRecording, setIsRecording] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [activeTab, setActiveTab] = useState('AI Studio');
  const [connectedAccounts, setConnectedAccounts] = useState({ twitch: false, youtube: false });
  const [showSettings, setShowSettings] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  // Mock function to start camera preview
  useEffect(() => {
    async function setupCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    }
    setupCamera();
  }, []);

  return (
    <div className="flex h-screen w-full bg-dark-900 text-white font-sans overflow-hidden">
      
      {/* Account Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-dark-800 border border-dark-700 rounded-xl w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">Connect Accounts</h2>
            <p className="text-sm text-gray-400 mb-6">Connect your streaming accounts so the AI can automatically read chat, monitor the LIVE feed, and publish clips.</p>
            
            <div className="space-y-3 mb-6">
              <button 
                onClick={() => setConnectedAccounts({...connectedAccounts, twitch: !connectedAccounts.twitch})}
                className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors ${connectedAccounts.twitch ? 'bg-purple-600/20 text-purple-400 border border-purple-500' : 'bg-purple-600 hover:bg-purple-500 text-white'}`}
              >
                {connectedAccounts.twitch ? 'Twitch Connected ✓' : 'Connect Twitch Account'}
              </button>
              
              <button 
                onClick={() => setConnectedAccounts({...connectedAccounts, youtube: !connectedAccounts.youtube})}
                className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors ${connectedAccounts.youtube ? 'bg-red-600/20 text-red-400 border border-red-500' : 'bg-red-600 hover:bg-red-500 text-white'}`}
              >
                {connectedAccounts.youtube ? 'YouTube Connected ✓' : 'Connect YouTube Account'}
              </button>
            </div>

            <button 
              onClick={() => setShowSettings(false)}
              className="w-full py-2 bg-dark-700 hover:bg-dark-600 rounded-lg text-sm font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Sidebar - Sources & Scenes */}
      <div className="w-64 bg-dark-800 border-r border-dark-700 flex flex-col">
        <div className="p-4 border-b border-dark-700 flex justify-between items-center">
          <span className="font-bold uppercase tracking-wider text-xs text-gray-400">Sources</span>
          <button 
            onClick={() => setShowSettings(true)}
            className="text-xs bg-dark-700 hover:bg-dark-600 px-2 py-1 rounded text-gray-300 transition-colors"
          >
            Accounts
          </button>
        </div>
        <div className="p-4 flex-1 space-y-2">
          <div className="p-3 bg-dark-700 rounded-lg flex items-center justify-between cursor-pointer hover:bg-dark-600 transition-colors">
            <span className="text-sm font-medium">Capture Card (PS5)</span>
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
          </div>
          <div className="p-3 bg-dark-900 border border-dark-700 rounded-lg flex items-center justify-between cursor-pointer hover:bg-dark-700/50 transition-colors">
            <span className="text-sm font-medium">Facecam</span>
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
          </div>
          <div className="p-3 bg-dark-900 border border-dark-700 rounded-lg flex items-center justify-between cursor-pointer hover:bg-dark-700/50 transition-colors">
            <span className="text-sm font-medium">Desktop Display</span>
            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
          </div>
          
          <button 
            onClick={() => alert("Add Source functionality will open the OS screen picker.")}
            className="w-full mt-4 py-2 border border-dashed border-dark-700 rounded-lg text-sm text-gray-400 hover:text-white hover:border-gray-500 hover:bg-dark-700/50 transition-all"
          >
            + Add Source
          </button>
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 flex flex-col bg-dark-900 relative">
        <div className="flex-1 p-6 flex items-center justify-center relative">
          <div className="w-full max-w-5xl aspect-video bg-black rounded-xl shadow-2xl overflow-hidden relative ring-1 ring-white/10 flex items-center justify-center">
            <video 
              ref={videoRef}
              autoPlay 
              playsInline 
              muted 
              className="w-full h-full object-cover opacity-80"
            />
            
            <div className="absolute bottom-6 right-6 w-48 aspect-video bg-dark-800 rounded-lg border-2 border-brand-500 overflow-hidden shadow-[0_0_20px_rgba(99,102,241,0.3)] flex items-center justify-center text-xs text-gray-400">
              Facecam logic goes here
            </div>

            {(isStreaming || isRecording) && (
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-3 py-1.5 rounded-md text-xs font-mono font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_#ef4444]"></span>
                {isStreaming ? 'LIVE' : 'REC'}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div className="h-24 bg-dark-800 border-t border-dark-700 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium">CPU Usage</span>
              <span className="text-sm font-mono">14.2%</span>
            </div>
            <div className="h-8 w-px bg-dark-700"></div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium">FPS</span>
              <span className="text-sm font-mono text-green-400">60</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsRecording(!isRecording)}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                isRecording 
                  ? 'bg-red-500/10 text-red-500 border border-red-500/50 hover:bg-red-500/20' 
                  : 'bg-dark-700 text-white border border-transparent hover:bg-dark-600 hover:border-dark-500'
              }`}
            >
              {isRecording ? '■ Stop Recording' : '● Start Recording'}
            </button>
            <button 
              onClick={() => {
                if (!connectedAccounts.twitch && !connectedAccounts.youtube) {
                  setShowSettings(true);
                } else {
                  setIsStreaming(!isStreaming);
                }
              }}
              className={`px-8 py-2.5 rounded-lg font-medium shadow-lg transition-all ${
                isStreaming 
                  ? 'bg-red-600 hover:bg-red-700 text-white ring-2 ring-red-500/50 ring-offset-2 ring-offset-dark-800' 
                  : 'bg-brand-600 hover:bg-brand-500 text-white'
              }`}
            >
              {isStreaming ? 'End Stream' : 'Go Live (Twitch + YT)'}
            </button>
          </div>
        </div>
      </div>

      {/* Right Sidebar - AI Editor & Multi-tools */}
      <div className="w-80 bg-dark-800 border-l border-dark-700 flex flex-col">
        {/* Header Tabs */}
        <div className="flex border-b border-dark-700">
          {['AI Studio', 'Chat', 'Events'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 text-sm font-medium transition-colors ${activeTab === tab ? 'border-b-2 border-brand-500 text-white bg-dark-700/30' : 'text-gray-500 hover:text-gray-300 hover:bg-dark-700/10'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dynamic Panel Content */}
        <div className="p-5 flex-1 flex flex-col gap-6 overflow-y-auto">
          {activeTab === 'Chat' && (
            <div className="flex-1 flex items-center justify-center text-sm text-gray-500">
              {connectedAccounts.twitch || connectedAccounts.youtube ? 'Chat will stream here securely once live.' : 'Connect an account to view chat.'}
            </div>
          )}

          {activeTab === 'Events' && (
            <div className="flex-1 flex items-center justify-center text-sm text-gray-500">
              No recent stream events.
            </div>
          )}

          {activeTab === 'AI Studio' && (
            <>
              <div className="bg-gradient-to-br from-brand-600/20 to-purple-600/20 p-4 rounded-xl border border-brand-500/30 shadow-[0_0_15px_rgba(99,102,241,0.1)]">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-brand-400 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path></svg>
                    Auto-Clip Engine
                  </h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${isStreaming || isRecording ? 'bg-green-500/20 text-green-400 shadow-[0_0_8px_rgba(34,197,94,0.3)]' : 'bg-gray-500/20 text-gray-400'}`}>
                    {isStreaming || isRecording ? 'Active' : 'Standby'}
                  </span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed mb-4">
                  {isStreaming || isRecording ? 'AI is currently monitoring voice excitement and game events.' : 'Start recording or streaming to activate AI monitoring.'}
                </p>
                <button 
                  onClick={() => alert("Manual Clip triggered! Bookmarking current timestamp...")}
                  className="w-full py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-brand-500/20"
                >
                  Force Clip (Cmd+K)
                </button>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase text-gray-500 mb-3 tracking-wider">Suggested Highlights</h4>
                <div className="space-y-3">
                  <div className="group bg-dark-900 border border-dark-700 p-3 rounded-lg hover:border-brand-500/50 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-medium">Insane Sniper 360</span>
                      <span className="text-xs text-gray-500 font-mono">2m ago</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-brand-400 bg-brand-500/10 px-2 py-1 rounded">16s Short</span>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                        <button className="px-2 py-1 text-xs bg-dark-700 hover:bg-dark-600 rounded text-white transition-colors">Edit</button>
                        <button className="px-2 py-1 text-xs bg-brand-600 hover:bg-brand-500 rounded text-white flex items-center justify-center transition-colors">Post</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-dark-700">
                <button className="w-full py-2 border border-dark-600 hover:bg-dark-700 rounded-lg text-sm text-gray-300 transition-colors">
                  Open YouTube Exporter
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
