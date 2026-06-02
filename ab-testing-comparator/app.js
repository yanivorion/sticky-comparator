const MANIFEST = {
  "type": "Tools.ABTestingComparator",
  "description": "Professional A/B testing comparison tool for reviewing Designer vs Algorithm website changes",
  "editorElement": {
    "selector": ".ab-testing-comparator",
    "displayName": "A/B Testing Comparator",
    "archetype": "container",
    "data": {
      "leftLabel": { "dataType": "text", "displayName": "Left Panel Label", "defaultValue": "Desktop", "group": "Content" },
      "rightLabel": { "dataType": "text", "displayName": "Right Panel Label", "defaultValue": "Mobile", "group": "Content" },
      "minWidth": { "dataType": "number", "displayName": "Min Width (px)", "defaultValue": 320, "group": "Layout" },
      "maxWidth": { "dataType": "number", "displayName": "Max Width (px)", "defaultValue": 1920, "group": "Layout" },
      "backgroundColor": { "dataType": "color", "displayName": "Background", "defaultValue": "#F4F4F5", "group": "Colors" },
      "panelBackgroundColor": { "dataType": "color", "displayName": "Panel Background", "defaultValue": "#FFFFFF", "group": "Colors" },
      "primaryTextColor": { "dataType": "color", "displayName": "Primary Text", "defaultValue": "#18181B", "group": "Colors" },
      "secondaryTextColor": { "dataType": "color", "displayName": "Secondary Text", "defaultValue": "#71717A", "group": "Colors" },
      "accentColor": { "dataType": "color", "displayName": "Accent", "defaultValue": "#18181B", "group": "Colors" },
      "borderColor": { "dataType": "color", "displayName": "Border", "defaultValue": "#E4E4E7", "group": "Colors" },
      "commentPinColor": { "dataType": "color", "displayName": "Comment Pin", "defaultValue": "#FBBF24", "group": "Colors" },
      "designerAccentColor": { "dataType": "color", "displayName": "Designer Accent", "defaultValue": "#6366F1", "group": "Colors" },
      "algorithmAccentColor": { "dataType": "color", "displayName": "Algorithm Accent", "defaultValue": "#EC4899", "group": "Colors" },
      "fontSize": { "dataType": "number", "displayName": "Font Size (px)", "defaultValue": 13, "group": "Typography" }
    },
    "layout": { "resizeDirection": "horizontalAndVertical", "contentResizeDirection": "vertical" }
  }
};

const Icons = {
  Smartphone: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/></svg>),
  Tablet: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg>),
  Monitor: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>),
  Link: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>),
  Unlink: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"/><path d="m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"/><line x1="8" x2="8" y1="2" y2="5"/><line x1="2" x2="5" y1="8" y2="8"/><line x1="16" x2="16" y1="19" y2="22"/><line x1="19" x2="22" y1="16" y2="16"/></svg>),
  MessageSquare: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>),
  Save: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>),
  Download: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>),
  Upload: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>),
  FileText: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>),
  Tag: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" x2="7.01" y1="7" y2="7"/></svg>),
  X: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>),
  Check: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>),
  Trash2: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>),
  FolderOpen: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>),
  Palette: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"/></svg>),
  Cpu: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>),
  Plus: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>),
  Globe: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>),
  MapPin: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>),
  Clock: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>),
  Minimize2: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" x2="21" y1="10" y2="3"/><line x1="3" x2="10" y1="21" y2="14"/></svg>),
  Layers: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.5-8.97 4.08a2 2 0 0 1-1.66 0L2 17.5"/><path d="m22 12.5-8.97 4.08a2 2 0 0 1-1.66 0L2 12.5"/></svg>),
  Move: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/></svg>),
  GitBranch: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>),
  Edit2: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>),
  Settings: ({ size = 20, sw = 1.5 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>)
};

const LABEL_OPTIONS = [
  { id: 'heuristics', label: 'Can be fixed by heuristics', color: '#10B981' },
  { id: 'poor-construction', label: 'Poor website construction', color: '#EF4444' },
  { id: 'legit-construction', label: 'Legit construction, cannot solve by heuristics', color: '#F59E0B' }
];

// Wix CMS Configuration
// To enable Wix CMS integration:
// 1. Create two CMS collections: "TestWebsitesDesigner" and "TestWebsitesAlgorithm"
// 2. Add fields: name (Text), url (URL), order (Number)
// 3. Set collection permissions to allow public read
// 4. Uncomment and configure the settings below:

// const WIX_CMS_ENABLED = true;
// const WIX_SITE_URL = 'https://your-site.wixsite.com/your-site';  // Your Wix site URL
// const WIX_API_KEY = '';  // Optional: For external API access

// Wix CMS API Helper Functions
const WixCMS = {
  enabled: typeof window !== 'undefined' && window.WIX_CMS_ENABLED === true,
  
  async fetchWebsites(collectionName) {
    if (!this.enabled) return null;
    
    try {
      // Try to use wix-data if available (when hosted on Wix)
      if (typeof window.wixData !== 'undefined') {
        const results = await window.wixData.query(collectionName)
          .ascending('order')
          .find();
        return results.items.map(item => ({
          id: item._id,
          name: item.name,
          url: item.url,
          order: item.order || 0
        }));
      }
      
      // Fallback: Use fetch API for external hosting
      const response = await fetch(`${window.WIX_SITE_URL}/_functions/getWebsites?collection=${collectionName}`);
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Error loading ${collectionName}:`, error);
      return null;
    }
  },
  
  async updateWebsite(collectionName, websiteId, updates) {
    if (!this.enabled) return false;
    
    try {
      if (typeof window.wixData !== 'undefined') {
        await window.wixData.update(collectionName, {
          _id: websiteId,
          ...updates
        });
        return true;
      }
      
      const response = await fetch(`${window.WIX_SITE_URL}/_functions/updateWebsite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collection: collectionName, id: websiteId, updates })
      });
      return response.ok;
    } catch (error) {
      console.error('Error updating website:', error);
      return false;
    }
  },
  
  async addWebsite(collectionName, website) {
    if (!this.enabled) return null;
    
    try {
      if (typeof window.wixData !== 'undefined') {
        const result = await window.wixData.insert(collectionName, website);
        return { id: result._id, ...website };
      }
      
      const response = await fetch(`${window.WIX_SITE_URL}/_functions/addWebsite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collection: collectionName, website })
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error adding website:', error);
      return null;
    }
  },
  
  async deleteWebsite(collectionName, websiteId) {
    if (!this.enabled) return false;
    
    try {
      if (typeof window.wixData !== 'undefined') {
        await window.wixData.remove(collectionName, websiteId);
        return true;
      }
      
      const response = await fetch(`${window.WIX_SITE_URL}/_functions/deleteWebsite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collection: collectionName, id: websiteId })
      });
      return response.ok;
    } catch (error) {
      console.error('Error deleting website:', error);
      return false;
    }
  }
};

// Wix website templates - shared list used for both desktop and mobile previews
const WIX_TEMPLATES = [
  { id: "3217", name: "Template 3217", url: "https://www.wix.com/website-template/view/html/3217" },
  { id: "3708", name: "Template 3708", url: "https://www.wix.com/website-template/view/html/3708" },
  { id: "3609", name: "Template 3609", url: "https://www.wix.com/website-template/view/html/3609" },
  { id: "3718", name: "Template 3718", url: "https://www.wix.com/website-template/view/html/3718" },
  { id: "3739", name: "Template 3739", url: "https://www.wix.com/website-template/view/html/3739" },
  { id: "3301", name: "Template 3301", url: "https://www.wix.com/website-template/view/html/3301" },
  { id: "3286", name: "Template 3286", url: "https://www.wix.com/website-template/view/html/3286" },
  { id: "3651", name: "Template 3651", url: "https://www.wix.com/website-template/view/html/3651" },
  { id: "3463", name: "Template 3463", url: "https://www.wix.com/website-template/view/html/3463" },
  { id: "3703", name: "Template 3703", url: "https://www.wix.com/website-template/view/html/3703" },
  { id: "3556", name: "Template 3556", url: "https://www.wix.com/website-template/view/html/3556" },
  { id: "3279", name: "Template 3279", url: "https://www.wix.com/website-template/view/html/3279" },
  { id: "3614", name: "Template 3614", url: "https://www.wix.com/website-template/view/html/3614" },
  { id: "3280", name: "Template 3280", url: "https://www.wix.com/website-template/view/html/3280" },
  { id: "3625", name: "Template 3625", url: "https://www.wix.com/website-template/view/html/3625" },
  { id: "3291", name: "Template 3291", url: "https://www.wix.com/website-template/view/html/3291" },
  { id: "3299", name: "Template 3299", url: "https://www.wix.com/website-template/view/html/3299" },
  { id: "3638", name: "Template 3638", url: "https://www.wix.com/website-template/view/html/3638" },
  { id: "3748", name: "Template 3748", url: "https://www.wix.com/website-template/view/html/3748" },
  { id: "3288", name: "Template 3288", url: "https://www.wix.com/website-template/view/html/3288" },
  { id: "3759", name: "Template 3759", url: "https://www.wix.com/website-template/view/html/3759" },
  { id: "3744", name: "Template 3744", url: "https://www.wix.com/website-template/view/html/3744" },
  { id: "3791", name: "Template 3791", url: "https://www.wix.com/website-template/view/html/3791" },
  { id: "3761", name: "Template 3761", url: "https://www.wix.com/website-template/view/html/3761" },
  { id: "3534", name: "Template 3534", url: "https://www.wix.com/website-template/view/html/3534" },
  { id: "3537", name: "Template 3537", url: "https://www.wix.com/website-template/view/html/3537" },
  { id: "3536", name: "Template 3536", url: "https://www.wix.com/website-template/view/html/3536" },
  { id: "3533", name: "Template 3533", url: "https://www.wix.com/website-template/view/html/3533" },
  { id: "3535", name: "Template 3535", url: "https://www.wix.com/website-template/view/html/3535" },
  { id: "3538", name: "Template 3538", url: "https://www.wix.com/website-template/view/html/3538" },
  { id: "3475", name: "Template 3475", url: "https://www.wix.com/website-template/view/html/3475" },
  { id: "3522", name: "Template 3522", url: "https://www.wix.com/website-template/view/html/3522" },
  { id: "3506", name: "Template 3506", url: "https://www.wix.com/website-template/view/html/3506" },
  { id: "3340", name: "Template 3340", url: "https://www.wix.com/website-template/view/html/3340" },
  { id: "3562", name: "Template 3562", url: "https://www.wix.com/website-template/view/html/3562" },
  { id: "3285", name: "Template 3285", url: "https://www.wix.com/website-template/view/html/3285" },
  { id: "3419", name: "Template 3419", url: "https://www.wix.com/website-template/view/html/3419" },
  { id: "3778", name: "Template 3778", url: "https://www.wix.com/website-template/view/html/3778" },
  { id: "3554", name: "Template 3554", url: "https://www.wix.com/website-template/view/html/3554" },
  { id: "3661", name: "Template 3661", url: "https://www.wix.com/website-template/view/html/3661" },
  { id: "3677", name: "Template 3677", url: "https://www.wix.com/website-template/view/html/3677" },
  { id: "3581", name: "Template 3581", url: "https://www.wix.com/website-template/view/html/3581" },
  { id: "3451", name: "Template 3451", url: "https://www.wix.com/website-template/view/html/3451" },
  { id: "3348", name: "Template 3348", url: "https://www.wix.com/website-template/view/html/3348" },
  { id: "3517", name: "Template 3517", url: "https://www.wix.com/website-template/view/html/3517" },
  { id: "3465", name: "Template 3465", url: "https://www.wix.com/website-template/view/html/3465" },
  { id: "3596", name: "Template 3596", url: "https://www.wix.com/website-template/view/html/3596" },
  { id: "3666", name: "Template 3666", url: "https://www.wix.com/website-template/view/html/3666" },
  { id: "3697", name: "Template 3697", url: "https://www.wix.com/website-template/view/html/3697" },
  { id: "3511", name: "Template 3511", url: "https://www.wix.com/website-template/view/html/3511" },
  { id: "3540", name: "Template 3540", url: "https://www.wix.com/website-template/view/html/3540" },
  { id: "3485", name: "Template 3485", url: "https://www.wix.com/website-template/view/html/3485" },
  { id: "3524", name: "Template 3524", url: "https://www.wix.com/website-template/view/html/3524" },
  { id: "3405", name: "Template 3405", url: "https://www.wix.com/website-template/view/html/3405" },
  { id: "3296", name: "Template 3296", url: "https://www.wix.com/website-template/view/html/3296" },
  { id: "3330", name: "Template 3330", url: "https://www.wix.com/website-template/view/html/3330" },
  { id: "3305", name: "Template 3305", url: "https://www.wix.com/website-template/view/html/3305" },
  { id: "3684", name: "Template 3684", url: "https://www.wix.com/website-template/view/html/3684" },
  { id: "3383", name: "Template 3383", url: "https://www.wix.com/website-template/view/html/3383" },
  { id: "3518", name: "Template 3518", url: "https://www.wix.com/website-template/view/html/3518" },
  { id: "3679", name: "Template 3679", url: "https://www.wix.com/website-template/view/html/3679" },
  { id: "3567", name: "Template 3567", url: "https://www.wix.com/website-template/view/html/3567" },
  { id: "3646", name: "Template 3646", url: "https://www.wix.com/website-template/view/html/3646" },
  { id: "3406", name: "Template 3406", url: "https://www.wix.com/website-template/view/html/3406" },
  { id: "3656", name: "Template 3656", url: "https://www.wix.com/website-template/view/html/3656" },
  { id: "3545", name: "Template 3545", url: "https://www.wix.com/website-template/view/html/3545" },
  { id: "3630", name: "Template 3630", url: "https://www.wix.com/website-template/view/html/3630" },
  { id: "3698", name: "Template 3698", url: "https://www.wix.com/website-template/view/html/3698" },
  { id: "3729", name: "Template 3729", url: "https://www.wix.com/website-template/view/html/3729" },
  { id: "3320", name: "Template 3320", url: "https://www.wix.com/website-template/view/html/3320" },
  { id: "3647", name: "Template 3647", url: "https://www.wix.com/website-template/view/html/3647" },
  { id: "3655", name: "Template 3655", url: "https://www.wix.com/website-template/view/html/3655" },
  { id: "3676", name: "Template 3676", url: "https://www.wix.com/website-template/view/html/3676" },
  { id: "3516", name: "Template 3516", url: "https://www.wix.com/website-template/view/html/3516" },
  { id: "3469", name: "Template 3469", url: "https://www.wix.com/website-template/view/html/3469" },
  { id: "3627", name: "Template 3627", url: "https://www.wix.com/website-template/view/html/3627" },
  { id: "3743", name: "Template 3743", url: "https://www.wix.com/website-template/view/html/3743" },
  { id: "3339", name: "Template 3339", url: "https://www.wix.com/website-template/view/html/3339" },
  { id: "3289", name: "Template 3289", url: "https://www.wix.com/website-template/view/html/3289" },
  { id: "3573", name: "Template 3573", url: "https://www.wix.com/website-template/view/html/3573" },
  { id: "3717", name: "Template 3717", url: "https://www.wix.com/website-template/view/html/3717" },
  { id: "3565", name: "Template 3565", url: "https://www.wix.com/website-template/view/html/3565" },
  { id: "3597", name: "Template 3597", url: "https://www.wix.com/website-template/view/html/3597" },
  { id: "3699", name: "Template 3699", url: "https://www.wix.com/website-template/view/html/3699" },
  { id: "3577", name: "Template 3577", url: "https://www.wix.com/website-template/view/html/3577" },
  { id: "3758", name: "Template 3758", url: "https://www.wix.com/website-template/view/html/3758" },
  { id: "3601", name: "Template 3601", url: "https://www.wix.com/website-template/view/html/3601" },
  { id: "3491", name: "Template 3491", url: "https://www.wix.com/website-template/view/html/3491" },
  { id: "3314", name: "Template 3314", url: "https://www.wix.com/website-template/view/html/3314" },
  { id: "3704", name: "Template 3704", url: "https://www.wix.com/website-template/view/html/3704" },
  { id: "3452", name: "Template 3452", url: "https://www.wix.com/website-template/view/html/3452" },
  { id: "3662", name: "Template 3662", url: "https://www.wix.com/website-template/view/html/3662" },
  { id: "3644", name: "Template 3644", url: "https://www.wix.com/website-template/view/html/3644" },
  { id: "3722", name: "Template 3722", url: "https://www.wix.com/website-template/view/html/3722" },
  { id: "3338", name: "Template 3338", url: "https://www.wix.com/website-template/view/html/3338" },
  { id: "3303", name: "Template 3303", url: "https://www.wix.com/website-template/view/html/3303" },
  { id: "3415", name: "Template 3415", url: "https://www.wix.com/website-template/view/html/3415" },
  { id: "3385", name: "Template 3385", url: "https://www.wix.com/website-template/view/html/3385" },
  { id: "3599", name: "Template 3599", url: "https://www.wix.com/website-template/view/html/3599" },
  { id: "3665", name: "Template 3665", url: "https://www.wix.com/website-template/view/html/3665" },
  { id: "3471", name: "Template 3471", url: "https://www.wix.com/website-template/view/html/3471" },
  { id: "3297", name: "Template 3297", url: "https://www.wix.com/website-template/view/html/3297" },
  { id: "3464", name: "Template 3464", url: "https://www.wix.com/website-template/view/html/3464" },
  { id: "3730", name: "Template 3730", url: "https://www.wix.com/website-template/view/html/3730" },
  { id: "3652", name: "Template 3652", url: "https://www.wix.com/website-template/view/html/3652" },
  { id: "3488", name: "Template 3488", url: "https://www.wix.com/website-template/view/html/3488" },
  { id: "3763", name: "Template 3763", url: "https://www.wix.com/website-template/view/html/3763" },
  { id: "3487", name: "Template 3487", url: "https://www.wix.com/website-template/view/html/3487" },
  { id: "3715", name: "Template 3715", url: "https://www.wix.com/website-template/view/html/3715" },
  { id: "3753", name: "Template 3753", url: "https://www.wix.com/website-template/view/html/3753" },
  { id: "3649", name: "Template 3649", url: "https://www.wix.com/website-template/view/html/3649" },
  { id: "3741", name: "Template 3741", url: "https://www.wix.com/website-template/view/html/3741" },
  { id: "3723", name: "Template 3723", url: "https://www.wix.com/website-template/view/html/3723" },
  { id: "3343", name: "Template 3343", url: "https://www.wix.com/website-template/view/html/3343" },
  { id: "3346", name: "Template 3346", url: "https://www.wix.com/website-template/view/html/3346" },
  { id: "3497", name: "Template 3497", url: "https://www.wix.com/website-template/view/html/3497" },
  { id: "3525", name: "Template 3525", url: "https://www.wix.com/website-template/view/html/3525" },
  { id: "3515", name: "Template 3515", url: "https://www.wix.com/website-template/view/html/3515" },
  { id: "3606", name: "Template 3606", url: "https://www.wix.com/website-template/view/html/3606" },
  { id: "3673", name: "Template 3673", url: "https://www.wix.com/website-template/view/html/3673" },
  { id: "3642", name: "Template 3642", url: "https://www.wix.com/website-template/view/html/3642" },
  { id: "3726", name: "Template 3726", url: "https://www.wix.com/website-template/view/html/3726" },
  { id: "3611", name: "Template 3611", url: "https://www.wix.com/website-template/view/html/3611" },
  { id: "3594", name: "Template 3594", url: "https://www.wix.com/website-template/view/html/3594" },
  { id: "3589", name: "Template 3589", url: "https://www.wix.com/website-template/view/html/3589" },
  { id: "3590", name: "Template 3590", url: "https://www.wix.com/website-template/view/html/3590" },
  { id: "3294", name: "Template 3294", url: "https://www.wix.com/website-template/view/html/3294" },
  { id: "3672", name: "Template 3672", url: "https://www.wix.com/website-template/view/html/3672" },
  { id: "3724", name: "Template 3724", url: "https://www.wix.com/website-template/view/html/3724" },
  { id: "3631", name: "Template 3631", url: "https://www.wix.com/website-template/view/html/3631" },
  { id: "3572", name: "Template 3572", url: "https://www.wix.com/website-template/view/html/3572" },
  { id: "3486", name: "Template 3486", url: "https://www.wix.com/website-template/view/html/3486" },
  { id: "3695", name: "Template 3695", url: "https://www.wix.com/website-template/view/html/3695" },
  { id: "3328", name: "Template 3328", url: "https://www.wix.com/website-template/view/html/3328" },
  { id: "3500", name: "Template 3500", url: "https://www.wix.com/website-template/view/html/3500" },
  { id: "3624", name: "Template 3624", url: "https://www.wix.com/website-template/view/html/3624" },
  { id: "3542", name: "Template 3542", url: "https://www.wix.com/website-template/view/html/3542" },
  { id: "3574", name: "Template 3574", url: "https://www.wix.com/website-template/view/html/3574" },
  { id: "3636", name: "Template 3636", url: "https://www.wix.com/website-template/view/html/3636" },
  { id: "3448", name: "Template 3448", url: "https://www.wix.com/website-template/view/html/3448" },
  { id: "3560", name: "Template 3560", url: "https://www.wix.com/website-template/view/html/3560" },
  { id: "3480", name: "Template 3480", url: "https://www.wix.com/website-template/view/html/3480" },
  { id: "3687", name: "Template 3687", url: "https://www.wix.com/website-template/view/html/3687" },
  { id: "3408", name: "Template 3408", url: "https://www.wix.com/website-template/view/html/3408" },
  { id: "3593", name: "Template 3593", url: "https://www.wix.com/website-template/view/html/3593" },
  { id: "3650", name: "Template 3650", url: "https://www.wix.com/website-template/view/html/3650" },
  { id: "3333", name: "Template 3333", url: "https://www.wix.com/website-template/view/html/3333" },
  { id: "3580", name: "Template 3580", url: "https://www.wix.com/website-template/view/html/3580" },
  { id: "3691", name: "Template 3691", url: "https://www.wix.com/website-template/view/html/3691" },
  { id: "3719", name: "Template 3719", url: "https://www.wix.com/website-template/view/html/3719" },
  { id: "3579", name: "Template 3579", url: "https://www.wix.com/website-template/view/html/3579" },
  { id: "3600", name: "Template 3600", url: "https://www.wix.com/website-template/view/html/3600" },
  { id: "3706", name: "Template 3706", url: "https://www.wix.com/website-template/view/html/3706" },
  { id: "3616", name: "Template 3616", url: "https://www.wix.com/website-template/view/html/3616" },
  { id: "3342", name: "Template 3342", url: "https://www.wix.com/website-template/view/html/3342" },
  { id: "3557", name: "Template 3557", url: "https://www.wix.com/website-template/view/html/3557" },
  { id: "3734", name: "Template 3734", url: "https://www.wix.com/website-template/view/html/3734" },
  { id: "3454", name: "Template 3454", url: "https://www.wix.com/website-template/view/html/3454" },
  { id: "3482", name: "Template 3482", url: "https://www.wix.com/website-template/view/html/3482" },
  { id: "3657", name: "Template 3657", url: "https://www.wix.com/website-template/view/html/3657" },
  { id: "3526", name: "Template 3526", url: "https://www.wix.com/website-template/view/html/3526" },
  { id: "3543", name: "Template 3543", url: "https://www.wix.com/website-template/view/html/3543" },
  { id: "3514", name: "Template 3514", url: "https://www.wix.com/website-template/view/html/3514" },
  { id: "3750", name: "Template 3750", url: "https://www.wix.com/website-template/view/html/3750" },
  { id: "3639", name: "Template 3639", url: "https://www.wix.com/website-template/view/html/3639" },
  { id: "3462", name: "Template 3462", url: "https://www.wix.com/website-template/view/html/3462" },
  { id: "3721", name: "Template 3721", url: "https://www.wix.com/website-template/view/html/3721" },
  { id: "3668", name: "Template 3668", url: "https://www.wix.com/website-template/view/html/3668" },
  { id: "3712", name: "Template 3712", url: "https://www.wix.com/website-template/view/html/3712" },
  { id: "3690", name: "Template 3690", url: "https://www.wix.com/website-template/view/html/3690" },
  { id: "3495", name: "Template 3495", url: "https://www.wix.com/website-template/view/html/3495" },
  { id: "3490", name: "Template 3490", url: "https://www.wix.com/website-template/view/html/3490" },
  { id: "3532", name: "Template 3532", url: "https://www.wix.com/website-template/view/html/3532" },
  { id: "3501", name: "Template 3501", url: "https://www.wix.com/website-template/view/html/3501" },
  { id: "3617", name: "Template 3617", url: "https://www.wix.com/website-template/view/html/3617" },
  { id: "3566", name: "Template 3566", url: "https://www.wix.com/website-template/view/html/3566" },
  { id: "3605", name: "Template 3605", url: "https://www.wix.com/website-template/view/html/3605" },
  { id: "3505", name: "Template 3505", url: "https://www.wix.com/website-template/view/html/3505" },
  { id: "3327", name: "Template 3327", url: "https://www.wix.com/website-template/view/html/3327" },
  { id: "3527", name: "Template 3527", url: "https://www.wix.com/website-template/view/html/3527" },
  { id: "3696", name: "Template 3696", url: "https://www.wix.com/website-template/view/html/3696" },
  { id: "3458", name: "Template 3458", url: "https://www.wix.com/website-template/view/html/3458" },
  { id: "3591", name: "Template 3591", url: "https://www.wix.com/website-template/view/html/3591" },
  { id: "3489", name: "Template 3489", url: "https://www.wix.com/website-template/view/html/3489" },
  { id: "3736", name: "Template 3736", url: "https://www.wix.com/website-template/view/html/3736" },
  { id: "3335", name: "Template 3335", url: "https://www.wix.com/website-template/view/html/3335" },
  { id: "3332", name: "Template 3332", url: "https://www.wix.com/website-template/view/html/3332" },
  { id: "3725", name: "Template 3725", url: "https://www.wix.com/website-template/view/html/3725" },
  { id: "3496", name: "Template 3496", url: "https://www.wix.com/website-template/view/html/3496" },
  { id: "3376", name: "Template 3376", url: "https://www.wix.com/website-template/view/html/3376" },
  { id: "3578", name: "Template 3578", url: "https://www.wix.com/website-template/view/html/3578" },
  { id: "3756", name: "Template 3756", url: "https://www.wix.com/website-template/view/html/3756" },
  { id: "3513", name: "Template 3513", url: "https://www.wix.com/website-template/view/html/3513" },
  { id: "3447", name: "Template 3447", url: "https://www.wix.com/website-template/view/html/3447" },
  { id: "3702", name: "Template 3702", url: "https://www.wix.com/website-template/view/html/3702" },
  { id: "3295", name: "Template 3295", url: "https://www.wix.com/website-template/view/html/3295" },
  { id: "3569", name: "Template 3569", url: "https://www.wix.com/website-template/view/html/3569" },
  { id: "3476", name: "Template 3476", url: "https://www.wix.com/website-template/view/html/3476" },
  { id: "3503", name: "Template 3503", url: "https://www.wix.com/website-template/view/html/3503" },
  { id: "3568", name: "Template 3568", url: "https://www.wix.com/website-template/view/html/3568" },
  { id: "3499", name: "Template 3499", url: "https://www.wix.com/website-template/view/html/3499" },
  { id: "3705", name: "Template 3705", url: "https://www.wix.com/website-template/view/html/3705" },
  { id: "3583", name: "Template 3583", url: "https://www.wix.com/website-template/view/html/3583" },
  { id: "3575", name: "Template 3575", url: "https://www.wix.com/website-template/view/html/3575" },
  { id: "3547", name: "Template 3547", url: "https://www.wix.com/website-template/view/html/3547" },
  { id: "3502", name: "Template 3502", url: "https://www.wix.com/website-template/view/html/3502" },
  { id: "3714", name: "Template 3714", url: "https://www.wix.com/website-template/view/html/3714" },
  { id: "3746", name: "Template 3746", url: "https://www.wix.com/website-template/view/html/3746" },
  { id: "3654", name: "Template 3654", url: "https://www.wix.com/website-template/view/html/3654" },
  { id: "3728", name: "Template 3728", url: "https://www.wix.com/website-template/view/html/3728" },
  { id: "3629", name: "Template 3629", url: "https://www.wix.com/website-template/view/html/3629" },
  { id: "3664", name: "Template 3664", url: "https://www.wix.com/website-template/view/html/3664" },
  { id: "3570", name: "Template 3570", url: "https://www.wix.com/website-template/view/html/3570" },
  { id: "3498", name: "Template 3498", url: "https://www.wix.com/website-template/view/html/3498" },
  { id: "3481", name: "Template 3481", url: "https://www.wix.com/website-template/view/html/3481" },
  { id: "3282", name: "Template 3282", url: "https://www.wix.com/website-template/view/html/3282" },
  { id: "3632", name: "Template 3632", url: "https://www.wix.com/website-template/view/html/3632" },
  { id: "3519", name: "Template 3519", url: "https://www.wix.com/website-template/view/html/3519" },
  { id: "3731", name: "Template 3731", url: "https://www.wix.com/website-template/view/html/3731" },
  { id: "3324", name: "Template 3324", url: "https://www.wix.com/website-template/view/html/3324" },
  { id: "3508", name: "Template 3508", url: "https://www.wix.com/website-template/view/html/3508" },
  { id: "3637", name: "Template 3637", url: "https://www.wix.com/website-template/view/html/3637" },
  { id: "3512", name: "Template 3512", url: "https://www.wix.com/website-template/view/html/3512" },
  { id: "3541", name: "Template 3541", url: "https://www.wix.com/website-template/view/html/3541" },
  { id: "3460", name: "Template 3460", url: "https://www.wix.com/website-template/view/html/3460" },
  { id: "3306", name: "Template 3306", url: "https://www.wix.com/website-template/view/html/3306" },
  { id: "3529", name: "Template 3529", url: "https://www.wix.com/website-template/view/html/3529" },
  { id: "3298", name: "Template 3298", url: "https://www.wix.com/website-template/view/html/3298" },
  { id: "3607", name: "Template 3607", url: "https://www.wix.com/website-template/view/html/3607" },
  { id: "3504", name: "Template 3504", url: "https://www.wix.com/website-template/view/html/3504" },
  { id: "3520", name: "Template 3520", url: "https://www.wix.com/website-template/view/html/3520" },
  { id: "3484", name: "Template 3484", url: "https://www.wix.com/website-template/view/html/3484" },
  { id: "3633", name: "Template 3633", url: "https://www.wix.com/website-template/view/html/3633" },
  { id: "3347", name: "Template 3347", url: "https://www.wix.com/website-template/view/html/3347" },
  { id: "3760", name: "Template 3760", url: "https://www.wix.com/website-template/view/html/3760" },
  { id: "3678", name: "Template 3678", url: "https://www.wix.com/website-template/view/html/3678" },
  { id: "3755", name: "Template 3755", url: "https://www.wix.com/website-template/view/html/3755" },
  { id: "3711", name: "Template 3711", url: "https://www.wix.com/website-template/view/html/3711" },
  { id: "3521", name: "Template 3521", url: "https://www.wix.com/website-template/view/html/3521" },
  { id: "3754", name: "Template 3754", url: "https://www.wix.com/website-template/view/html/3754" },
  { id: "3492", name: "Template 3492", url: "https://www.wix.com/website-template/view/html/3492" },
  { id: "3474", name: "Template 3474", url: "https://www.wix.com/website-template/view/html/3474" },
  { id: "3548", name: "Template 3548", url: "https://www.wix.com/website-template/view/html/3548" },
  { id: "3449", name: "Template 3449", url: "https://www.wix.com/website-template/view/html/3449" },
  { id: "3618", name: "Template 3618", url: "https://www.wix.com/website-template/view/html/3618" },
  { id: "3336", name: "Template 3336", url: "https://www.wix.com/website-template/view/html/3336" },
  { id: "3576", name: "Template 3576", url: "https://www.wix.com/website-template/view/html/3576" },
  { id: "3407", name: "Template 3407", url: "https://www.wix.com/website-template/view/html/3407" },
  { id: "3626", name: "Template 3626", url: "https://www.wix.com/website-template/view/html/3626" },
  { id: "3349", name: "Template 3349", url: "https://www.wix.com/website-template/view/html/3349" },
  { id: "3612", name: "Template 3612", url: "https://www.wix.com/website-template/view/html/3612" },
  { id: "3738", name: "Template 3738", url: "https://www.wix.com/website-template/view/html/3738" },
  { id: "3682", name: "Template 3682", url: "https://www.wix.com/website-template/view/html/3682" },
  { id: "3561", name: "Template 3561", url: "https://www.wix.com/website-template/view/html/3561" },
  { id: "3720", name: "Template 3720", url: "https://www.wix.com/website-template/view/html/3720" },
  { id: "3329", name: "Template 3329", url: "https://www.wix.com/website-template/view/html/3329" },
  { id: "3740", name: "Template 3740", url: "https://www.wix.com/website-template/view/html/3740" },
  { id: "3321", name: "Template 3321", url: "https://www.wix.com/website-template/view/html/3321" },
  { id: "3546", name: "Template 3546", url: "https://www.wix.com/website-template/view/html/3546" },
  { id: "3472", name: "Template 3472", url: "https://www.wix.com/website-template/view/html/3472" },
  { id: "3523", name: "Template 3523", url: "https://www.wix.com/website-template/view/html/3523" },
  { id: "3685", name: "Template 3685", url: "https://www.wix.com/website-template/view/html/3685" },
  { id: "3564", name: "Template 3564", url: "https://www.wix.com/website-template/view/html/3564" },
  { id: "3372", name: "Template 3372", url: "https://www.wix.com/website-template/view/html/3372" },
  { id: "3479", name: "Template 3479", url: "https://www.wix.com/website-template/view/html/3479" },
  { id: "3302", name: "Template 3302", url: "https://www.wix.com/website-template/view/html/3302" },
  { id: "3669", name: "Template 3669", url: "https://www.wix.com/website-template/view/html/3669" },
  { id: "3659", name: "Template 3659", url: "https://www.wix.com/website-template/view/html/3659" },
  { id: "3470", name: "Template 3470", url: "https://www.wix.com/website-template/view/html/3470" },
  { id: "3341", name: "Template 3341", url: "https://www.wix.com/website-template/view/html/3341" },
  { id: "3277", name: "Template 3277", url: "https://www.wix.com/website-template/view/html/3277" },
  { id: "3619", name: "Template 3619", url: "https://www.wix.com/website-template/view/html/3619" },
  { id: "3549", name: "Template 3549", url: "https://www.wix.com/website-template/view/html/3549" },
  { id: "3478", name: "Template 3478", url: "https://www.wix.com/website-template/view/html/3478" },
  { id: "3559", name: "Template 3559", url: "https://www.wix.com/website-template/view/html/3559" },
  { id: "3667", name: "Template 3667", url: "https://www.wix.com/website-template/view/html/3667" },
  { id: "3727", name: "Template 3727", url: "https://www.wix.com/website-template/view/html/3727" },
  { id: "3628", name: "Template 3628", url: "https://www.wix.com/website-template/view/html/3628" },
  { id: "3450", name: "Template 3450", url: "https://www.wix.com/website-template/view/html/3450" },
  { id: "3539", name: "Template 3539", url: "https://www.wix.com/website-template/view/html/3539" },
  { id: "3550", name: "Template 3550", url: "https://www.wix.com/website-template/view/html/3550" },
  { id: "3507", name: "Template 3507", url: "https://www.wix.com/website-template/view/html/3507" },
  { id: "3732", name: "Template 3732", url: "https://www.wix.com/website-template/view/html/3732" },
  { id: "3733", name: "Template 3733", url: "https://www.wix.com/website-template/view/html/3733" },
  { id: "3634", name: "Template 3634", url: "https://www.wix.com/website-template/view/html/3634" },
  { id: "3553", name: "Template 3553", url: "https://www.wix.com/website-template/view/html/3553" },
  { id: "3420", name: "Template 3420", url: "https://www.wix.com/website-template/view/html/3420" },
  { id: "3737", name: "Template 3737", url: "https://www.wix.com/website-template/view/html/3737" },
  { id: "3700", name: "Template 3700", url: "https://www.wix.com/website-template/view/html/3700" },
  { id: "3586", name: "Template 3586", url: "https://www.wix.com/website-template/view/html/3586" },
  { id: "3692", name: "Template 3692", url: "https://www.wix.com/website-template/view/html/3692" },
  { id: "3641", name: "Template 3641", url: "https://www.wix.com/website-template/view/html/3641" },
  { id: "3670", name: "Template 3670", url: "https://www.wix.com/website-template/view/html/3670" },
  { id: "3457", name: "Template 3457", url: "https://www.wix.com/website-template/view/html/3457" },
  { id: "3671", name: "Template 3671", url: "https://www.wix.com/website-template/view/html/3671" },
  { id: "3653", name: "Template 3653", url: "https://www.wix.com/website-template/view/html/3653" },
  { id: "3287", name: "Template 3287", url: "https://www.wix.com/website-template/view/html/3287" },
  { id: "3688", name: "Template 3688", url: "https://www.wix.com/website-template/view/html/3688" },
  { id: "3430", name: "Template 3430", url: "https://www.wix.com/website-template/view/html/3430" },
  { id: "3544", name: "Template 3544", url: "https://www.wix.com/website-template/view/html/3544" },
  { id: "3689", name: "Template 3689", url: "https://www.wix.com/website-template/view/html/3689" },
  { id: "3587", name: "Template 3587", url: "https://www.wix.com/website-template/view/html/3587" },
  { id: "3643", name: "Template 3643", url: "https://www.wix.com/website-template/view/html/3643" },
  { id: "3713", name: "Template 3713", url: "https://www.wix.com/website-template/view/html/3713" },
  { id: "3509", name: "Template 3509", url: "https://www.wix.com/website-template/view/html/3509" },
  { id: "3660", name: "Template 3660", url: "https://www.wix.com/website-template/view/html/3660" },
  { id: "3663", name: "Template 3663", url: "https://www.wix.com/website-template/view/html/3663" },
  { id: "3681", name: "Template 3681", url: "https://www.wix.com/website-template/view/html/3681" },
  { id: "3747", name: "Template 3747", url: "https://www.wix.com/website-template/view/html/3747" },
  { id: "3752", name: "Template 3752", url: "https://www.wix.com/website-template/view/html/3752" },
  { id: "3735", name: "Template 3735", url: "https://www.wix.com/website-template/view/html/3735" },
  { id: "3334", name: "Template 3334", url: "https://www.wix.com/website-template/view/html/3334" },
  { id: "3693", name: "Template 3693", url: "https://www.wix.com/website-template/view/html/3693" },
  { id: "3745", name: "Template 3745", url: "https://www.wix.com/website-template/view/html/3745" },
  { id: "3563", name: "Template 3563", url: "https://www.wix.com/website-template/view/html/3563" },
  { id: "3648", name: "Template 3648", url: "https://www.wix.com/website-template/view/html/3648" },
  { id: "3749", name: "Template 3749", url: "https://www.wix.com/website-template/view/html/3749" },
  { id: "3635", name: "Template 3635", url: "https://www.wix.com/website-template/view/html/3635" },
  { id: "3552", name: "Template 3552", url: "https://www.wix.com/website-template/view/html/3552" },
  { id: "3675", name: "Template 3675", url: "https://www.wix.com/website-template/view/html/3675" },
  { id: "3608", name: "Template 3608", url: "https://www.wix.com/website-template/view/html/3608" },
  { id: "3701", name: "Template 3701", url: "https://www.wix.com/website-template/view/html/3701" },
  { id: "3468", name: "Template 3468", url: "https://www.wix.com/website-template/view/html/3468" },
  { id: "3710", name: "Template 3710", url: "https://www.wix.com/website-template/view/html/3710" },
  { id: "3645", name: "Template 3645", url: "https://www.wix.com/website-template/view/html/3645" },
  { id: "3694", name: "Template 3694", url: "https://www.wix.com/website-template/view/html/3694" },
  { id: "3278", name: "Template 3278", url: "https://www.wix.com/website-template/view/html/3278" },
  { id: "3615", name: "Template 3615", url: "https://www.wix.com/website-template/view/html/3615" },
  { id: "3742", name: "Template 3742", url: "https://www.wix.com/website-template/view/html/3742" },
  { id: "3658", name: "Template 3658", url: "https://www.wix.com/website-template/view/html/3658" },
  { id: "3384", name: "Template 3384", url: "https://www.wix.com/website-template/view/html/3384" },
  { id: "3455", name: "Template 3455", url: "https://www.wix.com/website-template/view/html/3455" },
  { id: "3276", name: "Template 3276", url: "https://www.wix.com/website-template/view/html/3276" },
  { id: "3531", name: "Template 3531", url: "https://www.wix.com/website-template/view/html/3531" },
  { id: "3325", name: "Template 3325", url: "https://www.wix.com/website-template/view/html/3325" },
  { id: "3762", name: "Template 3762", url: "https://www.wix.com/website-template/view/html/3762" },
  { id: "3293", name: "Template 3293", url: "https://www.wix.com/website-template/view/html/3293" },
  { id: "3620", name: "Template 3620", url: "https://www.wix.com/website-template/view/html/3620" },
  { id: "3623", name: "Template 3623", url: "https://www.wix.com/website-template/view/html/3623" },
  { id: "3551", name: "Template 3551", url: "https://www.wix.com/website-template/view/html/3551" },
  { id: "3473", name: "Template 3473", url: "https://www.wix.com/website-template/view/html/3473" },
  { id: "3459", name: "Template 3459", url: "https://www.wix.com/website-template/view/html/3459" },
  { id: "3751", name: "Template 3751", url: "https://www.wix.com/website-template/view/html/3751" },
  { id: "3477", name: "Template 3477", url: "https://www.wix.com/website-template/view/html/3477" },
  { id: "3603", name: "Template 3603", url: "https://www.wix.com/website-template/view/html/3603" },
  { id: "3290", name: "Template 3290", url: "https://www.wix.com/website-template/view/html/3290" },
  { id: "3571", name: "Template 3571", url: "https://www.wix.com/website-template/view/html/3571" },
  { id: "3530", name: "Template 3530", url: "https://www.wix.com/website-template/view/html/3530" },
  { id: "3613", name: "Template 3613", url: "https://www.wix.com/website-template/view/html/3613" },
  { id: "3344", name: "Template 3344", url: "https://www.wix.com/website-template/view/html/3344" },
  { id: "3686", name: "Template 3686", url: "https://www.wix.com/website-template/view/html/3686" },
  { id: "3602", name: "Template 3602", url: "https://www.wix.com/website-template/view/html/3602" },
  { id: "3272", name: "Template 3272", url: "https://www.wix.com/website-template/view/html/3272" },
  { id: "3598", name: "Template 3598", url: "https://www.wix.com/website-template/view/html/3598" }
];

// Backwards-compat aliases (both sides show the same template list)
const TEST_WEBSITES_ALGORITHM_DEFAULT = WIX_TEMPLATES;
const TEST_WEBSITES_DESIGNER_DEFAULT = WIX_TEMPLATES;


// Generated from sticky-boxes-results.csv. Templates: 354. Box-container sticky outside header/footer: desktop 74, mobile 55.
const SCAN_STICKY_BOX_MARKS = {
  "3217":{d:"no",m:"no"},"3708":{d:"no",m:"yes"},"3609":{d:"no",m:"no"},"3718":{d:"yes",m:"yes"},"3739":{d:"yes",m:"yes"},"3301":{d:"no",m:"no"},
  "3286":{d:"yes",m:"yes"},"3651":{d:"no",m:"no"},"3463":{d:"no",m:"no"},"3703":{d:"no",m:"no"},"3556":{d:"no",m:"no"},"3279":{d:"no",m:"no"},
  "3614":{d:"no",m:"no"},"3280":{d:"no",m:"no"},"3625":{d:"no",m:"no"},"3291":{d:"no",m:"no"},"3299":{d:"no",m:"no"},"3638":{d:"no",m:"no"},
  "3748":{d:"no",m:"no"},"3288":{d:"no",m:"no"},"3759":{d:"yes",m:"yes"},"3744":{d:"no",m:"yes"},"3791":{d:"yes",m:"yes"},"3761":{d:"no",m:"no"},
  "3534":{d:"yes",m:"yes"},"3537":{d:"yes",m:"yes"},"3536":{d:"yes",m:"no"},"3533":{d:"no",m:"no"},"3535":{d:"no",m:"no"},"3538":{d:"yes",m:"yes"},
  "3475":{d:"no",m:"no"},"3522":{d:"no",m:"no"},"3506":{d:"no",m:"no"},"3340":{d:"no",m:"no"},"3562":{d:"no",m:"no"},"3285":{d:"no",m:"no"},
  "3419":{d:"no",m:"no"},"3778":{d:"yes",m:"no"},"3554":{d:"no",m:"no"},"3661":{d:"no",m:"no"},"3677":{d:"no",m:"no"},"3581":{d:"no",m:"no"},
  "3451":{d:"no",m:"no"},"3348":{d:"no",m:"no"},"3517":{d:"no",m:"no"},"3465":{d:"no",m:"no"},"3596":{d:"no",m:"no"},"3666":{d:"no",m:"no"},
  "3697":{d:"no",m:"no"},"3511":{d:"no",m:"no"},"3540":{d:"yes",m:"no"},"3485":{d:"yes",m:"no"},"3524":{d:"yes",m:"yes"},"3405":{d:"no",m:"no"},
  "3296":{d:"no",m:"no"},"3330":{d:"no",m:"no"},"3305":{d:"no",m:"no"},"3684":{d:"yes",m:"yes"},"3383":{d:"no",m:"no"},"3518":{d:"yes",m:"no"},
  "3679":{d:"no",m:"no"},"3567":{d:"no",m:"no"},"3646":{d:"no",m:"no"},"3406":{d:"yes",m:"yes"},"3656":{d:"no",m:"no"},"3545":{d:"yes",m:"yes"},
  "3630":{d:"yes",m:"yes"},"3698":{d:"no",m:"no"},"3729":{d:"no",m:"no"},"3320":{d:"no",m:"no"},"3647":{d:"no",m:"no"},"3655":{d:"yes",m:"no"},
  "3676":{d:"no",m:"no"},"3516":{d:"no",m:"no"},"3469":{d:"no",m:"no"},"3627":{d:"yes",m:"yes"},"3743":{d:"no",m:"no"},"3339":{d:"yes",m:"no"},
  "3289":{d:"no",m:"no"},"3573":{d:"no",m:"no"},"3717":{d:"no",m:"no"},"3565":{d:"no",m:"no"},"3597":{d:"yes",m:"yes"},"3699":{d:"no",m:"no"},
  "3577":{d:"no",m:"no"},"3758":{d:"no",m:"no"},"3601":{d:"no",m:"no"},"3491":{d:"no",m:"no"},"3314":{d:"no",m:"no"},"3704":{d:"no",m:"no"},
  "3452":{d:"no",m:"no"},"3662":{d:"no",m:"no"},"3644":{d:"no",m:"no"},"3722":{d:"no",m:"no"},"3338":{d:"yes",m:"no"},"3303":{d:"yes",m:"yes"},
  "3415":{d:"no",m:"no"},"3385":{d:"no",m:"no"},"3599":{d:"no",m:"no"},"3665":{d:"no",m:"no"},"3471":{d:"no",m:"no"},"3297":{d:"no",m:"no"},
  "3464":{d:"no",m:"no"},"3730":{d:"no",m:"no"},"3652":{d:"yes",m:"yes"},"3488":{d:"no",m:"no"},"3763":{d:"yes",m:"no"},"3487":{d:"no",m:"no"},
  "3715":{d:"no",m:"no"},"3753":{d:"no",m:"no"},"3649":{d:"yes",m:"yes"},"3741":{d:"no",m:"no"},"3723":{d:"no",m:"no"},"3343":{d:"no",m:"no"},
  "3346":{d:"no",m:"no"},"3497":{d:"yes",m:"yes"},"3525":{d:"no",m:"no"},"3515":{d:"no",m:"no"},"3606":{d:"no",m:"no"},"3673":{d:"no",m:"no"},
  "3642":{d:"no",m:"no"},"3726":{d:"no",m:"no"},"3611":{d:"yes",m:"no"},"3594":{d:"no",m:"no"},"3589":{d:"no",m:"no"},"3590":{d:"no",m:"no"},
  "3294":{d:"yes",m:"yes"},"3672":{d:"no",m:"no"},"3724":{d:"yes",m:"yes"},"3631":{d:"no",m:"no"},"3572":{d:"yes",m:"no"},"3486":{d:"no",m:"no"},
  "3695":{d:"no",m:"no"},"3328":{d:"no",m:"no"},"3500":{d:"no",m:"no"},"3624":{d:"no",m:"no"},"3542":{d:"no",m:"no"},"3574":{d:"no",m:"no"},
  "3636":{d:"no",m:"no"},"3448":{d:"no",m:"no"},"3560":{d:"no",m:"no"},"3480":{d:"no",m:"no"},"3687":{d:"no",m:"no"},"3408":{d:"no",m:"no"},
  "3593":{d:"no",m:"no"},"3650":{d:"no",m:"no"},"3333":{d:"no",m:"no"},"3580":{d:"no",m:"no"},"3691":{d:"no",m:"no"},"3719":{d:"no",m:"no"},
  "3579":{d:"no",m:"no"},"3600":{d:"no",m:"no"},"3706":{d:"yes",m:"yes"},"3616":{d:"yes",m:"yes"},"3342":{d:"no",m:"no"},"3557":{d:"no",m:"no"},
  "3734":{d:"yes",m:"no"},"3454":{d:"no",m:"no"},"3482":{d:"no",m:"no"},"3657":{d:"no",m:"no"},"3526":{d:"no",m:"no"},"3543":{d:"yes",m:"no"},
  "3514":{d:"yes",m:"no"},"3750":{d:"no",m:"no"},"3639":{d:"no",m:"no"},"3462":{d:"no",m:"no"},"3721":{d:"yes",m:"no"},"3668":{d:"no",m:"no"},
  "3712":{d:"no",m:"no"},"3690":{d:"yes",m:"yes"},"3495":{d:"no",m:"no"},"3490":{d:"no",m:"no"},"3532":{d:"no",m:"no"},"3501":{d:"no",m:"no"},
  "3617":{d:"no",m:"no"},"3566":{d:"no",m:"no"},"3605":{d:"yes",m:"yes"},"3505":{d:"no",m:"no"},"3327":{d:"no",m:"no"},"3527":{d:"no",m:"no"},
  "3696":{d:"yes",m:"yes"},"3458":{d:"no",m:"no"},"3591":{d:"no",m:"no"},"3489":{d:"no",m:"no"},"3736":{d:"no",m:"no"},"3335":{d:"no",m:"no"},
  "3332":{d:"no",m:"no"},"3725":{d:"no",m:"no"},"3496":{d:"no",m:"no"},"3376":{d:"no",m:"no"},"3578":{d:"no",m:"no"},"3756":{d:"yes",m:"yes"},
  "3513":{d:"no",m:"yes"},"3447":{d:"yes",m:"yes"},"3702":{d:"no",m:"no"},"3295":{d:"no",m:"no"},"3569":{d:"no",m:"no"},"3476":{d:"yes",m:"yes"},
  "3503":{d:"no",m:"no"},"3568":{d:"no",m:"no"},"3499":{d:"no",m:"no"},"3705":{d:"no",m:"no"},"3583":{d:"no",m:"no"},"3575":{d:"no",m:"no"},
  "3547":{d:"no",m:"no"},"3502":{d:"no",m:"no"},"3714":{d:"no",m:"no"},"3746":{d:"yes",m:"yes"},"3654":{d:"no",m:"no"},"3728":{d:"no",m:"no"},
  "3629":{d:"no",m:"no"},"3664":{d:"yes",m:"yes"},"3570":{d:"no",m:"no"},"3498":{d:"yes",m:"yes"},"3481":{d:"no",m:"no"},"3282":{d:"no",m:"no"},
  "3632":{d:"no",m:"no"},"3519":{d:"no",m:"no"},"3731":{d:"no",m:"no"},"3324":{d:"no",m:"no"},"3508":{d:"no",m:"no"},"3637":{d:"no",m:"no"},
  "3512":{d:"no",m:"no"},"3541":{d:"yes",m:"no"},"3460":{d:"no",m:"no"},"3306":{d:"no",m:"no"},"3529":{d:"yes",m:"yes"},"3298":{d:"yes",m:"yes"},
  "3607":{d:"no",m:"no"},"3504":{d:"no",m:"no"},"3520":{d:"no",m:"no"},"3484":{d:"no",m:"no"},"3633":{d:"no",m:"no"},"3347":{d:"no",m:"no"},
  "3760":{d:"no",m:"no"},"3678":{d:"no",m:"no"},"3755":{d:"yes",m:"no"},"3711":{d:"no",m:"no"},"3521":{d:"no",m:"no"},"3754":{d:"no",m:"no"},
  "3492":{d:"no",m:"no"},"3474":{d:"yes",m:"yes"},"3548":{d:"no",m:"no"},"3449":{d:"no",m:"no"},"3618":{d:"no",m:"yes"},"3336":{d:"no",m:"no"},
  "3576":{d:"no",m:"no"},"3407":{d:"yes",m:"yes"},"3626":{d:"no",m:"no"},"3349":{d:"yes",m:"yes"},"3612":{d:"no",m:"no"},"3738":{d:"no",m:"no"},
  "3682":{d:"yes",m:"yes"},"3561":{d:"no",m:"no"},"3720":{d:"no",m:"no"},"3329":{d:"yes",m:"no"},"3740":{d:"no",m:"no"},"3321":{d:"no",m:"no"},
  "3546":{d:"no",m:"no"},"3472":{d:"no",m:"no"},"3523":{d:"no",m:"no"},"3685":{d:"no",m:"no"},"3564":{d:"no",m:"no"},"3372":{d:"yes",m:"yes"},
  "3479":{d:"no",m:"no"},"3302":{d:"no",m:"no"},"3669":{d:"no",m:"no"},"3659":{d:"no",m:"no"},"3470":{d:"no",m:"no"},"3341":{d:"yes",m:"yes"},
  "3277":{d:"no",m:"no"},"3619":{d:"no",m:"no"},"3549":{d:"no",m:"no"},"3478":{d:"no",m:"no"},"3559":{d:"yes",m:"yes"},"3667":{d:"no",m:"no"},
  "3727":{d:"no",m:"no"},"3628":{d:"no",m:"no"},"3450":{d:"no",m:"no"},"3539":{d:"no",m:"no"},"3550":{d:"no",m:"no"},"3507":{d:"no",m:"no"},
  "3732":{d:"no",m:"no"},"3733":{d:"yes",m:"yes"},"3634":{d:"no",m:"no"},"3553":{d:"no",m:"no"},"3420":{d:"no",m:"no"},"3737":{d:"no",m:"no"},
  "3700":{d:"no",m:"no"},"3586":{d:"no",m:"no"},"3692":{d:"no",m:"no"},"3641":{d:"no",m:"no"},"3670":{d:"no",m:"no"},"3457":{d:"yes",m:"yes"},
  "3671":{d:"no",m:"no"},"3653":{d:"no",m:"no"},"3287":{d:"yes",m:"yes"},"3688":{d:"no",m:"no"},"3430":{d:"no",m:"no"},"3544":{d:"no",m:"no"},
  "3689":{d:"yes",m:"yes"},"3587":{d:"yes",m:"yes"},"3643":{d:"no",m:"no"},"3713":{d:"no",m:"no"},"3509":{d:"no",m:"no"},"3660":{d:"no",m:"no"},
  "3663":{d:"no",m:"no"},"3681":{d:"yes",m:"yes"},"3747":{d:"no",m:"no"},"3752":{d:"no",m:"no"},"3735":{d:"no",m:"no"},"3334":{d:"no",m:"no"},
  "3693":{d:"no",m:"no"},"3745":{d:"no",m:"no"},"3563":{d:"no",m:"no"},"3648":{d:"no",m:"no"},"3749":{d:"no",m:"no"},"3635":{d:"yes",m:"yes"},
  "3552":{d:"no",m:"no"},"3675":{d:"yes",m:"no"},"3608":{d:"no",m:"no"},"3701":{d:"no",m:"no"},"3468":{d:"yes",m:"yes"},"3710":{d:"no",m:"no"},
  "3645":{d:"no",m:"no"},"3694":{d:"yes",m:"no"},"3278":{d:"no",m:"no"},"3615":{d:"yes",m:"no"},"3742":{d:"no",m:"no"},"3658":{d:"yes",m:"no"},
  "3384":{d:"yes",m:"yes"},"3455":{d:"no",m:"no"},"3276":{d:"no",m:"no"},"3531":{d:"no",m:"no"},"3325":{d:"no",m:"no"},"3762":{d:"no",m:"no"},
  "3293":{d:"no",m:"no"},"3620":{d:"no",m:"no"},"3623":{d:"no",m:"no"},"3551":{d:"yes",m:"yes"},"3473":{d:"no",m:"no"},"3459":{d:"no",m:"no"},
  "3751":{d:"no",m:"no"},"3477":{d:"no",m:"no"},"3603":{d:"yes",m:"no"},"3290":{d:"no",m:"no"},"3571":{d:"no",m:"no"},"3530":{d:"no",m:"no"},
  "3613":{d:"no",m:"no"},"3344":{d:"no",m:"no"},"3686":{d:"no",m:"no"},"3602":{d:"no",m:"no"},"3272":{d:"no",m:"no"},"3598":{d:"no",m:"no"}
};

function Component({ config = {} }) {
  const leftLabel = config?.leftLabel || 'Desktop';
  const rightLabel = config?.rightLabel || 'Mobile';
  const minWidth = config?.minWidth || 320;
  const maxWidth = config?.maxWidth || 1920;
  const backgroundColor = config?.backgroundColor || '#F4F4F5';
  const panelBackgroundColor = config?.panelBackgroundColor || '#FFFFFF';
  const primaryTextColor = config?.primaryTextColor || '#18181B';
  const secondaryTextColor = config?.secondaryTextColor || '#71717A';
  const accentColor = config?.accentColor || '#18181B';
  const borderColor = config?.borderColor || '#E4E4E7';
  const commentPinColor = config?.commentPinColor || '#FBBF24';
  const designerAccentColor = config?.designerAccentColor || '#6366F1';
  const algorithmAccentColor = config?.algorithmAccentColor || '#EC4899';
  const fontSize = config?.fontSize || 13;
  const fontFamily = "system-ui, -apple-system, sans-serif";

  const [leftUrl, setLeftUrl] = React.useState('');
  const [rightUrl, setRightUrl] = React.useState('');
  const [selectedTestSiteLeft, setSelectedTestSiteLeft] = React.useState('');
  const [selectedTestSiteRight, setSelectedTestSiteRight] = React.useState('');
  const [previewWidth, setPreviewWidth] = React.useState(390); // mobile (right panel) width — slider/preset controls this
  const [desktopPreviewWidth, setDesktopPreviewWidth] = React.useState(1280); // desktop (left panel) width
  const [devicePreset, setDevicePreset] = React.useState('mobile');
  const [selectedTemplate, setSelectedTemplate] = React.useState(''); // single template id driving both panels
  const [selectedTemplateName, setSelectedTemplateName] = React.useState(''); // overlay label
  // Manual sticky-check marks per template. Shape: { [templateId]: { desktop: 'yes'|'no'|null, mobile: 'yes'|'no'|null } }
  const [stickyChecks, setStickyChecks] = React.useState({});
  const [syncScroll, setSyncScroll] = React.useState(true);
  const [comments, setComments] = React.useState([]);
  const [activeComment, setActiveComment] = React.useState(null);
  const [isAddingAnnotation, setIsAddingAnnotation] = React.useState(false);
  const [pendingCommentSide, setPendingCommentSide] = React.useState(null);
  const [newCommentText, setNewCommentText] = React.useState('');
  const [pendingCommentPosition, setPendingCommentPosition] = React.useState(null);
  const [pendingLabels, setPendingLabels] = React.useState([]);
  const [draggedPopup, setDraggedPopup] = React.useState(null);
  const [popupPositions, setPopupPositions] = React.useState({});
  const [selectedAnnotations, setSelectedAnnotations] = React.useState([]);
  const [isConnectMode, setIsConnectMode] = React.useState(false);
  const [showGroupingPanel, setShowGroupingPanel] = React.useState(false);
  const [selectedLabelFilter, setSelectedLabelFilter] = React.useState(null);
  const [showSessionPanel, setShowSessionPanel] = React.useState(false);
  const [sessionName, setSessionName] = React.useState('');
  const [savedSessions, setSavedSessions] = React.useState([]);
  const [showUrlInputs, setShowUrlInputs] = React.useState(true);
  const [containerWidth, setContainerWidth] = React.useState(0);
  const [showWebsiteManager, setShowWebsiteManager] = React.useState(false);
  const [customNames, setCustomNames] = React.useState({});
  const [editingWebsiteId, setEditingWebsiteId] = React.useState(null);
  const [editingName, setEditingName] = React.useState('');
  const [showThumbnailGalleryLeft, setShowThumbnailGalleryLeft] = React.useState(false);
  const [showThumbnailGalleryRight, setShowThumbnailGalleryRight] = React.useState(false);
  const [testWebsitesDesigner, setTestWebsitesDesigner] = React.useState(TEST_WEBSITES_DESIGNER_DEFAULT);
  const [testWebsitesAlgorithm, setTestWebsitesAlgorithm] = React.useState(TEST_WEBSITES_ALGORITHM_DEFAULT);
  const [isLoadingWebsites, setIsLoadingWebsites] = React.useState(true);
  const [showAddWebsiteModal, setShowAddWebsiteModal] = React.useState(false);
  const [addWebsiteSide, setAddWebsiteSide] = React.useState('designer');
  const [newWebsiteName, setNewWebsiteName] = React.useState('');
  const [newWebsiteUrl, setNewWebsiteUrl] = React.useState('');
  const [selectedMatchedPair, setSelectedMatchedPair] = React.useState('');
  const [isDrawingLasso, setIsDrawingLasso] = React.useState(false);
  const [lassoPoints, setLassoPoints] = React.useState([]);
  const [currentLassoSide, setCurrentLassoSide] = React.useState(null);
  const fileInputRef = React.useRef(null);

  const leftContainerRef = React.useRef(null);
  const rightContainerRef = React.useRef(null);
  const isScrolling = React.useRef(false);
  const mainContainerRef = React.useRef(null);

  React.useEffect(() => {
    const updateContainerWidth = () => {
      if (mainContainerRef.current) setContainerWidth(mainContainerRef.current.offsetWidth);
    };
    updateContainerWidth();
    window.addEventListener('resize', updateContainerWidth);
    return () => window.removeEventListener('resize', updateContainerWidth);
  }, []);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('abTestingSessions');
      if (saved) setSavedSessions(JSON.parse(saved));
    } catch (e) {}
  }, []);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('testWebsiteCustomNames');
      if (saved) setCustomNames(JSON.parse(saved));
    } catch (e) {}
  }, []);

  // Load manual sticky-behavior checks
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('stickyManualChecks');
      if (saved) setStickyChecks(JSON.parse(saved));
    } catch (e) {}
  }, []);

  // Scan-derived baseline for a template/side. Returns 'yes' | 'no' | null.
  const scanMarkFor = (templateId, side) => {
    const s = SCAN_STICKY_BOX_MARKS[templateId];
    if (!s) return null;
    const v = side === 'desktop' ? s.d : s.m;
    return v || null;
  };

  // Effective mark = user override (if any) -> scan baseline.
  const effectiveMark = (templateId, side) => {
    if (!templateId) return null;
    const ov = stickyChecks[templateId]?.[side];
    if (ov === 'yes' || ov === 'no') return ov;
    return scanMarkFor(templateId, side);
  };

  // Compact dropdown prefix showing sticky status for a template.
  // 🟢 = yes, ⚪ = no, ❓ = unknown. First slot = desktop, second = mobile.
  // Appends ★ when the user has overridden either side.
  const stickyPrefix = (templateId) => {
    const d = effectiveMark(templateId, 'desktop');
    const m = effectiveMark(templateId, 'mobile');
    const dot = (v) => v === 'yes' ? '🟢' : v === 'no' ? '⚪' : '❓';
    const ov = stickyChecks[templateId] || {};
    const overridden = (ov.desktop === 'yes' || ov.desktop === 'no' || ov.mobile === 'yes' || ov.mobile === 'no');
    return `${dot(d)}${dot(m)}${overridden ? '★' : ' '}`;
  };

  // Cycle the USER OVERRIDE. Order: (use scan) -> yes -> no -> (use scan again).
  const cycleStickyCheck = (templateId, side) => {
    if (!templateId) return;
    setStickyChecks(prev => {
      const cur = prev[templateId] || { desktop: null, mobile: null };
      const v = cur[side];
      const next = v === 'yes' ? 'no' : (v === 'no' ? null : 'yes');
      const updated = { ...prev, [templateId]: { ...cur, [side]: next } };
      try { localStorage.setItem('stickyManualChecks', JSON.stringify(updated)); } catch (e) {}
      return updated;
    });
  };

  const exportStickyChecksCSV = () => {
    const header = 'template_id,url,name,scan_desktop,scan_mobile,override_desktop,override_mobile,final_desktop,final_mobile\n';
    const lines = WIX_TEMPLATES.map(tpl => {
      const sd = scanMarkFor(tpl.id, 'desktop') || '';
      const sm = scanMarkFor(tpl.id, 'mobile') || '';
      const ov = stickyChecks[tpl.id] || {};
      const od = ov.desktop || '';
      const om = ov.mobile || '';
      const fd = effectiveMark(tpl.id, 'desktop') || '';
      const fm = effectiveMark(tpl.id, 'mobile') || '';
      return `${tpl.id},"${tpl.url}","${(tpl.name || '').replace(/"/g, '""')}",${sd},${sm},${od},${om},${fd},${fm}`;
    });
    const csv = header + lines.join('\n') + '\n';
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `sticky-marks-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Aggregates across all templates using EFFECTIVE marks (scan + overrides).
  const stickyCheckStats = React.useMemo(() => {
    let dYes = 0, dNo = 0, mYes = 0, mNo = 0, overridden = 0, both = 0;
    for (const tpl of WIX_TEMPLATES) {
      const ov = stickyChecks[tpl.id] || {};
      if (ov.desktop || ov.mobile) overridden++;
      const fd = (ov.desktop === 'yes' || ov.desktop === 'no') ? ov.desktop : scanMarkFor(tpl.id, 'desktop');
      const fm = (ov.mobile === 'yes' || ov.mobile === 'no') ? ov.mobile : scanMarkFor(tpl.id, 'mobile');
      if (fd === 'yes') dYes++; else if (fd === 'no') dNo++;
      if (fm === 'yes') mYes++; else if (fm === 'no') mNo++;
      if (fd === 'yes' && fm === 'yes') both++;
    }
    return { dYes, dNo, mYes, mNo, overridden, both, total: WIX_TEMPLATES.length };
  }, [stickyChecks]);

  // Cmd/Ctrl key to enable annotation mode
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey) { // metaKey = Cmd on Mac, ctrlKey = Ctrl on Windows
        setIsAddingAnnotation(true);
      }
    };
    
    const handleKeyUp = (e) => {
      if (!e.metaKey && !e.ctrlKey) {
        setIsAddingAnnotation(false);
        // Cancel any ongoing lasso drawing
        if (isDrawingLasso) {
          setIsDrawingLasso(false);
          setLassoPoints([]);
          setCurrentLassoSide(null);
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isDrawingLasso]);

  // Load websites from Wix CMS
  React.useEffect(() => {
    const loadWebsitesFromCMS = async () => {
      setIsLoadingWebsites(true);
      
      const designerSites = await WixCMS.fetchWebsites('TestWebsitesDesigner');
      const algorithmSites = await WixCMS.fetchWebsites('TestWebsitesAlgorithm');
      
      if (designerSites) {
        setTestWebsitesDesigner(designerSites);
        console.log('✅ Loaded Designer websites from Wix CMS:', designerSites.length);
      } else {
        setTestWebsitesDesigner(TEST_WEBSITES_DESIGNER_DEFAULT);
        console.log('ℹ️ Using default Designer websites (CMS not configured)');
      }
      
      if (algorithmSites) {
        setTestWebsitesAlgorithm(algorithmSites);
        console.log('✅ Loaded Algorithm websites from Wix CMS:', algorithmSites.length);
      } else {
        setTestWebsitesAlgorithm(TEST_WEBSITES_ALGORITHM_DEFAULT);
        console.log('ℹ️ Using default Algorithm websites (CMS not configured)');
      }
      
      setIsLoadingWebsites(false);
    };
    
    loadWebsitesFromCMS();
  }, []);

  const panelAvailableWidth = (containerWidth / 2) - 48;
  const needsScaling = previewWidth > panelAvailableWidth && panelAvailableWidth > 0;
  const scaleFactor = needsScaling ? panelAvailableWidth / previewWidth : 1;

  const devicePresets = { mobile: 390, tablet: 768, desktop: 1280 };

  const getWebsiteName = (website, list) => {
    // If Wix CMS is enabled, use the name from CMS (which is already customized)
    if (WixCMS.enabled) {
      return website.name;
    }
    // Otherwise, check for custom name in localStorage
    const key = `${list}_${website.id}`;
    return customNames[key] || website.name;
  };

  const saveCustomName = async (websiteId, listType, newName) => {
    const collectionName = listType === 'designer' ? 'TestWebsitesDesigner' : 'TestWebsitesAlgorithm';
    
    // Try to save to Wix CMS first
    if (WixCMS.enabled) {
      const success = await WixCMS.updateWebsite(collectionName, websiteId, { name: newName });
      if (success) {
        // Update local state
        if (listType === 'designer') {
          setTestWebsitesDesigner(prev => prev.map(site => 
            site.id === websiteId ? { ...site, name: newName } : site
          ));
        } else {
          setTestWebsitesAlgorithm(prev => prev.map(site => 
            site.id === websiteId ? { ...site, name: newName } : site
          ));
        }
        console.log('✅ Saved to Wix CMS');
        return;
      }
    }
    
    // Fallback to localStorage if CMS not available
    const key = `${listType}_${websiteId}`;
    const updated = { ...customNames, [key]: newName };
    setCustomNames(updated);
    localStorage.setItem('testWebsiteCustomNames', JSON.stringify(updated));
    console.log('ℹ️ Saved to localStorage');
  };

  const addNewWebsite = async () => {
    if (!newWebsiteName.trim() || !newWebsiteUrl.trim()) return;
    
    const collectionName = addWebsiteSide === 'designer' ? 'TestWebsitesDesigner' : 'TestWebsitesAlgorithm';
    const newSite = {
      name: newWebsiteName,
      url: newWebsiteUrl,
      order: addWebsiteSide === 'designer' ? testWebsitesDesigner.length + 1 : testWebsitesAlgorithm.length + 1
    };
    
    // Try to add to Wix CMS
    if (WixCMS.enabled) {
      const result = await WixCMS.addWebsite(collectionName, newSite);
      if (result) {
        if (addWebsiteSide === 'designer') {
          setTestWebsitesDesigner(prev => [...prev, result]);
        } else {
          setTestWebsitesAlgorithm(prev => [...prev, result]);
        }
        console.log('✅ Added to Wix CMS');
        setShowAddWebsiteModal(false);
        setNewWebsiteName('');
        setNewWebsiteUrl('');
        return;
      }
    }
    
    // Fallback to local state only
    const localSite = { ...newSite, id: `local-${Date.now()}` };
    if (addWebsiteSide === 'designer') {
      setTestWebsitesDesigner(prev => [...prev, localSite]);
    } else {
      setTestWebsitesAlgorithm(prev => [...prev, localSite]);
    }
    console.log('ℹ️ Added to local state');
    setShowAddWebsiteModal(false);
    setNewWebsiteName('');
    setNewWebsiteUrl('');
  };

  const deleteWebsite = async (websiteId, listType) => {
    if (!confirm('Are you sure you want to delete this website?')) return;
    
    const collectionName = listType === 'designer' ? 'TestWebsitesDesigner' : 'TestWebsitesAlgorithm';
    
    // Try to delete from Wix CMS
    if (WixCMS.enabled) {
      const success = await WixCMS.deleteWebsite(collectionName, websiteId);
      if (success) {
        if (listType === 'designer') {
          setTestWebsitesDesigner(prev => prev.filter(site => site.id !== websiteId));
        } else {
          setTestWebsitesAlgorithm(prev => prev.filter(site => site.id !== websiteId));
        }
        console.log('✅ Deleted from Wix CMS');
        return;
      }
    }
    
    // Fallback to local state
    if (listType === 'designer') {
      setTestWebsitesDesigner(prev => prev.filter(site => site.id !== websiteId));
    } else {
      setTestWebsitesAlgorithm(prev => prev.filter(site => site.id !== websiteId));
    }
    console.log('ℹ️ Deleted from local state');
  };

  const selectWebsiteFromGallery = (website, side) => {
    if (side === 'left') {
      setLeftUrl(website.url);
      setSelectedTestSiteLeft(website.id);
      setShowThumbnailGalleryLeft(false);
    } else {
      setRightUrl(website.url);
      setSelectedTestSiteRight(website.id);
      setShowThumbnailGalleryRight(false);
    }
  };

  // Function to find matched pairs between Designer and Algorithm sides
  const getMatchedPairs = () => {
    const pairs = [];
    const usedAlgoSites = new Set(); // Track which algo sites are already paired
    
    // Helper to extract core name from a website name
    const extractCoreName = (name) => {
      return name
        .toLowerCase()
        .trim()
        // Remove version indicators
        .replace(/\s*v\d+(\.\d+)?\s*/gi, '')
        .replace(/\s*version\s*\d+(\.\d+)?\s*/gi, '')
        // Remove common suffixes/prefixes
        .replace(/\s*(designer|design|algo|algorithm)\s*/gi, '')
        // Remove style descriptors
        .replace(/\s*(bold|clean|sleek|warm)\s*/gi, '')
        // Remove parenthetical content but keep the text before it for main comparison
        .replace(/\s*\([^)]*\)\s*/g, ' ')
        // Normalize spaces
        .replace(/\s+/g, ' ')
        .trim();
    };
    
    // Helper to get similarity score between two strings
    const getSimilarity = (str1, str2, originalStr1, originalStr2) => {
      if (str1 === str2) return 1.0;
      
      // Penalize if one has "Dr." or "Dr " and the other doesn't
      const hasDr1 = /\bdr\.?\s/i.test(originalStr1);
      const hasDr2 = /\bdr\.?\s/i.test(originalStr2);
      if (hasDr1 !== hasDr2) {
        // They both mention same person but one is doctor - reduce score
        return 0.4; // Below threshold
      }
      
      const longer = str1.length > str2.length ? str1 : str2;
      const shorter = str1.length > str2.length ? str2 : str1;
      
      if (longer.length === 0) return 1.0;
      
      // Check if one contains the other
      if (longer.includes(shorter)) {
        return shorter.length / longer.length;
      }
      
      // Check word-level matching
      const words1 = str1.split(' ').filter(w => w.length > 0);
      const words2 = str2.split(' ').filter(w => w.length > 0);
      const matchingWords = words1.filter(w => words2.includes(w)).length;
      const totalWords = Math.max(words1.length, words2.length);
      
      return matchingWords / totalWords;
    };
    
    testWebsitesDesigner.forEach(designerSite => {
      const designerName = getWebsiteName(designerSite, 'designer');
      const designerCore = extractCoreName(designerName);
      
      // Try to find the best matching algorithm site
      let bestMatch = null;
      let bestScore = 0;
      
      testWebsitesAlgorithm.forEach(algoSite => {
        // Skip if this algo site is already paired
        if (usedAlgoSites.has(algoSite.id)) return;
        
        const algoName = getWebsiteName(algoSite, 'algorithm');
        const algoCore = extractCoreName(algoName);
        
        // Special case for "My Site XXX" pattern
        if (/^my site\s*\d*$/i.test(designerCore) && /^my site\s*\d*$/i.test(algoCore)) {
          const score = 0.9; // High score for My Site pattern
          if (score > bestScore) {
            bestScore = score;
            bestMatch = algoSite;
          }
          return;
        }
        
        // Calculate similarity (pass original names for Dr. check)
        const score = getSimilarity(designerCore, algoCore, designerName, algoName);
        
        // We consider it a match if similarity is > 0.6 (60%)
        if (score > bestScore && score > 0.6) {
          bestScore = score;
          bestMatch = algoSite;
        }
      });
      
      if (bestMatch) {
        usedAlgoSites.add(bestMatch.id); // Mark as used
        pairs.push({
          id: `pair-${designerSite.id}-${bestMatch.id}`,
          name: getWebsiteName(designerSite, 'designer'),
          designerSite,
          algorithmSite: bestMatch
        });
      }
    });
    
    return pairs;
  };

  const matchedPairs = getMatchedPairs();

  // Helper function to check if a designer site has a match
  const hasAlgorithmMatch = (designerSiteId) => {
    return matchedPairs.some(pair => pair.designerSite.id === designerSiteId);
  };

  // Helper function to check if an algorithm site has a match
  const hasDesignerMatch = (algorithmSiteId) => {
    return matchedPairs.some(pair => pair.algorithmSite.id === algorithmSiteId);
  };

  const selectMatchedPair = (pairId) => {
    setSelectedMatchedPair(pairId);
    const pair = matchedPairs.find(p => p.id === pairId);
    if (pair) {
      setLeftUrl(pair.designerSite.url);
      setRightUrl(pair.algorithmSite.url);
      setSelectedTestSiteLeft(pair.designerSite.id);
      setSelectedTestSiteRight(pair.algorithmSite.id);
    }
  };

  const handleDevicePreset = (preset) => {
    setDevicePreset(preset);
    setPreviewWidth(devicePresets[preset]);
  };

  const handleSliderChange = (e) => {
    const value = parseInt(e.target.value);
    setPreviewWidth(value);
    if (value === 390) setDevicePreset('mobile');
    else if (value === 768) setDevicePreset('tablet');
    else if (value === 1280) setDevicePreset('desktop');
    else setDevicePreset(null);
  };

  const handleScroll = (source, e) => {
    if (!syncScroll || isScrolling.current) return;
    isScrolling.current = true;
    const scrollTop = e.target.scrollTop;
    const scrollPercent = scrollTop / (e.target.scrollHeight - e.target.clientHeight);
    if (source === 'left' && rightContainerRef.current) {
      rightContainerRef.current.scrollTop = scrollPercent * (rightContainerRef.current.scrollHeight - rightContainerRef.current.clientHeight);
    } else if (source === 'right' && leftContainerRef.current) {
      leftContainerRef.current.scrollTop = scrollPercent * (leftContainerRef.current.scrollHeight - leftContainerRef.current.clientHeight);
    }
    setTimeout(() => { isScrolling.current = false; }, 50);
  };

  const handleLassoStart = (side, e) => {
    if (!isAddingAnnotation) return;
    e.preventDefault();
    setIsDrawingLasso(true);
    setCurrentLassoSide(side);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top + e.currentTarget.scrollTop;
    setLassoPoints([{ x, y }]);
  };

  const handleLassoMove = (side, e) => {
    if (!isDrawingLasso || currentLassoSide !== side) return;
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top + e.currentTarget.scrollTop;
    setLassoPoints(prev => [...prev, { x, y }]);
  };

  const handleLassoEnd = (side, e) => {
    if (!isDrawingLasso || currentLassoSide !== side) return;
    e.preventDefault();
    
    if (lassoPoints.length < 3) {
      // Not enough points, cancel
      setIsDrawingLasso(false);
      setLassoPoints([]);
      setCurrentLassoSide(null);
      return;
    }
    
    // Calculate center point of lasso area
    const sumX = lassoPoints.reduce((sum, p) => sum + p.x, 0);
    const sumY = lassoPoints.reduce((sum, p) => sum + p.y, 0);
    const centerX = sumX / lassoPoints.length;
    const centerY = sumY / lassoPoints.length;
    
    // Convert to percentage for x (to handle responsive width)
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (centerX / rect.width) * 100;
    const y = centerY;
    
    // Create annotation at center of lasso with lasso frame data
    setPendingCommentPosition({ 
      x, 
      y, 
      lassoFrame: lassoPoints.map(p => ({ 
        x: (p.x / rect.width) * 100, 
        y: p.y 
      })) 
    });
    setPendingCommentSide(side);
    
    // Keep lasso visible until annotation is saved/canceled
    setIsDrawingLasso(false);
    // Don't clear lassoPoints yet - keep them for rendering
  };

  const handlePanelClick = (side, e) => {
    if (!isAddingAnnotation || isDrawingLasso) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = e.clientY - rect.top + e.currentTarget.scrollTop;
    setPendingCommentPosition({ x, y });
    setPendingCommentSide(side);
  };

  const saveComment = async () => {
    // Labels are mandatory, comment is optional
    if (pendingLabels.length === 0 || !pendingCommentPosition) return;
    
    const currentUrl = pendingCommentSide === 'left' ? leftUrl : rightUrl;
    const labelNames = pendingLabels.map(labelId => 
      LABEL_OPTIONS.find(l => l.id === labelId)?.label || labelId
    );
    
    const newComment = { 
      id: Date.now(), 
      side: pendingCommentSide, 
      x: pendingCommentPosition.x, 
      y: pendingCommentPosition.y,
      lassoFrame: pendingCommentPosition.lassoFrame || null,
      labels: [...pendingLabels], 
      text: newCommentText.trim(), 
      timestamp: new Date().toISOString(), 
      resolved: false,
      type: 'annotation',
      connectedTo: selectedAnnotations.length > 0 ? [...selectedAnnotations] : [],
      url: currentUrl,
      screenshotUrl: null // Will be populated by backend
    };
    
    // Add to local state immediately
    setComments(prev => [...prev, newComment]);
    
    // Send to backend for screenshot capture and storage
    try {
      const annotationData = {
        annotationId: newComment.id,
        websiteUrl: currentUrl,
        side: pendingCommentSide === 'left' ? 'Designer' : 'Algorithm',
        labels: labelNames,
        comment: newCommentText.trim(),
        timestamp: newComment.timestamp,
        lassoCoordinates: pendingCommentPosition.lassoFrame || null,
        pinPosition: { x: pendingCommentPosition.x, y: pendingCommentPosition.y },
        viewportWidth: previewWidth,
        scrollPosition: pendingCommentSide === 'left' ? 
          leftContainerRef.current?.scrollTop || 0 : 
          rightContainerRef.current?.scrollTop || 0
      };
      
      // Call backend to capture screenshot and save
      const response = await fetch(`${WixCMS.baseUrl}/save_annotation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(annotationData)
      });
      
      if (response.ok) {
        const result = await response.json();
        // Update comment with screenshot URL
        setComments(prev => prev.map(c => 
          c.id === newComment.id 
            ? { ...c, screenshotUrl: result.screenshotUrl, backofficeId: result.itemId }
            : c
        ));
        console.log('✅ Annotation saved to back office with screenshot');
      } else {
        console.warn('⚠️ Failed to save to back office, saved locally only');
      }
    } catch (error) {
      console.warn('⚠️ Could not connect to back office:', error);
    }
    
    // Clear form
    setNewCommentText('');
    setPendingLabels([]);
    setPendingCommentPosition(null);
    setPendingCommentSide(null);
    setIsAddingAnnotation(false);
    setSelectedAnnotations([]);
    setIsConnectMode(false);
    setLassoPoints([]);
    setCurrentLassoSide(null);
  };

  const cancelComment = () => {
    setNewCommentText('');
    setPendingLabels([]);
    setPendingCommentPosition(null);
    setPendingCommentSide(null);
    setIsAddingAnnotation(false);
    setSelectedAnnotations([]);
    setIsConnectMode(false);
    setLassoPoints([]); // Clear lasso
    setCurrentLassoSide(null);
  };

  const toggleAnnotationSelection = (id) => {
    setSelectedAnnotations(prev => 
      prev.includes(id) 
        ? prev.filter(aid => aid !== id)
        : [...prev, id]
    );
  };

  const startDragPopup = (commentId, e) => {
    e.stopPropagation();
    const initialX = e.clientX;
    const initialY = e.clientY;
    const currentPos = popupPositions[commentId] || { x: 0, y: 0 };
    
    const handleMouseMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - initialX;
      const deltaY = moveEvent.clientY - initialY;
      setPopupPositions(prev => ({
        ...prev,
        [commentId]: {
          x: currentPos.x + deltaX,
          y: currentPos.y + deltaY
        }
      }));
    };
    
    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      setDraggedPopup(null);
    };
    
    setDraggedPopup(commentId);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const toggleLabel = (labelId) => {
    setPendingLabels(prev => 
      prev.includes(labelId) 
        ? prev.filter(id => id !== labelId)
        : [...prev, labelId]
    );
  };

  const deleteComment = (id) => { setComments(prev => prev.filter(c => c.id !== id)); setActiveComment(null); };
  const toggleResolved = (id) => { setComments(prev => prev.map(c => c.id === id ? { ...c, resolved: !c.resolved } : c)); };

  const saveSession = () => {
    if (!sessionName.trim()) return;
    const session = { id: Date.now(), name: sessionName, leftUrl, rightUrl, previewWidth, comments, timestamp: new Date().toISOString() };
    const updatedSessions = [...savedSessions, session];
    setSavedSessions(updatedSessions);
    try { localStorage.setItem('abTestingSessions', JSON.stringify(updatedSessions)); } catch (e) {}
    setSessionName('');
    setShowSessionPanel(false);
  };

  const loadSession = (session) => {
    setLeftUrl(session.leftUrl);
    setRightUrl(session.rightUrl);
    setPreviewWidth(session.previewWidth || 390);
    setComments(session.comments || []);
    setShowSessionPanel(false);
  };

  const deleteSession = (id, e) => {
    e.stopPropagation();
    const updatedSessions = savedSessions.filter(s => s.id !== id);
    setSavedSessions(updatedSessions);
    try { localStorage.setItem('abTestingSessions', JSON.stringify(updatedSessions)); } catch (e) {}
  };

  const exportSession = () => {
    const session = { leftUrl, rightUrl, previewWidth, comments, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(session, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ab-test-session-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToCSV = () => {
    const headers = ['Serial Number', 'URL', 'Side', 'Position X', 'Position Y', 'Labels', 'Comment', 'Timestamp', 'Resolved'];
    const rows = comments.map((comment, index) => [
      index + 1,
      comment.side === 'left' ? leftUrl : rightUrl,
      comment.side === 'left' ? leftLabel : rightLabel,
      comment.x.toFixed(2),
      comment.y.toFixed(2),
      (comment.labels || []).map(labelId => {
        const label = LABEL_OPTIONS.find(l => l.id === labelId);
        return label ? label.label : labelId;
      }).join('; ') || 'None',
      (comment.text || '').replace(/"/g, '""'),
      new Date(comment.timestamp).toLocaleString(),
      comment.resolved ? 'Yes' : 'No'
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ab-test-annotations-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importFromJSON = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const session = JSON.parse(e.target.result);
        if (session.leftUrl) setLeftUrl(session.leftUrl);
        if (session.rightUrl) setRightUrl(session.rightUrl);
        if (session.previewWidth) setPreviewWidth(session.previewWidth);
        if (session.comments) setComments(session.comments);
        alert('Session imported successfully!');
      } catch (error) {
        alert('Error importing session: ' + error.message);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const renderCommentPin = (comment) => {
    const isActive = activeComment === comment.id;
    const commentIndex = comments.indexOf(comment) + 1;
    const pinColor = '#8B5CF6';
    const isSelected = selectedAnnotations.includes(comment.id);
    const isConnected = comment.connectedTo && comment.connectedTo.length > 0;
    const popupPos = popupPositions[comment.id] || { x: 0, y: 0 };
    
    return (
      <React.Fragment key={comment.id}>
        {/* Render lasso frame if it exists */}
        {comment.lassoFrame && comment.lassoFrame.length > 0 && (
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 8999 }}>
            <polygon
              points={comment.lassoFrame.map(p => `${p.x}%,${p.y}`).join(' ')}
              fill="rgba(59, 130, 246, 0.15)"
              stroke="#3B82F6"
              strokeWidth="2"
              strokeDasharray="8,4"
            />
          </svg>
        )}
        
        <div style={{ position: 'absolute', left: `${comment.x}%`, top: `${comment.y}px`, transform: 'translate(-50%, -50%)', zIndex: isActive ? 10000 : 9000 }}>
          <div 
            onClick={(e) => { 
              e.stopPropagation(); 
              if (isConnectMode) {
                toggleAnnotationSelection(comment.id);
              } else {
                setActiveComment(isActive ? null : comment.id); 
              }
            }} 
            style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}
          >
          <div style={{ 
            width: 26, 
            height: 26, 
            borderRadius: '50% 50% 50% 0', 
            backgroundColor: comment.resolved ? secondaryTextColor : pinColor, 
            transform: isActive ? 'rotate(-45deg) scale(1.1)' : 'rotate(-45deg)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            boxShadow: isActive ? '0 4px 12px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.2)', 
            transition: 'transform 200ms ease-out, box-shadow 200ms ease-out',
            border: isSelected ? '3px solid #3B82F6' : isConnected ? '2px solid #10B981' : 'none'
          }}>
            <span style={{ transform: 'rotate(45deg)', fontSize: 11, fontWeight: 500, color: '#fff' }}>{commentIndex}</span>
          </div>
          {isConnected && (
            <div style={{ position: 'absolute', top: -8, right: -8, width: 16, height: 16, backgroundColor: '#10B981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid white' }}>
              <Icons.GitBranch size={10} color="white" sw={2} />
            </div>
          )}
        </div>
        {isActive && (
          <div 
            style={{ 
              position: 'fixed',
              left: `calc(${comment.x}% + ${popupPos.x}px)`,
              top: `calc(${comment.y}px + ${popupPos.y}px)`,
              backgroundColor: panelBackgroundColor, 
              borderRadius: 12, 
              boxShadow: '0 4px 24px rgba(0,0,0,0.25)', 
              border: `2px solid ${pinColor}`, 
              padding: 0,
              minWidth: 280, 
              maxWidth: 400, 
              zIndex: 10001,
              cursor: draggedPopup === comment.id ? 'grabbing' : 'default'
            }}
          >
            <div 
              onMouseDown={(e) => startDragPopup(comment.id, e)}
              style={{ 
                padding: '10px 14px', 
                backgroundColor: `${pinColor}10`, 
                borderTopLeftRadius: 12, 
                borderTopRightRadius: 12,
                cursor: 'grab',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: `1px solid ${borderColor}`
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Icons.Move size={14} color={pinColor} />
                <span style={{ fontSize: fontSize - 1, fontWeight: 600, color: pinColor }}>Annotation #{commentIndex}</span>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); setActiveComment(null); }}
                style={{ 
                  width: 24, 
                  height: 24, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  borderRadius: 4,
                  color: secondaryTextColor
                }}
              >
                <Icons.X size={16} />
              </button>
            </div>
            <div style={{ padding: 14 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <Icons.Tag size={14} color="#8B5CF6" />
                  <span style={{ fontSize: fontSize - 1, fontWeight: 500, color: '#8B5CF6' }}>Labels</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: comment.text ? 12 : 0 }}>
                  {(comment.labels || []).map(labelId => {
                    const label = LABEL_OPTIONS.find(l => l.id === labelId);
                    return label ? (
                      <div key={labelId} style={{ padding: '6px 10px', backgroundColor: `${label.color}10`, border: `1px solid ${label.color}40`, borderRadius: 6, fontSize: fontSize - 1, color: label.color, fontWeight: 500 }}>
                        {label.label}
                      </div>
                    ) : null;
                  })}
                </div>
                {comment.text && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${borderColor}` }}>
                      <Icons.MessageSquare size={14} color={secondaryTextColor} />
                      <span style={{ fontSize: fontSize - 1, fontWeight: 500, color: secondaryTextColor }}>Comment</span>
                    </div>
                    <p style={{ margin: 0, fontSize, color: primaryTextColor, lineHeight: 1.6, wordBreak: 'break-word' }}>{comment.text}</p>
                  </div>
                )}
                {comment.connectedTo && comment.connectedTo.length > 0 && (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${borderColor}` }}>
                      <Icons.GitBranch size={14} color="#10B981" />
                      <span style={{ fontSize: fontSize - 1, fontWeight: 500, color: '#10B981' }}>Connected Issues</span>
                    </div>
                    <div style={{ fontSize: fontSize - 1, color: secondaryTextColor }}>
                      {comment.connectedTo.map(cid => {
                        const connectedComment = comments.find(c => c.id === cid);
                        if (!connectedComment) return null;
                        const cIndex = comments.indexOf(connectedComment) + 1;
                        return (
                          <div key={cid} style={{ padding: '4px 8px', backgroundColor: '#10B98110', border: '1px solid #10B98140', borderRadius: 4, marginBottom: 4 }}>
                            → Annotation #{cIndex}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
              <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: fontSize - 2, color: secondaryTextColor, display: 'flex', alignItems: 'center', gap: 4 }}><Icons.Clock size={12} />{new Date(comment.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => toggleResolved(comment.id)} style={{ padding: '5px 10px', fontSize: fontSize - 1, backgroundColor: comment.resolved ? '#10B981' : 'transparent', color: comment.resolved ? '#fff' : secondaryTextColor, border: `1px solid ${comment.resolved ? '#10B981' : borderColor}`, borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}><Icons.Check size={12} />{comment.resolved ? 'Done' : 'Resolve'}</button>
                  <button onClick={() => deleteComment(comment.id)} style={{ padding: '5px 10px', fontSize: fontSize - 1, backgroundColor: 'transparent', color: '#EF4444', border: '1px solid #FECACA', borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}><Icons.Trash2 size={12} /></button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      </React.Fragment>
    );
  };

  const renderPendingComment = () => {
    if (!pendingCommentPosition) return null;
    const pinColor = '#8B5CF6';
    return (
      <div onClick={e => e.stopPropagation()} style={{ position: 'fixed', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 10001, maxHeight: '80vh', overflow: 'auto' }}>
        <div style={{ backgroundColor: panelBackgroundColor, borderRadius: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.25)', border: `2px solid ${pinColor}`, padding: 14, width: 360 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, paddingBottom: 12, borderBottom: `1px solid ${borderColor}` }}>
            <div style={{ width: 26, height: 26, borderRadius: '50% 50% 50% 0', backgroundColor: pinColor, transform: 'rotate(-45deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
              <span style={{ transform: 'rotate(45deg)' }}><Icons.Plus size={14} color="white" /></span>
            </div>
            <span style={{ fontSize: fontSize + 1, fontWeight: 600 }}>New Annotation</span>
          </div>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <Icons.Tag size={16} color="#8B5CF6" />
              <span style={{ fontSize, fontWeight: 500 }}>Select Labels</span>
              <span style={{ fontSize: fontSize - 2, color: '#EF4444', marginLeft: 'auto' }}>*Required</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {LABEL_OPTIONS.map(label => (
                <label key={label.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 8, borderRadius: 6, border: `1px solid ${borderColor}`, cursor: 'pointer', backgroundColor: pendingLabels.includes(label.id) ? `${label.color}10` : 'transparent' }}>
                  <input 
                    type="checkbox" 
                    checked={pendingLabels.includes(label.id)}
                    onChange={() => toggleLabel(label.id)}
                    style={{ width: 16, height: 16, accentColor: label.color, cursor: 'pointer' }}
                  />
                  <span style={{ flex: 1, fontSize: fontSize - 1, color: primaryTextColor }}>{label.label}</span>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: label.color }} />
                </label>
              ))}
            </div>
          </div>
          
          {comments.filter(c => c.side === pendingCommentSide).length > 0 && (
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${borderColor}` }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Icons.GitBranch size={14} color="#10B981" />
                  <span style={{ fontSize: fontSize - 1, fontWeight: 500, color: '#10B981' }}>Connect to Existing</span>
                </div>
                <button 
                  onClick={() => setIsConnectMode(!isConnectMode)}
                  style={{ 
                    padding: '4px 8px', 
                    fontSize: fontSize - 2, 
                    backgroundColor: isConnectMode ? '#3B82F6' : 'transparent', 
                    color: isConnectMode ? '#fff' : '#3B82F6',
                    border: `1px solid #3B82F6`, 
                    borderRadius: 4, 
                    cursor: 'pointer' 
                  }}
                >
                  {isConnectMode ? 'Done' : 'Select'}
                </button>
              </div>
              {isConnectMode && (
                <div style={{ fontSize: fontSize - 2, color: secondaryTextColor, marginBottom: 8, padding: 8, backgroundColor: '#3B82F610', borderRadius: 6 }}>
                  Click on pins in the preview to connect multiple related issues
                </div>
              )}
              {selectedAnnotations.length > 0 && (
                <div style={{ fontSize: fontSize - 1, color: secondaryTextColor }}>
                  <div style={{ fontWeight: 500, marginBottom: 4 }}>Selected ({selectedAnnotations.length}):</div>
                  {selectedAnnotations.map(cid => {
                    const connectedComment = comments.find(c => c.id === cid);
                    if (!connectedComment) return null;
                    const cIndex = comments.indexOf(connectedComment) + 1;
                    return (
                      <div key={cid} style={{ padding: '4px 8px', backgroundColor: '#3B82F610', border: '1px solid #3B82F640', borderRadius: 4, marginBottom: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span>Annotation #{cIndex}</span>
                        <button 
                          onClick={() => toggleAnnotationSelection(cid)}
                          style={{ 
                            padding: 2, 
                            backgroundColor: 'transparent', 
                            border: 'none', 
                            cursor: 'pointer',
                            color: '#EF4444'
                          }}
                        >
                          <Icons.X size={12} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${borderColor}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <Icons.MessageSquare size={14} color={secondaryTextColor} />
              <span style={{ fontSize: fontSize - 1, fontWeight: 500, color: secondaryTextColor }}>Comment</span>
              <span style={{ fontSize: fontSize - 2, color: secondaryTextColor }}>Optional</span>
            </div>
            <textarea value={newCommentText} onChange={e => setNewCommentText(e.target.value)} placeholder="Add additional notes..." style={{ width: '100%', minHeight: 60, padding: 10, fontSize, fontFamily, color: primaryTextColor, backgroundColor, border: `1px solid ${borderColor}`, borderRadius: 8, resize: 'vertical', outline: 'none', boxSizing: 'border-box' }} />
          </div>
          
          <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button onClick={cancelComment} style={{ padding: '8px 16px', fontSize, fontWeight: 500, backgroundColor: 'transparent', color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 8, cursor: 'pointer' }}>Cancel</button>
            <button onClick={saveComment} disabled={pendingLabels.length === 0} style={{ padding: '8px 16px', fontSize, fontWeight: 500, backgroundColor: pendingLabels.length > 0 ? pinColor : borderColor, color: '#fff', border: 'none', borderRadius: 8, cursor: pendingLabels.length > 0 ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Icons.Check size={16} />
              Save Annotation
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderPanel = (side, url, setUrl, accent, label) => {
    const isLeft = side === 'left';
    const containerRef = isLeft ? leftContainerRef : rightContainerRef;

    // Per-panel preview width: left = desktop, right = mobile (driven by slider/presets)
    const panelWidth = isLeft ? desktopPreviewWidth : previewWidth;
    const panelNeedsScaling = panelWidth > panelAvailableWidth && panelAvailableWidth > 0;
    const panelScaleFactor = panelNeedsScaling ? panelAvailableWidth / panelWidth : 1;
    const SideIcon = isLeft ? Icons.Monitor : Icons.Smartphone;

    // Filter comments based on selected label
    const filteredComments = selectedLabelFilter
      ? comments.filter(c => c.side === side && c.labels && c.labels.includes(selectedLabelFilter))
      : comments.filter(c => c.side === side);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, borderRight: isLeft ? `1px solid ${borderColor}` : 'none' }}>
        <div style={{ padding: '12px 20px', backgroundColor: panelBackgroundColor, borderBottom: `1px solid ${borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: accent }} />
            <SideIcon size={16} />
            <span style={{ fontWeight: 500, fontSize: fontSize + 1 }}>{label}</span>
            <span style={{ fontSize: fontSize - 2, color: secondaryTextColor, padding: '2px 8px', backgroundColor, borderRadius: 6 }}>{panelWidth}px</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {(() => {
              const sideKey = isLeft ? 'desktop' : 'mobile';
              const override = selectedTemplate ? (stickyChecks[selectedTemplate]?.[sideKey] ?? null) : null;
              const scan = selectedTemplate ? scanMarkFor(selectedTemplate, sideKey) : null;
              const eff = override === 'yes' || override === 'no' ? override : scan; // 'yes' | 'no' | null
              const isOverride = override === 'yes' || override === 'no';
              const isFromScan = !isOverride && (scan === 'yes' || scan === 'no');
              const disabled = !selectedTemplate;
              // Filled green/red when overridden; outlined (white bg, colored border) when value comes from scan
              const yesFill = '#10B981', noFill = '#EF4444';
              const baseColor = eff === 'yes' ? yesFill : eff === 'no' ? noFill : null;
              const bg = isOverride ? baseColor : panelBackgroundColor;
              const fg = isOverride ? '#fff' : (baseColor || secondaryTextColor);
              const bd = baseColor || borderColor;
              const labelText = eff === 'yes' ? 'Sticky: YES' : eff === 'no' ? 'Sticky: NO' : 'Sticky: ?';
              const sourceLabel = isOverride ? 'override' : (isFromScan ? 'auto-scan' : 'no data');
              const title = disabled
                ? 'Select a template first'
                : `Source: ${sourceLabel}. Click to cycle override: scan → YES → NO → scan`;
              return (
                <button
                  onClick={() => cycleStickyCheck(selectedTemplate, sideKey)}
                  disabled={disabled}
                  title={title}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', fontSize: fontSize - 1, fontWeight: 600, color: fg, backgroundColor: bg, border: `1.5px ${isFromScan ? 'dashed' : 'solid'} ${bd}`, borderRadius: 999, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1, transition: 'all 120ms ease' }}
                >
                  {eff === 'yes' && <Icons.Check size={14} />}
                  {eff === 'no' && <Icons.X size={14} />}
                  {!eff && <span style={{ width: 14, textAlign: 'center', fontWeight: 700 }}>?</span>}
                  <span>{labelText}</span>
                  {isFromScan && <span style={{ fontSize: fontSize - 3, fontWeight: 500, opacity: 0.65, marginLeft: 2 }}>· auto</span>}
                </button>
              );
            })()}
            {panelNeedsScaling && <span style={{ fontSize: fontSize - 2, color: secondaryTextColor, display: 'flex', alignItems: 'center', gap: 4 }}><Icons.Minimize2 size={12} />{Math.round(panelScaleFactor * 100)}%</span>}
          </div>
        </div>
        <div
          ref={containerRef}
          onMouseDown={(e) => handleLassoStart(side, e)}
          onMouseMove={(e) => handleLassoMove(side, e)}
          onMouseUp={(e) => handleLassoEnd(side, e)}
          onMouseLeave={(e) => {
            if (isDrawingLasso && currentLassoSide === side) {
              handleLassoEnd(side, e);
            }
          }}
          onClick={(e) => handlePanelClick(side, e)}
          onScroll={(e) => handleScroll(side, e)}
          style={{
            flex: 1,
            overflow: 'auto',
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            padding: 20,
            backgroundColor,
            cursor: isAddingAnnotation ? 'crosshair' : 'default',
            userSelect: isAddingAnnotation ? 'none' : 'auto'
          }}
        >
          <div style={{ width: panelWidth, minHeight: 800, backgroundColor: panelBackgroundColor, borderRadius: 16, boxShadow: '0 2px 24px rgba(0,0,0,0.06)', overflow: 'hidden', position: 'relative', transform: panelNeedsScaling ? `scale(${panelScaleFactor})` : 'none', transformOrigin: 'top center', flexShrink: 0 }}>
            {/* Template name overlay - shown on top of the preview when a template is selected or URL is loaded */}
            {url && selectedTemplateName && (
              <div style={{ position: 'absolute', top: 12, left: 12, right: 12, zIndex: 10, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', backgroundColor: 'rgba(24, 24, 27, 0.85)', color: '#fff', borderRadius: 999, fontSize: fontSize - 1, fontWeight: 600, boxShadow: '0 4px 12px rgba(0,0,0,0.15)', backdropFilter: 'blur(8px)' }}>
                  <SideIcon size={14} />
                  <span>{selectedTemplateName}</span>
                  <span style={{ opacity: 0.6, fontWeight: 400 }}>· {isLeft ? 'Desktop' : 'Mobile'}</span>
                </div>
              </div>
            )}
            {url ? <iframe src={url} style={{ width: '100%', height: 800, border: 'none', pointerEvents: isAddingAnnotation ? 'none' : 'auto' }} title={`${label} Preview`} /> : (
              <div style={{ height: 800, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: secondaryTextColor, gap: 16 }}>
                <div style={{ width: 64, height: 64, borderRadius: 16, backgroundColor: `${accent}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent }}><SideIcon size={28} /></div>
                <div style={{ textAlign: 'center' }}><p style={{ margin: 0, fontWeight: 500, color: primaryTextColor, marginBottom: 4 }}>{label} Preview</p><p style={{ margin: 0, fontSize: fontSize - 1 }}>Pick a Wix template above to load it</p></div>
              </div>
            )}
          </div>
          
          {/* Lasso drawing overlay */}
          {isDrawingLasso && currentLassoSide === side && lassoPoints.length > 0 && (
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9999 }}>
              <polygon
                points={lassoPoints.map(p => `${p.x},${p.y}`).join(' ')}
                fill="rgba(59, 130, 246, 0.25)"
                stroke="#3B82F6"
                strokeWidth="3"
                strokeDasharray="8,4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animation: 'dash 20s linear infinite' }}
              />
              {lassoPoints.map((point, i) => (
                <circle
                  key={i}
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  fill="#3B82F6"
                  stroke="#fff"
                  strokeWidth="1.5"
                />
              ))}
            </svg>
          )}
          
          {/* Pending lasso frame (after drawing, before saving) */}
          {!isDrawingLasso && pendingCommentSide === side && pendingCommentPosition?.lassoFrame && (
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 8999 }}>
              <polygon
                points={pendingCommentPosition.lassoFrame.map(p => `${p.x}%,${p.y}`).join(' ')}
                fill="rgba(59, 130, 246, 0.20)"
                stroke="#3B82F6"
                strokeWidth="3"
                strokeDasharray="8,4"
              />
            </svg>
          )}
          
          {filteredComments.map(comment => renderCommentPin(comment))}
          {pendingCommentSide === side && renderPendingComment()}
        </div>
      </div>
    );
  };

  return (
    <div className="ab-testing-comparator" style={{ minHeight: '100vh', backgroundColor, fontFamily, fontSize, color: primaryTextColor, display: 'flex', flexDirection: 'column' }}>
      <style>{`
        @keyframes slideIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .url-input:focus { border-color: ${accentColor} !important; box-shadow: 0 0 0 3px ${accentColor}10 !important; }
        .toolbar-btn { transition: all 150ms ease; }
        .toolbar-btn:hover { background-color: ${borderColor} !important; }
        .toolbar-btn.active { background-color: ${accentColor} !important; color: #fff !important; }
        .device-btn { transition: all 150ms ease; }
        .device-btn.active { background-color: ${accentColor} !important; color: #fff !important; }
        .session-item { transition: all 150ms ease; }
        .session-item:hover { background-color: ${backgroundColor} !important; }
        input[type="range"] { -webkit-appearance: none; height: 4px; background: ${borderColor}; border-radius: 2px; outline: none; }
        input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; background: ${accentColor}; border-radius: 50%; cursor: pointer; box-shadow: 0 1px 4px rgba(0,0,0,0.2); }
        input[type="range"]::-moz-range-thumb { width: 16px; height: 16px; background: ${accentColor}; border-radius: 50%; cursor: pointer; border: none; }
        @keyframes dash { to { stroke-dashoffset: -100; } }
      `}</style>

      <header style={{ backgroundColor: panelBackgroundColor, borderBottom: `1px solid ${borderColor}`, position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: accentColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><Icons.Layers size={24} /></div>
            <span style={{ fontSize: fontSize + 3, fontWeight: 500, letterSpacing: '-0.02em' }}>A/B Comparator</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1, maxWidth: 600, justifyContent: 'center' }}>
            <div style={{ display: 'flex', gap: 4, backgroundColor, padding: 4, borderRadius: 14 }}>
              {[{ key: 'mobile', icon: Icons.Smartphone }, { key: 'tablet', icon: Icons.Tablet }, { key: 'desktop', icon: Icons.Monitor }].map(({ key, icon: Icon }) => (
                <button key={key} className={`device-btn ${devicePreset === key ? 'active' : ''}`} onClick={() => handleDevicePreset(key)} style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: devicePreset === key ? accentColor : 'transparent', color: devicePreset === key ? '#fff' : secondaryTextColor, border: 'none', borderRadius: 10, cursor: 'pointer' }}><Icon size={22} /></button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
              <span style={{ fontSize: fontSize - 1, color: secondaryTextColor, minWidth: 32 }}>{minWidth}</span>
              <input type="range" min={minWidth} max={maxWidth} value={previewWidth} onChange={handleSliderChange} style={{ flex: 1 }} />
              <span style={{ fontSize: fontSize - 1, color: secondaryTextColor, minWidth: 32 }}>{maxWidth}</span>
              <div style={{ minWidth: 70, padding: '4px 10px', backgroundColor, borderRadius: 6, fontSize, fontWeight: 500, textAlign: 'center' }}>{previewWidth}px</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button className={`toolbar-btn ${showUrlInputs ? 'active' : ''}`} onClick={() => setShowUrlInputs(!showUrlInputs)} style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: showUrlInputs ? accentColor : panelBackgroundColor, color: showUrlInputs ? '#fff' : secondaryTextColor, border: `1px solid ${showUrlInputs ? accentColor : borderColor}`, borderRadius: 12, cursor: 'pointer' }} title="Toggle URL inputs"><Icons.Globe size={22} /></button>
            <button className={`toolbar-btn ${syncScroll ? 'active' : ''}`} onClick={() => setSyncScroll(!syncScroll)} style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: syncScroll ? accentColor : panelBackgroundColor, color: syncScroll ? '#fff' : secondaryTextColor, border: `1px solid ${syncScroll ? accentColor : borderColor}`, borderRadius: 12, cursor: 'pointer' }} title={syncScroll ? 'Disable sync scroll' : 'Enable sync scroll'}>{syncScroll ? <Icons.Link size={22} /> : <Icons.Unlink size={22} />}</button>
            <button className={`toolbar-btn ${isAddingAnnotation ? 'active' : ''}`} onClick={() => setIsAddingAnnotation(!isAddingAnnotation)} style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: isAddingAnnotation ? '#8B5CF6' : panelBackgroundColor, color: isAddingAnnotation ? '#fff' : secondaryTextColor, border: `1px solid ${isAddingAnnotation ? '#8B5CF6' : borderColor}`, borderRadius: 12, cursor: 'pointer' }} title="Add annotation (labels + optional comment)"><Icons.Tag size={22} /></button>
            <button className={`toolbar-btn ${showGroupingPanel ? 'active' : ''}`} onClick={() => setShowGroupingPanel(!showGroupingPanel)} style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: showGroupingPanel ? accentColor : panelBackgroundColor, color: showGroupingPanel ? '#fff' : secondaryTextColor, border: `1px solid ${showGroupingPanel ? accentColor : borderColor}`, borderRadius: 12, cursor: 'pointer' }} title="Group by labels"><Icons.Layers size={22} /></button>
            <button className={`toolbar-btn ${showWebsiteManager ? 'active' : ''}`} onClick={() => setShowWebsiteManager(!showWebsiteManager)} style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: showWebsiteManager ? accentColor : panelBackgroundColor, color: showWebsiteManager ? '#fff' : secondaryTextColor, border: `1px solid ${showWebsiteManager ? accentColor : borderColor}`, borderRadius: 12, cursor: 'pointer' }} title="Manage test websites"><Icons.Settings size={22} /></button>
            <button className="toolbar-btn" onClick={() => setShowSessionPanel(!showSessionPanel)} style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: showSessionPanel ? accentColor : panelBackgroundColor, color: showSessionPanel ? '#fff' : secondaryTextColor, border: `1px solid ${showSessionPanel ? accentColor : borderColor}`, borderRadius: 12, cursor: 'pointer' }} title="Sessions"><Icons.Save size={22} /></button>
            <button className="toolbar-btn" onClick={exportToCSV} style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: panelBackgroundColor, color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 12, cursor: 'pointer' }} title="Export annotations to CSV"><Icons.FileText size={22} /></button>
            <button className="toolbar-btn" onClick={exportStickyChecksCSV} style={{ position: 'relative', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: panelBackgroundColor, color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 12, cursor: 'pointer' }} title={`Export sticky marks CSV · Desktop YES: ${stickyCheckStats.dYes}/${stickyCheckStats.total} · Mobile YES: ${stickyCheckStats.mYes}/${stickyCheckStats.total} · Both: ${stickyCheckStats.both} · Overrides: ${stickyCheckStats.overridden}`}>
              <Icons.Check size={22} />
              {stickyCheckStats.overridden > 0 && (
                <span style={{ position: 'absolute', top: -6, right: -6, minWidth: 20, height: 20, padding: '0 6px', borderRadius: 999, backgroundColor: '#8B5CF6', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} title="Manual overrides on top of scan baseline">{stickyCheckStats.overridden}</span>
              )}
            </button>
            <button className="toolbar-btn" onClick={exportSession} style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: panelBackgroundColor, color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 12, cursor: 'pointer' }} title="Export session (JSON)"><Icons.Download size={22} /></button>
            <button className="toolbar-btn" onClick={() => fileInputRef.current?.click()} style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: panelBackgroundColor, color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 12, cursor: 'pointer' }} title="Import session (JSON)"><Icons.Upload size={22} /></button>
            <input ref={fileInputRef} type="file" accept=".json" onChange={importFromJSON} style={{ display: 'none' }} />
          </div>
        </div>

        {showUrlInputs && (
          <div style={{ padding: '12px 20px', borderTop: `1px solid ${borderColor}` }}>
            {/* Unified Template Picker — sets both panels to the same template */}
            <div style={{ marginBottom: 12, paddingBottom: 12, borderBottom: `1px solid ${borderColor}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Icons.Layers size={18} color={accentColor} />
                <span style={{ fontSize: fontSize, color: primaryTextColor, fontWeight: 600, minWidth: 'fit-content' }}>Wix Template:</span>
                <select
                  value={selectedTemplate}
                  onChange={(e) => {
                    const tplId = e.target.value;
                    setSelectedTemplate(tplId);
                    if (!tplId) {
                      setLeftUrl('');
                      setRightUrl('');
                      setSelectedTemplateName('');
                      setSelectedTestSiteLeft('');
                      setSelectedTestSiteRight('');
                      return;
                    }
                    const tpl = WIX_TEMPLATES.find(t => t.id === tplId);
                    if (tpl) {
                      setLeftUrl(tpl.url);
                      setRightUrl(tpl.url);
                      setSelectedTemplateName(tpl.name);
                      setSelectedTestSiteLeft(tpl.id);
                      setSelectedTestSiteRight(tpl.id);
                    }
                  }}
                  style={{
                    flex: 1,
                    padding: '10px 14px',
                    fontSize: fontSize + 1,
                    fontFamily,
                    color: primaryTextColor,
                    backgroundColor: panelBackgroundColor,
                    border: `2px solid ${accentColor}`,
                    borderRadius: 10,
                    outline: 'none',
                    cursor: 'pointer',
                    fontWeight: 500
                  }}
                >
                  <option value="">Choose a template to compare desktop ↔ mobile...   (🟢 sticky · ⚪ no sticky · ❓ unknown · ★ override)</option>
                  {WIX_TEMPLATES.map(tpl => (
                    <option key={tpl.id} value={tpl.id}>{stickyPrefix(tpl.id)} {tpl.name}</option>
                  ))}
                </select>
                <span style={{ fontSize: fontSize - 1, color: accentColor, fontWeight: 700, padding: '6px 12px', backgroundColor: `${accentColor}15`, borderRadius: 8, whiteSpace: 'nowrap' }}>
                  {WIX_TEMPLATES.length} templates
                </span>
                <span style={{ fontSize: fontSize - 2, color: secondaryTextColor, fontWeight: 500, padding: '4px 10px', backgroundColor, borderRadius: 8, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 6 }} title="Auto-detected sticky box-containers (scan baseline). Click chips to override.">
                  <Icons.Monitor size={11} /> {stickyCheckStats.dYes}
                  <span style={{ opacity: 0.45 }}>/</span>
                  <Icons.Smartphone size={11} /> {stickyCheckStats.mYes}
                  <span style={{ opacity: 0.55, marginLeft: 4 }}>· both {stickyCheckStats.both}</span>
                  {stickyCheckStats.overridden > 0 && <span style={{ color: '#8B5CF6', fontWeight: 700, marginLeft: 4 }}>· {stickyCheckStats.overridden} overrides</span>}
                </span>
              </div>
              {selectedTemplateName && (() => {
                const dEff = effectiveMark(selectedTemplate, 'desktop');
                const mEff = effectiveMark(selectedTemplate, 'mobile');
                const dOv = stickyChecks[selectedTemplate]?.desktop;
                const mOv = stickyChecks[selectedTemplate]?.mobile;
                const dIsOv = dOv === 'yes' || dOv === 'no';
                const mIsOv = mOv === 'yes' || mOv === 'no';
                const dot = (v, isOv) => v === 'yes' ? (isOv ? '✓ YES' : '✓ yes (auto)') : v === 'no' ? (isOv ? '✗ NO' : '✗ no (auto)') : '? unknown';
                const color = (v) => v === 'yes' ? '#10B981' : v === 'no' ? '#EF4444' : secondaryTextColor;
                return (
                  <div style={{ marginTop: 8, paddingLeft: 28, fontSize: fontSize - 1, color: secondaryTextColor, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icons.Monitor size={12} /> Desktop ({desktopPreviewWidth}px): <strong style={{ color: color(dEff), fontWeight: 700 }}>{dot(dEff, dIsOv)}</strong></span>
                    <span style={{ opacity: 0.5 }}>·</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icons.Smartphone size={12} /> Mobile ({previewWidth}px): <strong style={{ color: color(mEff), fontWeight: 700 }}>{dot(mEff, mIsOv)}</strong></span>
                  </div>
                );
              })()}
            </div>

            {/* Matched Pairs Dropdown */}
            {matchedPairs.length > 0 && (
              <div style={{ marginBottom: 12, paddingBottom: 12, borderBottom: `1px solid ${borderColor}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingLeft: 18 }}>
                  <Icons.GitBranch size={16} color={accentColor} />
                  <span style={{ fontSize: fontSize - 1, color: secondaryTextColor, fontWeight: 500, minWidth: 'fit-content' }}>Compare Matched Pairs:</span>
                  <select 
                    value={selectedMatchedPair} 
                    onChange={(e) => selectMatchedPair(e.target.value)}
                    style={{ 
                      flex: 1, 
                      padding: '8px 12px', 
                      fontSize: fontSize, 
                      fontFamily, 
                      color: primaryTextColor, 
                      backgroundColor: panelBackgroundColor, 
                      border: `2px solid ${accentColor}`, 
                      borderRadius: 10, 
                      outline: 'none',
                      cursor: 'pointer',
                      fontWeight: 500
                    }}
                  >
                    <option value="">Select a matched pair...</option>
                    {matchedPairs.map(pair => (
                      <option key={pair.id} value={pair.id}>
                        {pair.name} (Designer ↔ Algorithm)
                      </option>
                    ))}
                  </select>
                  <span style={{ fontSize: fontSize - 2, color: accentColor, fontWeight: 700, padding: '6px 12px', backgroundColor: `${accentColor}15`, borderRadius: 8, whiteSpace: 'nowrap' }}>
                    {matchedPairs.length} matched
                  </span>
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: designerAccentColor, flexShrink: 0 }} />
                <input type="url" className="url-input" value={leftUrl} onChange={e => { setLeftUrl(e.target.value); setSelectedTestSiteLeft(''); setSelectedTemplate(''); }} placeholder={`Enter ${leftLabel} URL...`} style={{ flex: 1, padding: '9px 14px', fontSize, fontFamily, color: primaryTextColor, backgroundColor: panelBackgroundColor, border: `1px solid ${borderColor}`, borderRadius: 10, outline: 'none', transition: 'all 150ms ease' }} />
                <button onClick={() => setShowThumbnailGalleryLeft(true)} style={{ padding: '9px 12px', backgroundColor: panelBackgroundColor, border: `1px solid ${borderColor}`, borderRadius: 10, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: designerAccentColor, fontWeight: 500, fontSize: fontSize - 1 }} title="Browse gallery"><Icons.Layers size={16} /></button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: algorithmAccentColor, flexShrink: 0 }} />
                <input type="url" className="url-input" value={rightUrl} onChange={e => { setRightUrl(e.target.value); setSelectedTestSiteRight(''); setSelectedTemplate(''); }} placeholder={`Enter ${rightLabel} URL...`} style={{ flex: 1, padding: '9px 14px', fontSize, fontFamily, color: primaryTextColor, backgroundColor: panelBackgroundColor, border: `1px solid ${borderColor}`, borderRadius: 10, outline: 'none', transition: 'all 150ms ease' }} />
                <button onClick={() => setShowThumbnailGalleryRight(true)} style={{ padding: '9px 12px', backgroundColor: panelBackgroundColor, border: `1px solid ${borderColor}`, borderRadius: 10, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: algorithmAccentColor, fontWeight: 500, fontSize: fontSize - 1 }} title="Browse gallery"><Icons.Layers size={16} /></button>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingLeft: 18 }}>
                <Icons.Monitor size={14} color={designerAccentColor} />
                <span style={{ fontSize: fontSize - 1, color: secondaryTextColor, fontWeight: 500, minWidth: 'fit-content' }}>Desktop only:</span>
                <select
                  value={selectedTestSiteLeft}
                  onChange={(e) => {
                    setSelectedTestSiteLeft(e.target.value);
                    const site = testWebsitesDesigner.find(s => s.id === e.target.value);
                    if (site) {
                      setLeftUrl(site.url);
                      setSelectedTemplateName(site.name);
                    }
                  }}
                  style={{ 
                    flex: 1, 
                    padding: '6px 10px', 
                    fontSize: fontSize - 1, 
                    fontFamily, 
                    color: primaryTextColor, 
                    backgroundColor: panelBackgroundColor, 
                    border: `1px solid ${borderColor}`, 
                    borderRadius: 8, 
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="">Select test site...</option>
                  {testWebsitesDesigner.map(site => {
                    return (
                      <option key={site.id} value={site.id}>
                        {stickyPrefix(site.id)} {getWebsiteName(site, 'designer')}
                      </option>
                    );
                  })}
                </select>
                <span style={{ fontSize: fontSize - 2, color: designerAccentColor, fontWeight: 600, padding: '4px 8px', backgroundColor: `${designerAccentColor}15`, borderRadius: 6, whiteSpace: 'nowrap' }}>
                  {testWebsitesDesigner.length}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingLeft: 18 }}>
                <Icons.Smartphone size={14} color={algorithmAccentColor} />
                <span style={{ fontSize: fontSize - 1, color: secondaryTextColor, fontWeight: 500, minWidth: 'fit-content' }}>Mobile only:</span>
                <select
                  value={selectedTestSiteRight}
                  onChange={(e) => {
                    setSelectedTestSiteRight(e.target.value);
                    const site = testWebsitesAlgorithm.find(s => s.id === e.target.value);
                    if (site) {
                      setRightUrl(site.url);
                      setSelectedTemplateName(site.name);
                    }
                  }}
                  style={{ 
                    flex: 1, 
                    padding: '6px 10px', 
                    fontSize: fontSize - 1, 
                    fontFamily, 
                    color: primaryTextColor, 
                    backgroundColor: panelBackgroundColor, 
                    border: `1px solid ${borderColor}`, 
                    borderRadius: 8, 
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="">Select test site...</option>
                  {testWebsitesAlgorithm.map(site => {
                    return (
                      <option key={site.id} value={site.id}>
                        {stickyPrefix(site.id)} {getWebsiteName(site, 'algorithm')}
                      </option>
                    );
                  })}
                </select>
                <span style={{ fontSize: fontSize - 2, color: algorithmAccentColor, fontWeight: 600, padding: '4px 8px', backgroundColor: `${algorithmAccentColor}15`, borderRadius: 6, whiteSpace: 'nowrap' }}>
                  {testWebsitesAlgorithm.length}
                </span>
              </div>
            </div>
          </div>
        )}
      </header>

      {showSessionPanel && (
        <div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 360, backgroundColor: panelBackgroundColor, boxShadow: '-4px 0 24px rgba(0,0,0,0.06)', zIndex: 200, display: 'flex', flexDirection: 'column', animation: 'slideIn 200ms ease-out' }}>
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Icons.FolderOpen size={20} /><span style={{ fontWeight: 500 }}>Sessions</span></div>
            <button onClick={() => setShowSessionPanel(false)} style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', border: 'none', color: secondaryTextColor, cursor: 'pointer', borderRadius: 6 }}><Icons.X size={18} /></button>
          </div>
          <div style={{ padding: 16, borderBottom: `1px solid ${borderColor}` }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <input type="text" value={sessionName} onChange={e => setSessionName(e.target.value)} placeholder="Session name..." style={{ flex: 1, padding: '9px 14px', fontSize, fontFamily, color: primaryTextColor, backgroundColor, border: `1px solid ${borderColor}`, borderRadius: 8, outline: 'none' }} />
              <button onClick={saveSession} disabled={!sessionName.trim()} style={{ padding: '9px 16px', fontSize, fontWeight: 500, backgroundColor: sessionName.trim() ? accentColor : borderColor, color: '#fff', border: 'none', borderRadius: 8, cursor: sessionName.trim() ? 'pointer' : 'not-allowed' }}>Save</button>
            </div>
          </div>
          <div style={{ flex: 1, overflow: 'auto', padding: 12 }}>
            {savedSessions.length === 0 ? (
              <div style={{ padding: 40, textAlign: 'center', color: secondaryTextColor }}><Icons.FolderOpen size={32} sw={1} /><p style={{ margin: '12px 0 4px', fontWeight: 500, color: primaryTextColor }}>No saved sessions</p><p style={{ margin: 0, fontSize: fontSize - 1 }}>Save your current comparison to access it later</p></div>
            ) : (
              savedSessions.map(session => (
                <div key={session.id} className="session-item" onClick={() => loadSession(session)} style={{ padding: 14, borderRadius: 10, marginBottom: 8, border: `1px solid ${borderColor}`, cursor: 'pointer' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontWeight: 500 }}>{session.name}</span>
                    <button onClick={(e) => deleteSession(session.id, e)} style={{ padding: 4, backgroundColor: 'transparent', border: 'none', color: '#EF4444', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4 }}><Icons.Trash2 size={14} /></button>
                  </div>
                  <div style={{ fontSize: fontSize - 1, color: secondaryTextColor, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icons.MessageSquare size={12} />{session.comments?.length || 0}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icons.Monitor size={12} />{session.previewWidth || 390}px</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icons.Clock size={12} />{new Date(session.timestamp).toLocaleDateString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {showGroupingPanel && (
        <div style={{ position: 'fixed', top: 0, left: 0, bottom: 0, width: 320, backgroundColor: panelBackgroundColor, boxShadow: '4px 0 24px rgba(0,0,0,0.06)', zIndex: 200, display: 'flex', flexDirection: 'column', animation: 'slideIn 200ms ease-out' }}>
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Icons.Layers size={20} /><span style={{ fontWeight: 500 }}>Group by Labels</span></div>
            <button onClick={() => setShowGroupingPanel(false)} style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', border: 'none', color: secondaryTextColor, cursor: 'pointer', borderRadius: 6 }}><Icons.X size={18} /></button>
          </div>
          
          <div style={{ padding: '12px 16px', backgroundColor, borderBottom: `1px solid ${borderColor}` }}>
            <button 
              onClick={() => setSelectedLabelFilter(null)}
              style={{ 
                width: '100%',
                padding: '10px 12px', 
                fontSize, 
                fontWeight: 500, 
                backgroundColor: selectedLabelFilter === null ? accentColor : 'transparent', 
                color: selectedLabelFilter === null ? '#fff' : primaryTextColor,
                border: `1px solid ${selectedLabelFilter === null ? accentColor : borderColor}`, 
                borderRadius: 8, 
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <span>All Annotations</span>
              <span style={{ fontSize: fontSize - 2, opacity: 0.8 }}>({comments.length})</span>
            </button>
          </div>

          <div style={{ flex: 1, overflow: 'auto', padding: 12 }}>
            {LABEL_OPTIONS.map(label => {
              const annotationsWithLabel = comments.filter(c => c.labels && c.labels.includes(label.id));
              const count = annotationsWithLabel.length;
              
              if (count === 0) return null;
              
              const isSelected = selectedLabelFilter === label.id;
              
              return (
                <div key={label.id} style={{ marginBottom: 8 }}>
                  <button
                    onClick={() => setSelectedLabelFilter(isSelected ? null : label.id)}
                    style={{ 
                      width: '100%',
                      padding: '12px', 
                      backgroundColor: isSelected ? `${label.color}15` : 'transparent',
                      border: `2px solid ${isSelected ? label.color : borderColor}`,
                      borderRadius: 10,
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 150ms ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: label.color }} />
                      <span style={{ fontSize: fontSize - 1, fontWeight: 500, color: label.color, flex: 1 }}>{label.label}</span>
                      <span style={{ 
                        padding: '2px 8px', 
                        backgroundColor: `${label.color}20`, 
                        color: label.color, 
                        borderRadius: 12, 
                        fontSize: fontSize - 2,
                        fontWeight: 600
                      }}>{count}</span>
                    </div>
                  </button>
                  
                  {isSelected && (
                    <div style={{ marginTop: 8, paddingLeft: 8 }}>
                      {annotationsWithLabel.map((comment, idx) => {
                        const commentIndex = comments.indexOf(comment) + 1;
                        return (
                          <div 
                            key={comment.id}
                            onClick={() => setActiveComment(comment.id)}
                            style={{ 
                              padding: '8px 12px', 
                              backgroundColor: activeComment === comment.id ? `${label.color}20` : panelBackgroundColor,
                              border: `1px solid ${borderColor}`,
                              borderLeft: `3px solid ${label.color}`,
                              borderRadius: 6,
                              marginBottom: 6,
                              cursor: 'pointer',
                              transition: 'all 150ms ease'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                              <span style={{ 
                                width: 20, 
                                height: 20, 
                                borderRadius: '50%', 
                                backgroundColor: label.color,
                                color: '#fff',
                                fontSize: fontSize - 3,
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}>{commentIndex}</span>
                              <span style={{ fontSize: fontSize - 2, color: secondaryTextColor }}>
                                {comment.side === 'left' ? leftLabel : rightLabel}
                              </span>
                              {comment.connectedTo && comment.connectedTo.length > 0 && (
                                <div style={{ marginLeft: 'auto' }}>
                                  <Icons.GitBranch size={12} color="#10B981" />
                                </div>
                              )}
                            </div>
                            {comment.text && (
                              <p style={{ 
                                margin: 0, 
                                fontSize: fontSize - 2, 
                                color: secondaryTextColor,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap'
                              }}>
                                {comment.text}
                              </p>
                            )}
                            {comment.labels.length > 1 && (
                              <div style={{ marginTop: 4, fontSize: fontSize - 3, color: secondaryTextColor }}>
                                +{comment.labels.length - 1} more label{comment.labels.length - 1 > 1 ? 's' : ''}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
            
            {comments.length === 0 && (
              <div style={{ padding: 40, textAlign: 'center', color: secondaryTextColor }}>
                <Icons.Layers size={32} sw={1} />
                <p style={{ margin: '12px 0 4px', fontWeight: 500, color: primaryTextColor }}>No annotations yet</p>
                <p style={{ margin: 0, fontSize: fontSize - 1 }}>Add annotations to see them grouped by labels</p>
              </div>
            )}
          </div>
        </div>
      )}

      {showWebsiteManager && (
        <div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 480, backgroundColor: panelBackgroundColor, boxShadow: '-4px 0 24px rgba(0,0,0,0.06)', zIndex: 200, display: 'flex', flexDirection: 'column', animation: 'slideInRight 200ms ease-out' }}>
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icons.Settings size={20} />
              <span style={{ fontWeight: 500 }}>Manage Test Websites</span>
            </div>
            <button onClick={() => { setShowWebsiteManager(false); setEditingWebsiteId(null); }} style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', border: 'none', color: secondaryTextColor, cursor: 'pointer', borderRadius: 6 }}><Icons.X size={18} /></button>
          </div>
          
          <div style={{ flex: 1, overflow: 'auto' }}>
            <div style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icons.Palette size={18} color={designerAccentColor} />
                  <h3 style={{ margin: 0, fontSize: fontSize + 2, fontWeight: 600 }}>Designer Side (Left)</h3>
                </div>
                <button onClick={() => { setAddWebsiteSide('designer'); setShowAddWebsiteModal(true); }} style={{ padding: '6px 10px', backgroundColor: designerAccentColor, color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: fontSize - 1, fontWeight: 500 }}>
                  <Icons.Plus size={14} /> Add
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {testWebsitesDesigner.map((site) => (
                  <div key={site.id} style={{ padding: 12, backgroundColor, border: `1px solid ${borderColor}`, borderRadius: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Icons.Globe size={16} color={designerAccentColor} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      {editingWebsiteId === `designer_${site.id}` ? (
                        <input 
                          type="text" 
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              saveCustomName(site.id, 'designer', editingName);
                              setEditingWebsiteId(null);
                            } else if (e.key === 'Escape') {
                              setEditingWebsiteId(null);
                            }
                          }}
                          autoFocus
                          style={{ width: '100%', padding: '6px 8px', fontSize, fontFamily, color: primaryTextColor, backgroundColor: panelBackgroundColor, border: `1px solid ${designerAccentColor}`, borderRadius: 6, outline: 'none' }}
                        />
                      ) : (
                        <div style={{ fontWeight: 500, fontSize, color: primaryTextColor, wordBreak: 'break-word' }}>
                          {getWebsiteName(site, 'designer')}
                        </div>
                      )}
                      <div style={{ fontSize: fontSize - 2, color: secondaryTextColor, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: 4 }}>
                        {site.url}
                      </div>
                    </div>
                    {editingWebsiteId === `designer_${site.id}` ? (
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button 
                          onClick={() => {
                            saveCustomName(site.id, 'designer', editingName);
                            setEditingWebsiteId(null);
                          }}
                          style={{ padding: '6px 8px', backgroundColor: designerAccentColor, color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: fontSize - 2 }}
                        >
                          <Icons.Check size={14} />
                        </button>
                        <button 
                          onClick={() => setEditingWebsiteId(null)}
                          style={{ padding: '6px 8px', backgroundColor: 'transparent', color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 6, cursor: 'pointer', fontSize: fontSize - 2 }}
                        >
                          <Icons.X size={14} />
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button 
                          onClick={() => {
                            setEditingWebsiteId(`designer_${site.id}`);
                            setEditingName(getWebsiteName(site, 'designer'));
                          }}
                          style={{ padding: '6px 8px', backgroundColor: 'transparent', color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
                          title="Rename"
                        >
                          <Icons.Edit2 size={14} />
                        </button>
                        <button 
                          onClick={() => deleteWebsite(site.id, 'designer')}
                          style={{ padding: '6px 8px', backgroundColor: 'transparent', color: '#EF4444', border: `1px solid ${borderColor}`, borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
                          title="Delete"
                        >
                          <Icons.Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ padding: '16px 20px', borderTop: `1px solid ${borderColor}` }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icons.Cpu size={18} color={algorithmAccentColor} />
                  <h3 style={{ margin: 0, fontSize: fontSize + 2, fontWeight: 600 }}>Algorithm Side (Right)</h3>
                </div>
                <button onClick={() => { setAddWebsiteSide('algorithm'); setShowAddWebsiteModal(true); }} style={{ padding: '6px 10px', backgroundColor: algorithmAccentColor, color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: fontSize - 1, fontWeight: 500 }}>
                  <Icons.Plus size={14} /> Add
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {testWebsitesAlgorithm.map((site) => (
                  <div key={site.id} style={{ padding: 12, backgroundColor, border: `1px solid ${borderColor}`, borderRadius: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Icons.Globe size={16} color={algorithmAccentColor} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      {editingWebsiteId === `algorithm_${site.id}` ? (
                        <input 
                          type="text" 
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              saveCustomName(site.id, 'algorithm', editingName);
                              setEditingWebsiteId(null);
                            } else if (e.key === 'Escape') {
                              setEditingWebsiteId(null);
                            }
                          }}
                          autoFocus
                          style={{ width: '100%', padding: '6px 8px', fontSize, fontFamily, color: primaryTextColor, backgroundColor: panelBackgroundColor, border: `1px solid ${algorithmAccentColor}`, borderRadius: 6, outline: 'none' }}
                        />
                      ) : (
                        <div style={{ fontWeight: 500, fontSize, color: primaryTextColor, wordBreak: 'break-word' }}>
                          {getWebsiteName(site, 'algorithm')}
                        </div>
                      )}
                      <div style={{ fontSize: fontSize - 2, color: secondaryTextColor, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: 4 }}>
                        {site.url}
                      </div>
                    </div>
                    {editingWebsiteId === `algorithm_${site.id}` ? (
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button 
                          onClick={() => {
                            saveCustomName(site.id, 'algorithm', editingName);
                            setEditingWebsiteId(null);
                          }}
                          style={{ padding: '6px 8px', backgroundColor: algorithmAccentColor, color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: fontSize - 2 }}
                        >
                          <Icons.Check size={14} />
                        </button>
                        <button 
                          onClick={() => setEditingWebsiteId(null)}
                          style={{ padding: '6px 8px', backgroundColor: 'transparent', color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 6, cursor: 'pointer', fontSize: fontSize - 2 }}
                        >
                          <Icons.X size={14} />
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button 
                          onClick={() => {
                            setEditingWebsiteId(`algorithm_${site.id}`);
                            setEditingName(getWebsiteName(site, 'algorithm'));
                          }}
                          style={{ padding: '6px 8px', backgroundColor: 'transparent', color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
                          title="Rename"
                        >
                          <Icons.Edit2 size={14} />
                        </button>
                        <button 
                          onClick={() => deleteWebsite(site.id, 'algorithm')}
                          style={{ padding: '6px 8px', backgroundColor: 'transparent', color: '#EF4444', border: `1px solid ${borderColor}`, borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
                          title="Delete"
                        >
                          <Icons.Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {showThumbnailGalleryLeft && (
        <div onClick={() => setShowThumbnailGalleryLeft(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, animation: 'fadeIn 200ms ease-out' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: 1200, maxHeight: '90vh', backgroundColor: panelBackgroundColor, borderRadius: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: `1px solid ${borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Icons.Palette size={24} color={designerAccentColor} />
                <h2 style={{ margin: 0, fontSize: fontSize + 6, fontWeight: 600 }}>Designer Test Websites</h2>
                <span style={{ fontSize: fontSize - 1, color: designerAccentColor, fontWeight: 700, padding: '6px 12px', backgroundColor: `${designerAccentColor}15`, borderRadius: 8 }}>
                  {testWebsitesDesigner.length}
                </span>
              </div>
              <button onClick={() => setShowThumbnailGalleryLeft(false)} style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', border: 'none', color: secondaryTextColor, cursor: 'pointer', borderRadius: 8 }}><Icons.X size={20} /></button>
            </div>
            <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 20 }}>
                {testWebsitesDesigner.map((site, index) => {
                  const isSelected = selectedTestSiteLeft === site.id;
                  const isEditing = editingWebsiteId === `gallery_designer_${site.id}`;
                  return (
                    <div 
                      key={site.id}
                      style={{ 
                        backgroundColor: isSelected ? `${designerAccentColor}10` : backgroundColor,
                        border: `2px solid ${isSelected ? designerAccentColor : borderColor}`,
                        borderRadius: 12,
                        overflow: 'hidden',
                        transition: 'all 200ms ease',
                        boxShadow: isSelected ? `0 4px 12px ${designerAccentColor}30` : '0 2px 8px rgba(0,0,0,0.05)',
                        position: 'relative'
                      }}
                      onMouseEnter={(e) => {
                        const controls = e.currentTarget.querySelector('.gallery-controls');
                        if (controls) controls.style.opacity = '1';
                      }}
                      onMouseLeave={(e) => {
                        const controls = e.currentTarget.querySelector('.gallery-controls');
                        if (controls && !isEditing) controls.style.opacity = '0';
                      }}
                    >
                      <div 
                        onClick={() => !isEditing && selectWebsiteFromGallery(site, 'left')}
                        style={{ width: '100%', height: '225px', backgroundColor: '#f0f0f0', position: 'relative', overflow: 'hidden', cursor: isEditing ? 'default' : 'pointer' }}
                      >
                        <div style={{ width: '1280px', height: '800px', transform: 'scale(0.28125)', transformOrigin: 'top left', position: 'absolute', top: 0, left: 0 }}>
                          <iframe src={site.url} style={{ width: '100%', height: '100%', border: 'none', pointerEvents: 'none' }} title={site.name} />
                        </div>
                        {isSelected && !isEditing && (
                          <div style={{ position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: '50%', backgroundColor: designerAccentColor, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                            <Icons.Check size={18} sw={2.5} />
                          </div>
                        )}
                        <div className="gallery-controls" style={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 6, opacity: 0, transition: 'opacity 200ms ease' }}>
                          {index > 0 && (
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                const newList = [...testWebsitesDesigner];
                                [newList[index], newList[index - 1]] = [newList[index - 1], newList[index]];
                                setTestWebsitesDesigner(newList);
                              }}
                              style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: 'rgba(0,0,0,0.7)', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                              title="Move up"
                            >
                              ↑
                            </button>
                          )}
                          {index < testWebsitesDesigner.length - 1 && (
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                const newList = [...testWebsitesDesigner];
                                [newList[index], newList[index + 1]] = [newList[index + 1], newList[index]];
                                setTestWebsitesDesigner(newList);
                              }}
                              style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: 'rgba(0,0,0,0.7)', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                              title="Move down"
                            >
                              ↓
                            </button>
                          )}
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteWebsite(site.id, 'designer');
                            }}
                            style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: 'rgba(239, 68, 68, 0.9)', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            title="Delete"
                          >
                            <Icons.Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <div style={{ padding: 16 }}>
                        {isEditing ? (
                          <div onClick={(e) => e.stopPropagation()}>
                            <input 
                              type="text" 
                              value={editingName}
                              onChange={(e) => setEditingName(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  saveCustomName(site.id, 'designer', editingName);
                                  setEditingWebsiteId(null);
                                } else if (e.key === 'Escape') {
                                  setEditingWebsiteId(null);
                                }
                              }}
                              autoFocus
                              style={{ width: '100%', padding: '8px', fontSize, fontFamily, color: primaryTextColor, backgroundColor: panelBackgroundColor, border: `2px solid ${designerAccentColor}`, borderRadius: 6, outline: 'none', marginBottom: 8 }}
                            />
                            <div style={{ display: 'flex', gap: 6 }}>
                              <button 
                                onClick={() => {
                                  saveCustomName(site.id, 'designer', editingName);
                                  setEditingWebsiteId(null);
                                }}
                                style={{ flex: 1, padding: '6px', backgroundColor: designerAccentColor, color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: fontSize - 1, fontWeight: 500 }}
                              >
                                Save
                              </button>
                              <button 
                                onClick={() => setEditingWebsiteId(null)}
                                style={{ flex: 1, padding: '6px', backgroundColor: 'transparent', color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 6, cursor: 'pointer', fontSize: fontSize - 1 }}
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <div style={{ fontWeight: 600, fontSize: fontSize + 1, color: primaryTextColor, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
                                <Icons.Globe size={16} color={designerAccentColor} />
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{getWebsiteName(site, 'designer')}</span>
                              </div>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setEditingWebsiteId(`gallery_designer_${site.id}`);
                                  setEditingName(getWebsiteName(site, 'designer'));
                                }}
                                style={{ padding: '4px 6px', backgroundColor: 'transparent', color: designerAccentColor, border: 'none', cursor: 'pointer', borderRadius: 4, display: 'flex', alignItems: 'center' }}
                                title="Rename"
                              >
                                <Icons.Edit2 size={14} />
                              </button>
                            </div>
                            <div style={{ fontSize: fontSize - 2, color: secondaryTextColor, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {site.url}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {showThumbnailGalleryRight && (
        <div onClick={() => setShowThumbnailGalleryRight(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, animation: 'fadeIn 200ms ease-out' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: 1200, maxHeight: '90vh', backgroundColor: panelBackgroundColor, borderRadius: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: `1px solid ${borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Icons.Cpu size={24} color={algorithmAccentColor} />
                <h2 style={{ margin: 0, fontSize: fontSize + 6, fontWeight: 600 }}>Algorithm Test Websites</h2>
                <span style={{ fontSize: fontSize - 1, color: algorithmAccentColor, fontWeight: 700, padding: '6px 12px', backgroundColor: `${algorithmAccentColor}15`, borderRadius: 8 }}>
                  {testWebsitesAlgorithm.length}
                </span>
              </div>
              <button onClick={() => setShowThumbnailGalleryRight(false)} style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', border: 'none', color: secondaryTextColor, cursor: 'pointer', borderRadius: 8 }}><Icons.X size={20} /></button>
            </div>
            <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 20 }}>
                {testWebsitesAlgorithm.map((site, index) => {
                  const isSelected = selectedTestSiteRight === site.id;
                  const isEditing = editingWebsiteId === `gallery_algorithm_${site.id}`;
                  return (
                    <div 
                      key={site.id}
                      style={{ 
                        backgroundColor: isSelected ? `${algorithmAccentColor}10` : backgroundColor,
                        border: `2px solid ${isSelected ? algorithmAccentColor : borderColor}`,
                        borderRadius: 12,
                        overflow: 'hidden',
                        transition: 'all 200ms ease',
                        boxShadow: isSelected ? `0 4px 12px ${algorithmAccentColor}30` : '0 2px 8px rgba(0,0,0,0.05)',
                        position: 'relative'
                      }}
                      onMouseEnter={(e) => {
                        const controls = e.currentTarget.querySelector('.gallery-controls');
                        if (controls) controls.style.opacity = '1';
                      }}
                      onMouseLeave={(e) => {
                        const controls = e.currentTarget.querySelector('.gallery-controls');
                        if (controls && !isEditing) controls.style.opacity = '0';
                      }}
                    >
                      <div 
                        onClick={() => !isEditing && selectWebsiteFromGallery(site, 'right')}
                        style={{ width: '100%', height: '225px', backgroundColor: '#f0f0f0', position: 'relative', overflow: 'hidden', cursor: isEditing ? 'default' : 'pointer' }}
                      >
                        <div style={{ width: '1280px', height: '800px', transform: 'scale(0.28125)', transformOrigin: 'top left', position: 'absolute', top: 0, left: 0 }}>
                          <iframe src={site.url} style={{ width: '100%', height: '100%', border: 'none', pointerEvents: 'none' }} title={site.name} />
                        </div>
                        {isSelected && !isEditing && (
                          <div style={{ position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: '50%', backgroundColor: algorithmAccentColor, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                            <Icons.Check size={18} sw={2.5} />
                          </div>
                        )}
                        <div className="gallery-controls" style={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 6, opacity: 0, transition: 'opacity 200ms ease' }}>
                          {index > 0 && (
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                const newList = [...testWebsitesAlgorithm];
                                [newList[index], newList[index - 1]] = [newList[index - 1], newList[index]];
                                setTestWebsitesAlgorithm(newList);
                              }}
                              style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: 'rgba(0,0,0,0.7)', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                              title="Move up"
                            >
                              ↑
                            </button>
                          )}
                          {index < testWebsitesAlgorithm.length - 1 && (
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                const newList = [...testWebsitesAlgorithm];
                                [newList[index], newList[index + 1]] = [newList[index + 1], newList[index]];
                                setTestWebsitesAlgorithm(newList);
                              }}
                              style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: 'rgba(0,0,0,0.7)', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                              title="Move down"
                            >
                              ↓
                            </button>
                          )}
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteWebsite(site.id, 'algorithm');
                            }}
                            style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: 'rgba(239, 68, 68, 0.9)', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            title="Delete"
                          >
                            <Icons.Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <div style={{ padding: 16 }}>
                        {isEditing ? (
                          <div onClick={(e) => e.stopPropagation()}>
                            <input 
                              type="text" 
                              value={editingName}
                              onChange={(e) => setEditingName(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  saveCustomName(site.id, 'algorithm', editingName);
                                  setEditingWebsiteId(null);
                                } else if (e.key === 'Escape') {
                                  setEditingWebsiteId(null);
                                }
                              }}
                              autoFocus
                              style={{ width: '100%', padding: '8px', fontSize, fontFamily, color: primaryTextColor, backgroundColor: panelBackgroundColor, border: `2px solid ${algorithmAccentColor}`, borderRadius: 6, outline: 'none', marginBottom: 8 }}
                            />
                            <div style={{ display: 'flex', gap: 6 }}>
                              <button 
                                onClick={() => {
                                  saveCustomName(site.id, 'algorithm', editingName);
                                  setEditingWebsiteId(null);
                                }}
                                style={{ flex: 1, padding: '6px', backgroundColor: algorithmAccentColor, color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: fontSize - 1, fontWeight: 500 }}
                              >
                                Save
                              </button>
                              <button 
                                onClick={() => setEditingWebsiteId(null)}
                                style={{ flex: 1, padding: '6px', backgroundColor: 'transparent', color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 6, cursor: 'pointer', fontSize: fontSize - 1 }}
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <div style={{ fontWeight: 600, fontSize: fontSize + 1, color: primaryTextColor, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
                                <Icons.Globe size={16} color={algorithmAccentColor} />
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{getWebsiteName(site, 'algorithm')}</span>
                              </div>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setEditingWebsiteId(`gallery_algorithm_${site.id}`);
                                  setEditingName(getWebsiteName(site, 'algorithm'));
                                }}
                                style={{ padding: '4px 6px', backgroundColor: 'transparent', color: algorithmAccentColor, border: 'none', cursor: 'pointer', borderRadius: 4, display: 'flex', alignItems: 'center' }}
                                title="Rename"
                              >
                                <Icons.Edit2 size={14} />
                              </button>
                            </div>
                            <div style={{ fontSize: fontSize - 2, color: secondaryTextColor, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {site.url}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddWebsiteModal && (
        <div onClick={() => setShowAddWebsiteModal(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, animation: 'fadeIn 200ms ease-out' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: 500, backgroundColor: panelBackgroundColor, borderRadius: 16, boxShadow: '0 20px 60px rgba(0,0,0,0.3)', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: `1px solid ${borderColor}` }}>
              <h3 style={{ margin: 0, fontSize: fontSize + 4, fontWeight: 600 }}>Add New Website</h3>
              <p style={{ margin: '8px 0 0', fontSize: fontSize - 1, color: secondaryTextColor }}>
                Add to {addWebsiteSide === 'designer' ? 'Designer' : 'Algorithm'} side
              </p>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, fontSize, fontWeight: 500, color: primaryTextColor }}>
                  Website Name<span style={{ color: '#EF4444' }}>*</span>
                </label>
                <input 
                  type="text"
                  value={newWebsiteName}
                  onChange={(e) => setNewWebsiteName(e.target.value)}
                  placeholder="e.g., My Awesome Website"
                  style={{ 
                    width: '100%', 
                    padding: '10px 12px', 
                    fontSize, 
                    fontFamily, 
                    color: primaryTextColor, 
                    backgroundColor: backgroundColor, 
                    border: `1px solid ${borderColor}`, 
                    borderRadius: 8, 
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', marginBottom: 8, fontSize, fontWeight: 500, color: primaryTextColor }}>
                  Website URL<span style={{ color: '#EF4444' }}>*</span>
                </label>
                <input 
                  type="url"
                  value={newWebsiteUrl}
                  onChange={(e) => setNewWebsiteUrl(e.target.value)}
                  placeholder="https://example.com"
                  style={{ 
                    width: '100%', 
                    padding: '10px 12px', 
                    fontSize, 
                    fontFamily, 
                    color: primaryTextColor, 
                    backgroundColor: backgroundColor, 
                    border: `1px solid ${borderColor}`, 
                    borderRadius: 8, 
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              {!WixCMS.enabled && (
                <div style={{ padding: 12, backgroundColor: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 8, marginBottom: 16 }}>
                  <p style={{ margin: 0, fontSize: fontSize - 1, color: '#92400E' }}>
                    ⚠️ Wix CMS not connected. Website will only be saved locally. See <strong>WIX_CMS_SETUP.md</strong> for setup instructions.
                  </p>
                </div>
              )}
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button 
                  onClick={() => { setShowAddWebsiteModal(false); setNewWebsiteName(''); setNewWebsiteUrl(''); }}
                  style={{ padding: '10px 20px', fontSize, fontWeight: 500, backgroundColor: 'transparent', color: secondaryTextColor, border: `1px solid ${borderColor}`, borderRadius: 8, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button 
                  onClick={addNewWebsite}
                  disabled={!newWebsiteName.trim() || !newWebsiteUrl.trim()}
                  style={{ 
                    padding: '10px 20px', 
                    fontSize, 
                    fontWeight: 500, 
                    backgroundColor: addWebsiteSide === 'designer' ? designerAccentColor : algorithmAccentColor,
                    color: '#fff', 
                    border: 'none', 
                    borderRadius: 8, 
                    cursor: newWebsiteName.trim() && newWebsiteUrl.trim() ? 'pointer' : 'not-allowed',
                    opacity: newWebsiteName.trim() && newWebsiteUrl.trim() ? 1 : 0.5
                  }}
                >
                  Add Website
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {comments.length > 0 && (
        <div style={{ backgroundColor: panelBackgroundColor, borderBottom: `1px solid ${borderColor}`, padding: '8px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: fontSize - 1, color: secondaryTextColor, display: 'flex', alignItems: 'center', gap: 6 }}><Icons.MessageSquare size={14} />{comments.length} comment{comments.length !== 1 ? 's' : ''}<span style={{ margin: '0 4px', opacity: 0.5 }}>·</span>{comments.filter(c => c.resolved).length} resolved</span>
          <div style={{ display: 'flex', gap: 4 }}>
            {comments.map((comment, i) => (
              <button key={comment.id} onClick={() => setActiveComment(comment.id)} style={{ width: 22, height: 22, borderRadius: 4, backgroundColor: comment.resolved ? secondaryTextColor : (comment.side === 'left' ? `${designerAccentColor}15` : `${algorithmAccentColor}15`), color: comment.resolved ? '#fff' : (comment.side === 'left' ? designerAccentColor : algorithmAccentColor), border: 'none', cursor: 'pointer', fontSize: fontSize - 2, fontWeight: 500 }}>{i + 1}</button>
            ))}
          </div>
        </div>
      )}

      <main ref={mainContainerRef} style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {renderPanel('left', leftUrl, setLeftUrl, designerAccentColor, leftLabel)}
        {renderPanel('right', rightUrl, setRightUrl, algorithmAccentColor, rightLabel)}
      </main>

      {isAddingAnnotation && (
        <div style={{ position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)', backgroundColor: panelBackgroundColor, color: primaryTextColor, padding: '10px 20px', borderRadius: 10, boxShadow: '0 4px 20px rgba(0,0,0,0.12)', border: `1px solid ${borderColor}`, display: 'flex', alignItems: 'center', gap: 10, zIndex: 100 }}>
          <Icons.Tag size={18} style={{ color: '#8B5CF6' }} />
          <span>Click anywhere on a preview to add annotation (labels required, comment optional)</span>
          <button onClick={() => setIsAddingAnnotation(false)} style={{ marginLeft: 8, padding: '4px 10px', backgroundColor, border: `1px solid ${borderColor}`, borderRadius: 6, cursor: 'pointer', fontSize: fontSize - 1, color: secondaryTextColor }}>Cancel</button>
        </div>
      )}
    </div>
  );
}

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Component />);
