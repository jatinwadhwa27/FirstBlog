
import React from 'react';
import { motion } from 'framer-motion';
import { ThreatFeedItem, SOURCES } from '../types';
import { ExternalLink, Clock, Shield, AlertTriangle, Database, Info } from 'lucide-react';

interface ThreatCardProps {
  item: ThreatFeedItem;
  index: number;
}

const ThreatCard: React.FC<ThreatCardProps> = ({ item, index }) => {
  const sourceMeta = SOURCES[item.source] || { name: item.source, color: '#666' };
  
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'malware': return <Shield className="w-4 h-4 text-red-500" />;
      case 'vulnerability': return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'breach': return <Database className="w-4 h-4 text-blue-500" />;
      default: return <Info className="w-4 h-4 text-green-500" />;
    }
  };

  const getRelativeTime = (dateStr: string) => {
    const now = new Date();
    const past = new Date(dateStr);
    const diffMs = now.getTime() - past.getTime();
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHrs < 1) return 'Just now';
    if (diffHrs < 24) return `${diffHrs}h ago`;
    return `${Math.floor(diffHrs / 24)}d ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="glass-card p-5 rounded-lg group transition-all duration-300 hover:border-[#00ff41] hover:translate-y-[-2px] overflow-hidden"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <span 
            className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider mono border"
            style={{ borderColor: `${sourceMeta.color}44`, color: sourceMeta.color, backgroundColor: `${sourceMeta.color}11` }}
          >
            {item.source}
          </span>
          <span className="flex items-center gap-1 text-[10px] text-gray-500 mono">
            {getCategoryIcon(item.category)}
            {item.category.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-gray-500 mono">
          <Clock className="w-3 h-3" />
          {getRelativeTime(item.timestamp)}
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-100 mb-2 leading-tight group-hover:text-[#00ff41] transition-colors line-clamp-2">
        {item.title}
      </h3>
      
      <p className="text-sm text-gray-400 mb-4 line-clamp-3 leading-relaxed">
        {item.snippet}
      </p>

      <div className="flex justify-end">
        <a 
          href={item.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#00ff41] hover:brightness-125 transition-all"
        >
          Access Data <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </motion.div>
  );
};

export default ThreatCard;
