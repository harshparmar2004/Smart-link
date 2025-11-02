

import React, { useState, useEffect, useRef } from 'react';
import { Dashboard } from './components/Dashboard';
import { Preview } from './components/Preview';
import { useDarkMode } from './hooks/useDarkMode';
import { UserProfile, Link, Theme, ViewMode, UserType } from './types';
import { THEMES, CREATOR_LINKS, DEVELOPER_LINKS, PERSONAL_LINKS } from './constants';
import { SunIcon, MoonIcon, SmartphoneIcon, MonitorIcon, ShareIcon } from './components/icons';
import { UserTypeSelector } from './components/UserTypeSelector';
import LZString from 'lz-string';

type AppView = 'loading' | 'editor' | 'selector' | 'public';

const App: React.FC = () => {
  const [isDarkMode, toggleDarkMode] = useDarkMode();
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Desktop);
  const [userType, setUserType] = useState<UserType | null>(null);
  const [appView, setAppView] = useState<AppView>('loading');
  
  // Share Popover State
  const [showSharePopover, setShowSharePopover] = useState(false);
  const [longUrl, setLongUrl] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const shareButtonRef = useRef<HTMLButtonElement>(null);


  // Local state for the editor, persisted in localStorage
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
        const saved = localStorage.getItem('smartlink-profile');
        return saved ? JSON.parse(saved) : {
            name: 'Your Name',
            username: '@yourusername',
            bio: 'Your bio goes here. Tell the world a little bit about yourself!',
            profilePicture: '',
        };
    } catch (error) {
        return {
            name: 'Your Name',
            username: '@yourusername',
            bio: 'Your bio goes here. Tell the world a little bit about yourself!',
            profilePicture: '',
        };
    }
  });

  const [links, setLinks] = useState<Link[]>(() => {
    try {
        const saved = localStorage.getItem('smartlink-links');
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        return [];
    }
  });

  const [activeTheme, setActiveTheme] = useState<Theme>(() => {
    try {
        const saved = localStorage.getItem('smartlink-theme');
        return saved ? JSON.parse(saved) : THEMES[0];
    } catch (error) {
        return THEMES[0];
    }
  });

  // Helper function to encode state to a compressed, URL-safe string
  const encodeStateForUrl = (profileData: UserProfile, linksData: Link[], themeData: Theme): string => {
    const simplifiedLinks = linksData.map(({ title, url }) => ({ t: title, u: url }));
    const themeId = themeData.id;
    const data = {
        // Including the profile picture in the URL to ensure it's visible on the public page.
        // This will make the URL longer, but ensures the profile is complete.
        p: { n: profileData.name, u: profileData.username, b: profileData.bio, i: profileData.profilePicture },
        l: simplifiedLinks,
        t: themeId,
    };
    const jsonString = JSON.stringify(data);
    const compressed = LZString.compressToEncodedURIComponent(jsonString);
    return compressed;
  };

  // Helper function to decode state from the compressed URL string
  const decodeStateFromUrl = (encodedData: string): { profile: UserProfile; links: Link[]; theme: Theme } | null => {
      try {
          const jsonString = LZString.decompressFromEncodedURIComponent(encodedData);
          if (!jsonString) {
              console.error("Failed to decompress URL data.");
              return null;
          }
          const data = JSON.parse(jsonString);
          const profile: UserProfile = { name: data.p.n, username: data.p.u, bio: data.p.b, profilePicture: data.p.i };
          const links: Link[] = data.l.map((l: any, index: number) => ({ id: `link-${index}`, title: l.t, url: l.u, clicks: 0 }));
          const theme = THEMES.find(t => t.id === data.t) || THEMES[0];
          return { profile, links, theme };
      } catch (error) {
          console.error("Failed to decode URL data:", error);
          return null;
      }
  };

  useEffect(() => { localStorage.setItem('smartlink-profile', JSON.stringify(profile)); }, [profile]);
  useEffect(() => { localStorage.setItem('smartlink-links', JSON.stringify(links)); }, [links]);
  useEffect(() => { localStorage.setItem('smartlink-theme', JSON.stringify(activeTheme)); }, [activeTheme]);

  // Handle app view logic (public vs editor) and resizing
  useEffect(() => {
    const urlHash = window.location.hash;
    const urlParams = new URLSearchParams(window.location.search);
    let publicData: string | null = null;

    if (urlHash) {
        const hashContent = urlHash.substring(1); // remove #
        // Check for new hash format: /username/data
        if (hashContent.startsWith('/')) { 
            const parts = hashContent.substring(1).split('/');
            if (parts.length > 1) {
                publicData = parts[parts.length - 1]; // Data is the last part
            }
        } else {
            // Legacy format is just the data in the hash
            publicData = hashContent;
        }
    }

    // Check for legacy format: ?p=data
    if (!publicData && urlParams.has('p')) {
        publicData = urlParams.get('p');
    }

    if (publicData) {
        const decodedData = decodeStateFromUrl(publicData);
        if (decodedData) {
            setProfile(decodedData.profile);
            setLinks(decodedData.links);
            setActiveTheme(decodedData.theme);
            setAppView('public');
        } else {
            // Invalid data, go to selector
            setAppView('selector');
        }
    } else {
      // No public data, check local storage for editor view
      const savedUserType = localStorage.getItem('smartlink-user-type') as UserType | null;
      if (savedUserType) {
        setUserType(savedUserType);
        setAppView('editor');
      } else {
        setAppView('selector');
      }
    }
    
    const handleResize = () => {
      if (window.innerWidth < 1024) setViewMode(ViewMode.Mobile);
      else setViewMode(ViewMode.Desktop);
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
        window.removeEventListener('resize', handleResize);
    };
  }, []);
  

  const handleUserTypeSelect = (type: UserType, save: boolean = true) => {
    if (save) { localStorage.setItem('smartlink-user-type', type); }
    setUserType(type);
    setAppView('editor');
    switch (type) {
      case 'creator': setLinks(CREATOR_LINKS); break;
      case 'developer': setLinks(DEVELOPER_LINKS); break;
      case 'personal': setLinks(PERSONAL_LINKS); break;
    }
  };

  const resetUserType = () => {
    ['smartlink-user-type', 'smartlink-profile', 'smartlink-links', 'smartlink-theme'].forEach(item => localStorage.removeItem(item));
    setUserType(null);
    setLinks([]);
    setProfile({
        name: 'Your Name',
        username: '@yourusername',
        bio: 'Your bio goes here. Tell the world a little bit about yourself!',
        profilePicture: '',
    });
    setActiveTheme(THEMES[0]);
    setAppView('selector');
  };
  
  const onProfileSave = (profile: UserProfile) => { setProfile(profile); };
  const onLinksSave = (links: Link[]) => { setLinks(links); };

  const handleShareClick = () => {
    if (showSharePopover) {
        setShowSharePopover(false);
        return;
    }
    
    const generateSmartLink = (username: string): string => {
        const getBaseUrl = () => {
            const hostname = window.location.hostname;
            if (hostname === 'localhost' || hostname === '122.0.0.1') {
                return window.location.origin;
            }
            return 'https://smartlink.vercel.app';
        };

        const baseUrl = getBaseUrl();
        const encodedData = encodeStateForUrl(profile, links, activeTheme);

        // Create a URL-friendly "slug" from the username
        const cleanUsername = username
            .replace(/^@/, '')
            .trim()
            .toLowerCase()
            .replace(/\s+/g, '-') // Replace spaces with hyphens
            .replace(/[^\w-]+/g, ''); // Remove all non-word chars except hyphens

        // Use a hash-based routing format common for single-page apps.
        // Format: https://domain.com/#/username/DATA
        const path = cleanUsername ? `/${cleanUsername}` : '/profile';
        
        return `${baseUrl}#${path}/${encodedData}`;
    }

    const url = generateSmartLink(profile.username);
    
    setLongUrl(url);
    setIsCopied(false);
    setShowSharePopover(true);
  };

  const handleCopy = () => {
      if (longUrl) {
          navigator.clipboard.writeText(longUrl).then(() => {
              setIsCopied(true);
              setTimeout(() => setIsCopied(false), 2000);
          });
      }
  };

  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
  
  if (appView === 'public') {
      return (
          <div className={`${isDarkMode ? 'dark' : ''}`}>
              <Preview profile={profile} links={links} theme={activeTheme} showFrame={false} />
          </div>
      );
  }

  if (appView === 'loading') {
    return <div className="h-screen w-screen bg-gray-100 dark:bg-gray-900" />;
  }
  
  if (appView === 'selector') {
    return <UserTypeSelector onSelect={handleUserTypeSelect} />;
  }

  return (
    <div className={`${isDarkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
        <header className="fixed top-0 left-0 right-0 bg-white/80 dark:bg-black/80 backdrop-blur-sm shadow-md h-16 flex items-center justify-between px-4 z-40">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
              <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
              <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
            </svg>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">SmartLink</h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="relative">
                <button
                    ref={shareButtonRef}
                    onClick={handleShareClick}
                    className="flex items-center gap-2 bg-indigo-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-600 transition-colors duration-200 text-sm"
                >
                    <ShareIcon />
                    <span className="hidden sm:inline">Share</span>
                </button>
            </div>
            {viewMode === ViewMode.Mobile && (
              <div className="flex items-center bg-gray-200 dark:bg-gray-700 rounded-full p-1">
                <button onClick={() => setMobileView('editor')} className={`p-1.5 rounded-full ${mobileView === 'editor' ? 'bg-indigo-500 text-white' : ''}`}><MonitorIcon /></button>
                <button onClick={() => setMobileView('preview')} className={`p-1.5 rounded-full ${mobileView === 'preview' ? 'bg-indigo-500 text-white' : ''}`}><SmartphoneIcon /></button>
              </div>
            )}
            <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
              {isDarkMode ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </header>

        <main className="pt-16">
          {viewMode === ViewMode.Desktop ? (
            <div className="grid lg:grid-cols-2 h-[calc(100vh-4rem)]">
              <Dashboard
                profile={profile} setProfile={setProfile}
                links={links} setLinks={setLinks}
                activeTheme={activeTheme} setActiveTheme={setActiveTheme}
                onResetUserType={resetUserType}
                onProfileSave={onProfileSave}
                onLinksSave={onLinksSave}
              />
              <div className="bg-gray-200 dark:bg-gray-800 flex items-center justify-center p-8">
                <Preview profile={profile} links={links} theme={activeTheme} />
              </div>
            </div>
          ) : (
            <div className="h-[calc(100vh-4rem)] overflow-y-auto">
              {mobileView === 'editor' ? (
                <Dashboard
                  profile={profile} setProfile={setProfile}
                  links={links} setLinks={setLinks}
                  activeTheme={activeTheme} setActiveTheme={setActiveTheme}
                  onResetUserType={resetUserType}
                  onProfileSave={onProfileSave}
                  onLinksSave={onLinksSave}
                />
              ) : (
                <div className="bg-gray-200 dark:bg-gray-800 flex items-center justify-center p-4 h-full">
                  <Preview profile={profile} links={links} theme={activeTheme} />
                </div>
              )}
            </div>
          )}
        </main>
      </div>

       {showSharePopover && (
          <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
              onClick={(e) => { if (e.target === e.currentTarget) setShowSharePopover(false); }}
          >
              <div ref={popoverRef} className="relative w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-700 animate-fade-in-up">
                  <button onClick={() => setShowSharePopover(false)} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-3xl font-light leading-none p-1">&times;</button>
                  
                  <div className="text-center">
                      <h3 className="font-bold text-xl text-gray-900 dark:text-white">Share your SmartLink</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 mb-6">Here's your public link. Share it anywhere!</p>
                  </div>
                  
                  <div>
                      <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1 block">Your Link</label>
                      <div className="flex items-center gap-2">
                          <input type="text" readOnly value={longUrl} className="w-full text-xs bg-gray-100 dark:bg-gray-700 p-2 rounded-lg border border-gray-300 dark:border-gray-600 truncate text-gray-800 dark:text-gray-200"/>
                          <button onClick={handleCopy} className="px-4 py-2 text-xs font-semibold bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 flex-shrink-0">
                              {isCopied ? 'Copied!' : 'Copy'}
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default App;