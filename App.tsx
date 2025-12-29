
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NetworkBackground from './components/NetworkBackground';
import ThreatCard from './components/ThreatCard';
import { ThreatFeedItem } from './types';
// Added AlertTriangle to the imports
import { Shield, Radio, Activity, Terminal, Filter, Search, Github, AlertTriangle } from 'lucide-react';

const MOCK_FEEDS: ThreatFeedItem[] = [
  {
    id: '1',
    title: 'New Zero-Day Vulnerability Discovered in Core Web Components',
    snippet: 'Researchers have identified a critical vulnerability that allows remote code execution in high-traffic infrastructure. The exploit leverages a buffer overflow in standard library parsing.',
    source: 'The Hacker News',
    url: '#',
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    category: 'vulnerability'
  },
  {
    id: '2',
    title: 'Massive Data Breach Impacts Major Health Provider',
    snippet: 'Over 5 million patient records were reportedly exposed in a breach targeting legacy SQL servers. Investigation reveals the attacker remained persistent for over 6 months.',
    source: 'BleepingComputer',
    url: '#',
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    category: 'breach'
  },
  {
    id: '3',
    title: 'Ransomware Operations Shift Focus to Industrial IoT',
    snippet: 'Analysis of recent DarkSide variants shows significant optimizations for ARM-based embedded systems used in factory automation and supply chain logistics.',
    source: 'Krebs on Security',
    url: '#',
    timestamp: new Date(Date.now() - 3600000 * 12).toISOString(),
    category: 'malware'
  },
  {
    id: '4',
    title: 'CISA Issues Emergency Directive on Network Appliance Exploit',
    snippet: 'Federal agencies instructed to patch immediately following widespread active exploitation of a flaw in secure gateway appliances.',
    source: 'Dark Reading',
    url: '#',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    category: 'advisory'
  }
];

const App: React.FC = () => {
  const [feeds, setFeeds] = useState<ThreatFeedItem[]>(MOCK_FEEDS);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // In a real build, we'd fetch from feeds.json
  /*
  useEffect(() => {
    fetch('./feeds.json')
      .then(res => res.json())
      .then(data => setFeeds(data))
      .catch(err => console.error("Error loading static feeds:", err));
  }, []);
  */

  const filteredFeeds = useMemo(() => {
    return feeds.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           item.snippet.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [feeds, searchQuery, activeCategory]);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <NetworkBackground />
      
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-[#00ff41]/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#00ff41]/10 rounded border border-[#00ff41]/30">
              <Shield className="w-6 h-6 text-[#00ff41] glow-text" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tighter glow-text uppercase mono leading-none">
                cybersecind <span className="text-gray-500 font-normal">v4.2.0</span>
              </h1>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mono mt-1">
                Zero-Trust Intelligence Aggregator
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="SEARCH INTEL..."
                className="bg-black/50 border border-white/10 rounded px-10 py-2 text-xs mono focus:outline-none focus:border-[#00ff41] transition-all w-full md:w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <a href="https://github.com" target="_blank" className="p-2 hover:bg-white/5 rounded transition-colors">
              <Github className="w-5 h-5 text-gray-400" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero / Stats */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass-card p-6 rounded-lg border-l-4 border-[#00ff41]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-gray-500 mono uppercase tracking-widest">Global Status</span>
              <Activity className="w-4 h-4 text-[#00ff41] animate-pulse" />
            </div>
            <div className="text-2xl font-bold mono">ELEVATED</div>
            <div className="text-[10px] text-gray-500 mt-2 uppercase mono">Threat Level: Orange</div>
          </div>
          <div className="glass-card p-6 rounded-lg border-l-4 border-[#00d1ff]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-gray-500 mono uppercase tracking-widest">Active Feeds</span>
              <Radio className="w-4 h-4 text-[#00d1ff]" />
            </div>
            <div className="text-2xl font-bold mono">42 SOURCES</div>
            <div className="text-[10px] text-gray-500 mt-2 uppercase mono">Synced: 2m ago</div>
          </div>
          <div className="glass-card p-6 rounded-lg border-l-4 border-red-500">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-gray-500 mono uppercase tracking-widest">Critical Vulns</span>
              <AlertTriangle className="w-4 h-4 text-red-500" />
            </div>
            <div className="text-2xl font-bold mono">12 CVEs</div>
            <div className="text-[10px] text-gray-500 mt-2 uppercase mono">Last 24 Hours</div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <Filter className="w-4 h-4 text-gray-500 mr-2" />
          {['all', 'malware', 'vulnerability', 'breach', 'advisory'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded text-[10px] font-bold uppercase mono transition-all ${
                activeCategory === cat 
                ? 'bg-[#00ff41] text-black border-[#00ff41]' 
                : 'bg-white/5 text-gray-400 border border-white/10 hover:border-gray-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Feed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredFeeds.map((item, idx) => (
              <ThreatCard key={item.id} item={item} index={idx} />
            ))}
          </AnimatePresence>
        </div>

        {filteredFeeds.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 opacity-50">
            <Terminal className="w-16 h-16 text-gray-500 mb-4" />
            <p className="mono text-sm uppercase">No intel matches current sequence</p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-lg font-bold mono text-gray-400">CYBERSECIND_SYSTEM_V4</h2>
            <p className="text-xs text-gray-600 mt-1 uppercase mono tracking-widest">Encrypted. Secure. Distributed.</p>
          </div>
          <div className="flex gap-12 text-[10px] mono uppercase text-gray-500 font-bold">
            <div className="flex flex-col gap-2">
              <span className="text-gray-300">Operations</span>
              <a href="#" className="hover:text-[#00ff41]">Dashboard</a>
              <a href="#" className="hover:text-[#00ff41]">API Docs</a>
              <a href="#" className="hover:text-[#00ff41]">Network Log</a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-gray-300">Compliance</span>
              <a href="#" className="hover:text-[#00ff41]">Privacy</a>
              <a href="#" className="hover:text-[#00ff41]">Terms</a>
              <a href="#" className="hover:text-[#00ff41]">Contact</a>
            </div>
          </div>
          <div className="text-right">
             <div className="text-[10px] text-gray-600 mono flex flex-col items-end">
                <span>SYSTEM_UPTIME: 99.998%</span>
                <span>DATA_KEY: 0x88f2...a90e</span>
                <span className="text-[#00ff41]/50 mt-2">© 2024 CYBERSECIND_CORE</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
