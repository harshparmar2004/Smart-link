import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, Link, Theme } from '../types';
import { THEMES } from '../constants';
import { Analytics } from './Analytics';
import { LinkIcon, PaletteIcon, SwitchHorizontalIcon } from './icons';


interface DashboardProps {
    profile: UserProfile;
    setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
    links: Link[];
    setLinks: React.Dispatch<React.SetStateAction<Link[]>>;
    activeTheme: Theme;
    setActiveTheme: React.Dispatch<React.SetStateAction<Theme>>;
    onResetUserType: () => void;
    onProfileSave: (profile: UserProfile) => void;
    onLinksSave: (links: Link[]) => void;
}

type Tab = 'links' | 'appearance';


export const Dashboard: React.FC<DashboardProps> = ({ 
    profile, setProfile, 
    links, setLinks, 
    activeTheme, setActiveTheme,
    onResetUserType,
    onProfileSave,
    onLinksSave
}) => {
    const [activeTab, setActiveTab] = useState<Tab>('links');
    
    // State for editing profile settings
    const [editedProfile, setEditedProfile] = useState<UserProfile>(profile);
    const [editedLinks, setEditedLinks] = useState<Link[]>(links);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setEditedProfile(profile);
    }, [profile]);
    
    useEffect(() => {
        setEditedLinks(links);
    }, [links]);


    const handleProfileEdit = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setEditedProfile(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handlePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
            if (!allowedTypes.includes(file.type)) {
                alert('Please select a valid image file (JPG, PNG, WEBP).');
                return;
            }
    
            const reader = new FileReader();
            reader.onload = (event) => {
                if (!event.target?.result) return;

                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const MAX_WIDTH = 512;
                    const MAX_HEIGHT = 512;
                    let width = img.width;
                    let height = img.height;
    
                    if (width > height) {
                        if (width > MAX_WIDTH) {
                            height *= MAX_WIDTH / width;
                            width = MAX_WIDTH;
                        }
                    } else {
                        if (height > MAX_HEIGHT) {
                            width *= MAX_HEIGHT / height;
                            height = MAX_HEIGHT;
                        }
                    }
                    
                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    if (!ctx) return;
                    
                    ctx.drawImage(img, 0, 0, width, height);
    
                    // Use JPEG for better compression for photos, with a quality of 90%
                    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
                    setEditedProfile(prev => ({ ...prev, profilePicture: dataUrl }));
                };
                img.src = event.target.result as string;
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSaveChanges = () => {
        onProfileSave(editedProfile);
    };

    const handleCancel = () => {
        setEditedProfile(profile);
    };

    const handleLinkChange = (id: string, field: 'title' | 'url', value: string) => {
        setEditedLinks(prev => prev.map(link => link.id === id ? { ...link, [field]: value } : link));
    };

    const addLink = () => {
        const newLink: Link = { id: Date.now().toString(), title: 'New Link', url: 'https://', clicks: 0 };
        setEditedLinks(prev => [...prev, newLink]);
    };
    
    const deleteLink = (id: string) => {
        if (window.confirm('Are you sure you want to delete this link?')) {
            setEditedLinks(prev => prev.filter(link => link.id !== id));
        }
    };
    
    const handleSaveLinks = () => {
        onLinksSave(editedLinks);
    };
    
    const handleCancelLinks = () => {
        setEditedLinks(links);
    };

    const haveLinksChanged = JSON.stringify(links) !== JSON.stringify(editedLinks);
    const haveProfileChanged = JSON.stringify(profile) !== JSON.stringify(editedProfile);

    return (
        <div className="p-4 md:p-6 lg:p-8 h-full overflow-y-auto bg-white dark:bg-gray-900">
            <div className="max-w-3xl mx-auto">
                <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 mb-6">
                    <div className="flex items-center">
                        <TabButton icon={<LinkIcon />} label="Links" isActive={activeTab === 'links'} onClick={() => setActiveTab('links')} />
                        <TabButton icon={<PaletteIcon />} label="Appearance" isActive={activeTab === 'appearance'} onClick={() => setActiveTab('appearance')} />
                    </div>
                    <button
                        onClick={onResetUserType}
                        className="flex items-center gap-2 text-gray-500 dark:text-gray-400 font-semibold py-2 px-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200 transition-all duration-300 text-sm"
                        title="Change Profile Type"
                    >
                        <SwitchHorizontalIcon />
                        <span className="hidden sm:inline">Change Profile Type</span>
                    </button>
                </div>

                {activeTab === 'links' && (
                    <section>
                        <button onClick={addLink} className="w-full bg-indigo-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-600 transition-colors duration-200 mb-6 shadow-lg">
                           + Add Link
                        </button>
                        
                        {haveLinksChanged && (
                            <div className="flex justify-end gap-4 my-4 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-inner">
                                <button onClick={handleCancelLinks} className="px-6 py-2 text-sm font-semibold bg-gray-200 dark:bg-gray-600 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                                    Cancel
                                </button>
                                <button onClick={handleSaveLinks} className="px-6 py-2 text-sm font-semibold bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors">
                                    Save Links
                                </button>
                            </div>
                        )}

                        <div className="space-y-4">
                            {editedLinks.map(link => (
                                <div key={link.id} className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                                    <input 
                                        type="text" 
                                        value={link.title} 
                                        onChange={e => handleLinkChange(link.id, 'title', e.target.value)} 
                                        className="w-full bg-transparent font-semibold mb-2 focus:outline-none"
                                        placeholder="Title"
                                    />
                                    <input 
                                        type="url" 
                                        value={link.url} 
                                        onChange={e => handleLinkChange(link.id, 'url', e.target.value)} 
                                        className="w-full bg-transparent text-sm text-gray-500 dark:text-gray-400 focus:outline-none"
                                        placeholder="YOUR URL"
                                    />
                                    <button onClick={() => deleteLink(link.id)} className="text-red-500 hover:text-red-700 mt-2 text-xs font-semibold">Remove</button>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {activeTab === 'appearance' && (
                    <section>
                        <div className="bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 p-4 sm:p-6 rounded-lg mb-6">
                            <h3 className="font-bold mb-4 text-xl">Profile Settings</h3>
                            <div className="flex flex-col items-center gap-4 mb-6">
                                <img 
                                    src={editedProfile.profilePicture || `https://ui-avatars.com/api/?name=${encodeURIComponent(editedProfile.name)}&background=random`} 
                                    alt="Profile Preview" 
                                    className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-gray-700 shadow-lg"
                                />
                                <input 
                                    type="file" 
                                    ref={fileInputRef} 
                                    hidden 
                                    accept="image/jpeg, image/png, image/webp" 
                                    onChange={handlePictureChange} 
                                />
                                <button 
                                    onClick={() => fileInputRef.current?.click()}
                                    className="px-4 py-2 text-sm font-semibold bg-gray-200 dark:bg-gray-700 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 dark:hover:shadow-purple-400/20"
                                >
                                    Choose from Gallery
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Name</label>
                                    <input 
                                        name="name" 
                                        value={editedProfile.name} 
                                        onChange={handleProfileEdit}
                                        className="w-full bg-gray-50 dark:bg-gray-800 p-2 rounded-md mt-1 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Username</label>
                                    <div className="relative mt-1">
                                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">@</span>
                                        <input 
                                            name="username" 
                                            value={editedProfile.username.replace('@', '')} 
                                            onChange={(e) => setEditedProfile(p => ({...p, username: `@${e.target.value.replace(/@/g, '')}`}))}
                                            className="w-full bg-gray-50 dark:bg-gray-800 p-2 pl-7 rounded-md border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                                            placeholder="yourusername"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Bio</label>
                                    <textarea 
                                        name="bio" 
                                        value={editedProfile.bio} 
                                        onChange={handleProfileEdit}
                                        className="w-full bg-gray-50 dark:bg-gray-800 p-2 rounded-md mt-1 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                                        placeholder="Tell us about yourself"
                                        rows={3}
                                    />
                                </div>
                            </div>
                            {haveProfileChanged && (
                                <div className="flex justify-end gap-4 mt-6">
                                    <button onClick={handleCancel} className="px-6 py-2 text-sm font-semibold bg-gray-200 dark:bg-gray-600 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                                        Cancel
                                    </button>
                                    <button onClick={handleSaveChanges} className="px-6 py-2 text-sm font-semibold bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors">
                                        Save Changes
                                    </button>
                                </div>
                            )}
                        </div>

                         <div className="bg-gray-100 dark:bg-gray-800 p-4 sm:p-6 rounded-lg">
                            <h3 className="font-bold mb-4 text-xl">Themes</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {THEMES.map(theme => (
                                    <button 
                                        key={theme.id} 
                                        onClick={() => setActiveTheme(theme)} 
                                        className={`h-24 rounded-lg relative overflow-hidden transition-transform duration-200 hover:scale-105 focus:outline-none ${activeTheme.id === theme.id ? 'ring-4 ring-indigo-500' : 'ring-2 ring-gray-300 dark:ring-gray-700'}`}
                                        title={theme.name}
                                    >
                                       <div 
                                            className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} ${theme.containerClass}`}
                                            style={{ backgroundImage: theme.backgroundUrl, backgroundSize: 'cover' }}
                                        />
                                       <span className="absolute bottom-2 left-2 text-white text-xs font-semibold backdrop-blur-sm bg-black/30 px-2 py-1 rounded">{theme.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                <div className="text-center mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                        Total Customization. Unlimited Links.
                    </h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400">
                        Control your link-in-bio page completely. Add all your links—from Instagram to GitHub—and customize the entire look.
                    </p>
                </div>

            </div>
        </div>
    );
};

const TabButton: React.FC<{icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void}> = ({ icon, label, isActive, onClick }) => (
    <button 
        onClick={onClick}
        className={`flex items-center gap-2 py-3 px-4 font-semibold border-b-2 transition-colors duration-200 ${
            isActive 
            ? 'text-indigo-500 border-indigo-500' 
            : 'text-gray-500 dark:text-gray-400 border-transparent hover:text-indigo-500 hover:border-indigo-500'
        }`}
    >
        {icon}
        <span className="hidden sm:inline">{label}</span>
    </button>
);