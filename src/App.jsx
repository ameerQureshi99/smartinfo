import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, FileText, Video, Presentation, Sheet, ScanLine, Moon, Sun, UserCircle,
  Cpu, ExternalLink, Lightbulb, UploadCloud, Info, CheckCircle, AlertCircle, RefreshCw
} from 'lucide-react';

// === HELPER COMPONENTS ===

const StatusIndicator = () => {
  const statuses = [
    { name: 'Online', color: 'bg-green-500', icon: <CheckCircle className="w-3 h-3" /> },
    { name: 'Processing', color: 'bg-yellow-500', icon: <RefreshCw className="w-3 h-3 animate-spin" /> },
    { name: 'Degraded', color: 'bg-orange-500', icon: <AlertCircle className="w-3 h-3" /> },
    { name: 'Offline', color: 'bg-red-500', icon: <AlertCircle className="w-3 h-3" /> },
  ];
  const [currentStatus, setCurrentStatus] = useState(statuses[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      const isHealthy = Math.random() > 0.1; // 90% chance of being healthy
      if (isHealthy) {
        setCurrentStatus(statuses[Math.floor(Math.random() * 2)]); // Online or Processing
      } else {
        setCurrentStatus(statuses[Math.floor(Math.random() * 2) + 2]); // Degraded or Offline
      }
    }, 5000 + Math.random() * 5000); // Random interval between 5-10s

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-xs">
      <div className={`w-2 h-2 rounded-full ${currentStatus.color}`}></div>
      <span>{currentStatus.name}</span>
    </div>
  );
};

const FileUploader = ({ acceptedFiles }) => {
    const [fileName, setFileName] = useState('');
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFileName(e.target.files[0].name);
        }
    };
    
    const handleClick = () => {
        fileInputRef.current.click();
    }

    return (
        <div className="mt-4">
            <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept={acceptedFiles}
            />
            <button 
                onClick={handleClick}
                className="w-full flex items-center justify-center gap-2 bg-accent/20 text-accent hover:bg-accent/30 dark:bg-accent/30 dark:hover:bg-accent/40 rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200"
            >
                <UploadCloud size={16} />
                <span>{fileName || 'Upload File'}</span>
            </button>
            {fileName && <p className="text-xs text-center mt-2 text-light-text-secondary dark:text-dark-text-secondary truncate">Selected: {fileName}</p>}
        </div>
    );
};


// === LAYOUT COMPONENTS ===

const Sidebar = () => {
  const navItems = [
    { icon: <LayoutDashboard size={24} />, name: 'Dashboard' },
    { icon: <FileText size={24} />, name: 'Documents' },
    { icon: <Video size={24} />, name: 'Videos' },
    { icon: <Presentation size={24} />, name: 'Slides' },
    { icon: <Sheet size={24} />, name: 'Spreadsheets' },
    { icon: <ScanLine size={24} />, name: 'Handwriting' },
  ];
  
  return (
    <aside className="fixed inset-y-0 left-0 z-20 flex-col items-center hidden w-20 border-r bg-light-card/80 dark:bg-dark-card/80 backdrop-blur-xl border-light-border dark:border-dark-border md:flex">
      <div className="flex items-center justify-center w-full h-20 border-b border-light-border dark:border-dark-border">
        <Cpu className="text-accent" size={32} />
      </div>
      <nav className="flex flex-col items-center flex-1 p-4 space-y-6">
        {navItems.map((item, index) => (
          <a key={index} href="#" className="p-2 rounded-lg text-light-text-secondary dark:text-dark-text-secondary hover:bg-accent/20 hover:text-accent dark:hover:bg-accent/30 dark:hover:text-accent transition-colors duration-200 group" title={item.name}>
            {item.icon}
          </a>
        ))}
      </nav>
    </aside>
  );
};

const Header = ({ theme, toggleTheme }) => (
  <header className="sticky top-0 z-10 flex items-center justify-between h-20 px-4 sm:px-8 bg-light-card/80 dark:bg-dark-card/80 backdrop-blur-xl border-b border-light-border dark:border-dark-border">
    <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
      Smart Info
    </h1>
    <div className="flex items-center gap-4">
      <button onClick={toggleTheme} className="p-2 rounded-full text-light-text-secondary dark:text-dark-text-secondary hover:bg-black/10 dark:hover:bg-white/10 transition-colors duration-200">
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>
      <div className="w-px h-6 bg-light-border dark:border-dark-border"></div>
      <button className="flex items-center gap-2 p-2 rounded-full text-light-text-secondary dark:text-dark-text-secondary hover:bg-black/10 dark:hover:bg-white/10 transition-colors duration-200">
        <UserCircle size={24} />
        <span className="hidden text-sm font-medium sm:block">Log In</span>
      </button>
    </div>
  </header>
);

// === CONTENT COMPONENTS ===

const HeroSection = () => (
    <div className="relative w-full overflow-hidden rounded-2xl h-80">
        <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-0 left-0 object-cover w-full h-full"
            poster="https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        >
            <source src="https://videos.pexels.com/video-files/3254012/3254012-hd_1920_1080_25fps.mp4" type="video/mp4" />
            Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-8 text-center text-white">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl font-extrabold md:text-5xl"
            >
                Your AI-Powered Workspace
            </motion.h2>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="max-w-3xl mt-4 text-lg text-slate-200"
            >
                Process documents, videos, slides, spreadsheets, and handwriting with unprecedented speed and intelligence.
            </motion.p>
        </div>
    </div>
);

const ModuleCard = ({ icon, title, description, tip, acceptedFiles }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <motion.div 
      layout
      className="p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border shadow-lg backdrop-blur-xl"
      transition={{ layout: { duration: 0.3, type: "spring" } }}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-lg bg-accent/20 dark:bg-accent/30 text-accent">
            {icon}
          </div>
          <div>
            <motion.h3 layout="position" className="text-lg font-bold">{title}</motion.h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">{description}</p>
          </div>
        </div>
        <button onClick={() => setIsExpanded(!isExpanded)} className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10">
          <Info size={16} className="text-light-text-secondary dark:text-dark-text-secondary" />
        </button>
      </div>

      <div className="flex items-center justify-between mt-4 text-light-text-secondary dark:text-dark-text-secondary">
        <StatusIndicator />
        <a href="#" className="flex items-center gap-1 text-xs hover:text-accent transition-colors">
          Health API <ExternalLink size={12} />
        </a>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="pt-4 mt-4 border-t border-light-border dark:border-dark-border">
                <FileUploader acceptedFiles={acceptedFiles} />
                <div className="flex items-start gap-2 p-3 mt-4 text-xs rounded-lg bg-blue-500/10 text-blue-800 dark:text-blue-300">
                    <Lightbulb size={20} className="flex-shrink-0 mt-0.5" />
                    <p>{tip}</p>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};


// === MAIN APP COMPONENT ===

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const modules = [
    { 
      icon: <FileText size={24} />, 
      title: "Document Processing", 
      description: "Summarize, query, and extract.",
      tip: "Upload PDF, DOCX, or TXT files. Try asking 'What are the key takeaways?' after processing.",
      acceptedFiles: ".pdf,.docx,.txt"
    },
    { 
      icon: <Video size={24} />, 
      title: "Video Processing", 
      description: "Transcribe, summarize, and Q&A.",
      tip: "Paste a YouTube link or upload a video file. Timestamps are generated for key topics.",
      acceptedFiles: "video/*"
    },
    { 
      icon: <Presentation size={24} />, 
      title: "Slide Processing", 
      description: "Analyze decks and find topics.",
      tip: "Works with PPTX and PDF slides. Use topic search to quickly find relevant information.",
      acceptedFiles: ".pptx,.pdf"
    },
    { 
      icon: <Sheet size={24} />, 
      title: "Spreadsheet Analysis", 
      description: "Stats, anomalies, and insights.",
      tip: "Upload CSV or XLSX files. Anomaly detection will highlight unusual data points for you.",
      acceptedFiles: ".csv,.xlsx"
    },
    { 
      icon: <ScanLine size={24} />, 
      title: "Handwriting Retrieval", 
      description: "Search handwritten notes.",
      tip: "Upload scanned PDFs of handwritten notes. The Gemini pipeline enables semantic search.",
      acceptedFiles: ".pdf"
    },
  ];

  return (
    <div className="min-h-screen font-sans">
      <Sidebar />
      <main className="transition-all duration-300 md:pl-20">
        <Header theme={theme} toggleTheme={toggleTheme} />
        <div className="p-4 sm:p-8">
            <HeroSection />
            <div className="grid grid-cols-1 gap-6 mt-8 lg:grid-cols-2 xl:grid-cols-3">
              {modules.map((mod, index) => (
                <ModuleCard key={index} {...mod} />
              ))}
            </div>
        </div>
      </main>
    </div>
  );
}

export default App;
