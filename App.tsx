import React, { useState } from 'react';
import { SubtitleGenerator } from './components/SubtitleGenerator';
import { TextToSpeech } from './components/TextToSpeech';
import { Tabs, Tab } from './components/ui/Tabs';

type ActiveTab = 'subtitles' | 'tts';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('subtitles');

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            AI Subtitle & Voice Studio
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Your all-in-one tool for audio transcription and speech generation.
          </p>
        </header>

        <main className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-indigo-500/10 border border-gray-700">
          <Tabs>
            <Tab
              isActive={activeTab === 'subtitles'}
              onClick={() => setActiveTab('subtitles')}
            >
              Subtitle Generator
            </Tab>
            <Tab
              isActive={activeTab === 'tts'}
              onClick={() => setActiveTab('tts')}
            >
              Text to Speech
            </Tab>
          </Tabs>

          <div className="p-6 sm:p-8">
            {activeTab === 'subtitles' && <SubtitleGenerator />}
            {activeTab === 'tts' && <TextToSpeech />}
          </div>
        </main>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by Google Gemini API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
