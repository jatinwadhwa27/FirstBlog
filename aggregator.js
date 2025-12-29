
/**
 * NOTE: This script is intended to be run in a CI environment (GitHub Actions)
 * It fetches RSS feeds and generates the feeds.json used by the frontend.
 */
const RSSParser = require('rss-parser');
const fs = require('fs');
const path = require('path');

const parser = new RSSParser();

const FEEDS = [
  { name: 'Krebs on Security', url: 'https://krebsonsecurity.com/feed/' },
  { name: 'The Hacker News', url: 'https://feeds.feedburner.com/TheHackersNews' },
  { name: 'BleepingComputer', url: 'https://www.bleepingcomputer.com/feed/' }
];

async function aggregateFeeds() {
  console.log('Starting RSS Aggregation...');
  let allItems = [];

  for (const feed of FEEDS) {
    try {
      const data = await parser.parseURL(feed.url);
      const items = data.items.map(item => ({
        id: item.guid || item.link,
        title: item.title,
        snippet: item.contentSnippet ? item.contentSnippet.substring(0, 160) + '...' : '',
        source: feed.name,
        url: item.link,
        timestamp: item.isoDate,
        category: determineCategory(item.title + ' ' + (item.contentSnippet || ''))
      }));
      allItems = [...allItems, ...items];
    } catch (err) {
      console.error(`Error fetching ${feed.name}:`, err.message);
    }
  }

  // Sort by date descending
  allItems.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  // Limit to 100 items
  const finalItems = allItems.slice(0, 100);

  const outputPath = path.join(__dirname, 'feeds.json');
  fs.writeFileSync(outputPath, JSON.stringify(finalItems, null, 2));
  console.log(`Success! ${finalItems.length} items aggregated to feeds.json`);
}

function determineCategory(text) {
  const lower = text.toLowerCase();
  if (lower.includes('ransomware') || lower.includes('malware') || lower.includes('trojan')) return 'malware';
  if (lower.includes('vulnerability') || lower.includes('cve-') || lower.includes('zero-day')) return 'vulnerability';
  if (lower.includes('breach') || lower.includes('leak') || lower.includes('exposed')) return 'breach';
  if (lower.includes('alert') || lower.includes('advisory') || lower.includes('patch')) return 'advisory';
  return 'general';
}

// aggregateFeeds(); // Uncomment in CI context
