
export interface ThreatFeedItem {
  id: string;
  title: string;
  snippet: string;
  source: string;
  url: string;
  timestamp: string; // ISO string
  category: 'malware' | 'vulnerability' | 'breach' | 'advisory' | 'general';
}

export interface SourceMetadata {
  name: string;
  url: string;
  color: string;
}

export const SOURCES: Record<string, SourceMetadata> = {
  'Krebs on Security': { name: 'Krebs on Security', url: 'https://krebsonsecurity.com', color: '#ff4b2b' },
  'The Hacker News': { name: 'The Hacker News', url: 'https://thehackernews.com', color: '#00d1ff' },
  'BleepingComputer': { name: 'BleepingComputer', url: 'https://bleepingcomputer.com', color: '#00ff41' },
  'Dark Reading': { name: 'Dark Reading', url: 'https://darkreading.com', color: '#f9ca24' }
};
