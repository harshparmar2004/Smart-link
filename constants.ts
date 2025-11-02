
import { Theme, Link } from './types';

const BTN_GLASS_WHITE = 'bg-white/20 backdrop-blur-md border border-white/30';
const BTN_HOVER_GLASS_WHITE = 'bg-white/30';
const TEXT_WHITE = 'text-white';

export const THEMES: Theme[] = [
  { 
    id: 'galactic-lavender', 
    name: 'Galactic Lavender', 
    animated: false, 
    gradient: 'bg-gradient-to-br from-[#6a5f9e] to-[#4c4f69]', 
    textColor: 'text-purple-100', 
    buttonColor: 'bg-[#7e75b1] border border-purple-300/20 shadow-lg shadow-black/25', 
    buttonTextColor: 'text-white font-semibold', 
    buttonHoverColor: 'bg-[#7067a0]',
    containerClass: 'font-sans' 
  },
  { id: 'cosmic-galaxy', name: 'Cosmic Galaxy', animated: true, gradient: 'bg-gray-900', textColor: TEXT_WHITE, buttonColor: BTN_GLASS_WHITE, buttonTextColor: TEXT_WHITE, buttonHoverColor: BTN_HOVER_GLASS_WHITE, 
    backgroundUrl: `url("https://www.transparenttextures.com/patterns/stardust.png"), radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%)`, 
    containerClass: 'animate-cosmic-galaxy [background-size:200px,cover]' },
  { id: 'hologram-grid', name: 'Hologram Grid', animated: true, gradient: 'bg-[#0a0a2a]', textColor: 'text-cyan-300', buttonColor: 'bg-cyan-400/20 border border-cyan-400', buttonTextColor: 'text-cyan-300', buttonHoverColor: 'bg-cyan-400/40',
    backgroundUrl: `linear-gradient(to bottom, transparent, transparent 49%, rgba(0,170,255,0.2) 50%, transparent 51%, transparent), linear-gradient(to right, transparent, transparent 49%, rgba(0,170,255,0.2) 50%, transparent 51%, transparent)`,
    containerClass: '[background-size:50px_50px] animate-neon-circuit' },
  { id: 'aurora-sky', name: 'Aurora Sky', animated: true, gradient: 'bg-gradient-to-r from-purple-400 via-pink-500 to-red-500', textColor: TEXT_WHITE, buttonColor: 'bg-white/30', buttonTextColor: TEXT_WHITE, buttonHoverColor: 'bg-white/50',
    containerClass: 'animate-aurora [background-size:400%_400%]' },
  { id: 'mech-chrome', name: 'Mech Chrome', animated: true, gradient: 'bg-gray-400', textColor: 'text-gray-900', buttonColor: 'bg-gray-800/80', buttonTextColor: TEXT_WHITE, buttonHoverColor: 'bg-gray-900',
    backgroundUrl: 'linear-gradient(90deg, #d1d5db, #f9fafb, #d1d5db)',
    containerClass: '[background-size:200%_100%] animate-mech-chrome' },
  { id: 'comic-burst', name: 'Comic Burst', animated: false, gradient: 'bg-yellow-300', textColor: 'text-blue-800', buttonColor: 'bg-red-500 border-4 border-black', buttonTextColor: TEXT_WHITE, buttonHoverColor: 'bg-red-600',
    backgroundUrl: `radial-gradient(circle, rgba(0,0,0,0.2) 2px, transparent 2px), radial-gradient(circle, rgba(0,0,0,0.2) 2px, transparent 2px)`,
    containerClass: '[background-size:20px_20px] [background-position:0_0,10px_10px]' },
  {
    id: 'volcanic-glow',
    name: 'Volcanic Glow',
    animated: true,
    gradient: 'bg-black',
    textColor: 'text-gray-100',
    buttonColor: 'bg-gradient-to-r from-orange-500 to-red-500 shadow-lg shadow-orange-500/30',
    buttonTextColor: 'text-white font-bold',
    buttonHoverColor: 'brightness-110',
    containerClass: ''
  },
  {
    id: 'cyberpunk-glow',
    name: 'Cyberpunk Glow',
    animated: true,
    gradient: 'bg-[#0d0d1f]',
    backgroundUrl: 'linear-gradient(rgba(236,72,153,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.1) 1px, transparent 1px)',
    textColor: 'text-pink-400',
    buttonColor: 'bg-blue-500/10 border border-blue-400 backdrop-blur-sm',
    buttonTextColor: 'text-blue-300',
    buttonHoverColor: 'bg-blue-500/20',
    containerClass: '[background-size:2rem_2rem]'
  },
  {
    id: 'earthy-modern',
    name: 'Earthy Modern',
    animated: false,
    gradient: 'bg-[#4a5759]',
    backgroundUrl: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")',
    textColor: 'text-[#f2e9e4]',
    buttonColor: 'bg-[#d46a52]',
    buttonTextColor: 'text-[#22223b]',
    buttonHoverColor: 'bg-[#c05a42]'
  },
  {
    id: 'retro-arcade',
    name: 'Retro Arcade',
    animated: false,
    gradient: 'bg-[#0d0221]',
    backgroundUrl: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
    textColor: 'text-yellow-300',
    buttonColor: 'bg-blue-600 border-b-4 border-blue-800 active:border-b-2',
    buttonTextColor: TEXT_WHITE,
    buttonHoverColor: 'bg-blue-500',
    containerClass: '[background-size:2rem_2rem] font-mono'
  },
  {
    id: 'oceanic-depth',
    name: 'Oceanic Depth',
    animated: true,
    gradient: 'bg-gradient-to-br from-[#001233] to-[#00234D]',
    textColor: 'text-teal-200',
    buttonColor: 'bg-teal-500/20 backdrop-blur-md border border-teal-400/50',
    buttonTextColor: 'text-teal-100',
    buttonHoverColor: 'bg-teal-500/40',
    containerClass: 'relative overflow-hidden'
  },
  {
    id: 'zen-garden',
    name: 'Zen Garden',
    animated: false,
    gradient: 'bg-[#f4f1de]',
    backgroundUrl: 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")',
    textColor: 'text-[#3d405b]',
    buttonColor: 'bg-[#81b29a] shadow-md',
    buttonTextColor: TEXT_WHITE,
    buttonHoverColor: 'bg-[#6a998a]'
  },
  {
    id: 'neon-pulse',
    name: 'Neon Pulse',
    animated: true,
    gradient: 'bg-[#1a111a]',
    backgroundUrl: 'radial-gradient(circle at center, rgba(255, 0, 127, 0.1) 0%, transparent 60%)',
    textColor: 'text-pink-100',
    buttonColor: 'bg-pink-500/10 backdrop-blur-sm border border-pink-500/50',
    buttonTextColor: 'text-pink-200 font-bold',
    buttonHoverColor: 'bg-pink-500/20',
    containerClass: ''
  },
  {
    id: 'digital-diva',
    name: 'Digital Diva',
    animated: true,
    gradient: 'bg-gradient-to-br from-[#0d0221] via-[#2d0f3a] to-[#0d0221]',
    textColor: 'text-gray-100',
    buttonColor: 'bg-gradient-to-r from-fuchsia-600 to-pink-600 shadow-lg shadow-fuchsia-500/30',
    buttonTextColor: 'text-white font-bold',
    buttonHoverColor: 'brightness-125',
    containerClass: 'font-serif relative overflow-hidden'
  },
  {
    id: 'cyber-wave',
    name: 'Cyber Wave',
    animated: true,
    gradient: 'bg-[#0a0518]',
    backgroundUrl: 'linear-gradient(rgba(192, 132, 252, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px)',
    textColor: 'text-gray-200',
    buttonColor: 'bg-gradient-to-r from-purple-600/30 to-blue-600/30 backdrop-blur-sm border border-purple-400/60 shadow-lg shadow-purple-500/10',
    buttonTextColor: 'text-gray-100 font-semibold',
    buttonHoverColor: 'brightness-125',
    containerClass: '[background-size:2rem_2rem]'
  },
  {
    id: 'neon-grid',
    name: 'Neon Grid',
    animated: true,
    gradient: 'bg-black',
    textColor: 'text-white',
    buttonColor: 'bg-gradient-to-r from-fuchsia-600/40 to-purple-600/40 backdrop-blur-md border border-fuchsia-500/50',
    buttonTextColor: 'text-white font-bold',
    buttonHoverColor: 'bg-fuchsia-500/30',
    containerClass: 'relative overflow-hidden'
  },
  {
    id: 'matrix-green',
    name: 'Matrix Green',
    animated: true,
    gradient: 'bg-black',
    backgroundUrl: 'linear-gradient(rgba(0, 255, 0, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 0, 0.05) 1px, transparent 1px)',
    textColor: 'text-green-400',
    buttonColor: 'bg-green-500/10 border border-green-400 backdrop-blur-sm shadow-lg shadow-green-500/10',
    buttonTextColor: 'text-green-300 font-mono font-bold',
    buttonHoverColor: 'bg-green-500/20',
    containerClass: '[background-size:2rem_2rem] font-mono'
  },
  {
    id: 'pastel-dream',
    name: 'Pastel Dream',
    animated: true,
    gradient: 'bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-300',
    textColor: 'text-gray-800',
    buttonColor: 'bg-white/40 backdrop-blur-md border border-white/60 shadow-lg shadow-black/10',
    buttonTextColor: 'text-gray-800 font-semibold',
    buttonHoverColor: 'bg-white/60',
    containerClass: 'animate-aurora [background-size:400%_400%]'
  },
  {
    id: 'liquid-dream',
    name: 'Liquid Dream',
    animated: true,
    gradient: 'bg-gradient-to-br from-sky-400 via-rose-400 to-lime-400',
    textColor: 'text-white',
    buttonColor: 'bg-black/20 backdrop-blur-md border border-white/30 shadow-lg',
    buttonTextColor: 'text-white font-semibold',
    buttonHoverColor: 'bg-black/30',
    containerClass: 'animate-aurora [background-size:400%_400%]'
  },
  {
    id: 'digital-rain',
    name: 'Digital Rain',
    animated: true,
    gradient: 'bg-[#020a1a]',
    backgroundUrl: 'linear-gradient(transparent, rgba(59, 130, 246, 0.5), transparent)',
    textColor: 'text-blue-200',
    buttonColor: 'bg-blue-500/10 backdrop-blur-sm border border-blue-400',
    buttonTextColor: 'text-blue-200',
    buttonHoverColor: 'bg-blue-500/20',
    containerClass: 'animate-rain [background-size:3px_150px]'
  },
  {
    id: 'soft-pop',
    name: 'Soft Pop',
    animated: false,
    gradient: 'bg-[#f0e8f8]',
    textColor: 'text-gray-800',
    buttonColor: 'bg-purple-400 shadow-lg shadow-purple-500/30 border-b-4 border-purple-600 active:border-b-0 active:mt-1',
    buttonTextColor: 'text-white font-bold',
    buttonHoverColor: 'bg-purple-500'
  },
  {
    id: 'minty-fresh',
    name: 'Minty Fresh',
    animated: false,
    gradient: 'bg-gradient-to-br from-green-200 to-cyan-200',
    textColor: 'text-gray-700',
    buttonColor: 'bg-white shadow-md',
    buttonTextColor: 'text-green-700 font-semibold',
    buttonHoverColor: 'bg-green-100'
  },
  {
    id: 'claymorphism-soft',
    name: 'Claymorphism Soft',
    animated: false,
    gradient: 'bg-indigo-200',
    textColor: 'text-indigo-900',
    buttonColor: 'bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg border-b-4 border-white',
    buttonTextColor: 'text-indigo-800 font-bold',
    buttonHoverColor: 'bg-white'
  },
  {
    id: 'blush-pink',
    name: 'Blush Pink',
    animated: false,
    gradient: 'bg-[#F9E2E2]',
    textColor: 'text-gray-800',
    buttonColor: 'bg-white shadow',
    buttonTextColor: 'text-pink-800',
    buttonHoverColor: 'bg-pink-100'
  },
  {
    id: 'classic-white',
    name: 'Classic White',
    animated: false,
    gradient: 'bg-white',
    textColor: 'text-black',
    buttonColor: 'bg-transparent border-2 border-black',
    buttonTextColor: 'text-black font-bold hover:text-white',
    buttonHoverColor: 'bg-black'
  },
  {
    id: 'gradient-sunset',
    name: 'Gradient Sunset',
    animated: true,
    gradient: 'bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500',
    textColor: 'text-white',
    buttonColor: 'bg-white/30 backdrop-blur-md',
    buttonTextColor: 'text-white font-bold',
    buttonHoverColor: 'bg-white/40',
    containerClass: 'animate-aurora [background-size:400%_400%]'
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    animated: true,
    gradient: 'bg-gradient-to-r from-cyan-300 to-blue-400',
    textColor: 'text-white',
    buttonColor: 'bg-white/50 backdrop-blur-md',
    buttonTextColor: 'text-blue-800 font-bold',
    buttonHoverColor: 'bg-white/70',
    containerClass: 'animate-aurora [background-size:400%_400%]'
  },
  {
    id: 'lavender-haze',
    name: 'Lavender Haze',
    animated: false,
    gradient: 'bg-purple-200',
    textColor: 'text-purple-900',
    buttonColor: 'bg-purple-500',
    buttonTextColor: 'text-white font-bold',
    buttonHoverColor: 'bg-purple-600'
  },
  {
    id: 'rainbow-splash',
    name: 'Rainbow Splash',
    animated: true,
    gradient: 'bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500',
    textColor: 'text-white',
    buttonColor: 'bg-black/30 backdrop-blur-md',
    buttonTextColor: 'text-white font-bold',
    buttonHoverColor: 'bg-black/40',
    containerClass: 'animate-aurora [background-size:400%_400%]'
  },
  {
    id: 'code-mainframe',
    name: 'Code Mainframe',
    animated: false,
    gradient: 'bg-[#1a1a1a]',
    backgroundUrl: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")',
    textColor: 'text-gray-300',
    buttonColor: 'bg-[#333] border-b-4 border-black active:border-b-2',
    buttonTextColor: 'text-lime-400 font-mono',
    buttonHoverColor: 'bg-[#444]',
    containerClass: 'font-mono'
  },
  {
    id: 'neobar-glass-liquid',
    name: 'Neobar Glass Liquid',
    animated: true,
    gradient: 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900',
    textColor: 'text-purple-200',
    buttonColor: 'bg-white/5 backdrop-blur-xl border border-purple-400/20 shadow-xl shadow-black/40',
    buttonTextColor: 'text-white font-bold',
    buttonHoverColor: 'bg-white/10 border-purple-400/50',
    containerClass: 'animate-aurora [background-size:200%_200%]'
  },
];

export const CREATOR_LINKS: Link[] = [
    { id: 'cl1', title: '📸 Instagram', url: '', clicks: 0 },
    { id: 'cl2', title: '👻 Snapchat', url: '', clicks: 0 },
    { id: 'cl3', title: '🎥 YouTube', url: '', clicks: 0 },
    { id: 'cl4', title: '✈️ Telegram', url: '', clicks: 0 },
    { id: 'cl5', title: '👍 Facebook', url: '', clicks: 0 },
    { id: 'cl6', title: '🎁 My Wishlist', url: '', clicks: 0 },
    { id: 'cl7', title: '💼 Personal Work', url: '', clicks: 0 },
];

export const DEVELOPER_LINKS: Link[] = [
    { id: 'dl1', title: '🏆 Achievements / Latest Project', url: '', clicks: 0 },
    { id: 'dl2', title: '🐦 Twitter (X)', url: '', clicks: 0 },
    { id: 'dl3', title: '🔗 LinkedIn', url: '', clicks: 0 },
    { id: 'dl4', title: '🐙 GitHub', url: '', clicks: 0 },
    { id: 'dl5', title: '🚀 The Very Latest Project', url: '', clicks: 0 },
    { id: 'dl6', title: '💼 Portfolio Website / Resume', url: '', clicks: 0 },
    { id: 'dl7', title: '💬 Discord', url: '', clicks: 0 },
];

export const PERSONAL_LINKS: Link[] = [
    { id: 'pl1', title: '📸 Instagram', url: '', clicks: 0 },
    { id: 'pl2', title: '👍 Facebook', url: '', clicks: 0 },
    { id: 'pl3', title: '👻 Snapchat', url: '', clicks: 0 },
    { id: 'pl4', title: '📩 Email Me', url: '', clicks: 0 },
    { id: 'pl5', title: '👤 Personal Project', url: '', clicks: 0 },
    { id: 'pl6', title: '💼 Work Website', url: '', clicks: 0 },
];
