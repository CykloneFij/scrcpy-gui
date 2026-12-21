import React from 'react';
import { X, Info, Github, Youtube, Globe, Coffee, Heart } from 'lucide-react';
import { useI18n } from '../i18n';

interface AboutModalProps {
    isOpen: boolean;
    onClose: () => void;
    version: string;
}

export default function AboutModal({ isOpen, onClose, version }: AboutModalProps) {
    const { t } = useI18n();
    if (!isOpen) return null;

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div
            className="fixed inset-0 z-[300] flex items-center justify-center p-6 sm:p-8"
            onClick={handleBackdropClick}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-md animate-in fade-in duration-300"></div>

            {/* Modal Container */}
            <div className="relative w-full max-w-md bg-zinc-950/90 border border-primary/30 rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] overflow-hidden animate-in zoom-in-95 fade-in duration-300 flex flex-col backdrop-blur-2xl">

                {/* Decorative Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-radial-gradient from-current via-transparent to-transparent opacity-20 blur-3xl pointer-events-none"></div>
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-current to-transparent opacity-40" style={{ color: 'var(--primary)' }}></div>

                {/* Close Button */}
                <div className="absolute top-4 right-4 z-10">
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl text-zinc-500 hover:text-white hover:bg-white/5 transition-all active:scale-90"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-8 pb-4 flex flex-col items-center text-center pt-12">
                    {/* Icon */}
                    <div className="w-16 h-16 rounded-2xl bg-primary/5 border border-primary/30 flex items-center justify-center mb-6 shadow-lg shadow-black/20">
                        <Info size={32} className="text-primary" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-black italic uppercase tracking-tighter text-white mb-3">
                        {t('footer.aboutScrcpyGui')}
                    </h3>

                    {/* Links */}
                    <div className="flex gap-8 mt-2">
                        <a href="https://github.com/kil0bit-kb" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 group">
                            <Github size={16} className="text-zinc-600 group-hover:text-white transition-colors" />
                            <span className="text-[9px] font-bold text-zinc-600 group-hover:text-white uppercase tracking-wider">{t('footer.github')}</span>
                        </a>
                        <a href="https://www.youtube.com/@kilObit" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 group">
                            <Youtube size={16} className="text-zinc-600 group-hover:text-white transition-colors" />
                            <span className="text-[9px] font-bold text-zinc-600 group-hover:text-white uppercase tracking-wider">{t('footer.youtube')}</span>
                        </a>
                        <a href="https://kil0bit.blogspot.com/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 group">
                            <Globe size={16} className="text-zinc-600 group-hover:text-white transition-colors" />
                            <span className="text-[9px] font-bold text-zinc-600 group-hover:text-white uppercase tracking-wider">{t('footer.website')}</span>
                        </a>
                        <a href="https://www.patreon.com/cw/KB_kilObit" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 group">
                            <Coffee size={16} className="text-primary group-hover:text-primary/80 transition-colors animate-pulse" />
                            <span className="text-[9px] font-bold text-primary group-hover:text-primary/80 uppercase tracking-wider">{t('footer.support')}</span>
                        </a>
                    </div>

                    {/* Tech Attributions */}
                    <div className="pt-6 flex flex-wrap justify-center gap-x-5 gap-y-1.5 opacity-40 hover:opacity-100 transition-opacity divide-x divide-zinc-800">
                        <div className="flex items-center gap-1.5 pl-5 first:pl-0">
                            <span className="text-[8px] font-black uppercase text-zinc-500 tracking-tighter">{t('footer.core')}</span>
                            <a href="https://github.com/Genymobile/scrcpy" target="_blank" rel="noopener noreferrer" className="text-[9px] font-black text-zinc-400 hover:text-primary transition-colors hover:underline underline-offset-2">scrcpy</a>
                        </div>
                        <div className="flex items-center gap-1.5 pl-5">
                            <span className="text-[8px] font-black uppercase text-zinc-500 tracking-tighter">{t('footer.client')}</span>
                            <a href="https://tauri.app/" target="_blank" rel="noopener noreferrer" className="text-[9px] font-black text-zinc-400 hover:text-primary transition-colors hover:underline underline-offset-2">Tauri</a>
                        </div>
                        <div className="flex items-center gap-1.5 pl-5">
                            <span className="text-[8px] font-black uppercase text-zinc-500 tracking-tighter">{t('footer.ui')}</span>
                            <a href="https://react.dev/" target="_blank" rel="noopener noreferrer" className="text-[9px] font-black text-zinc-400 hover:text-primary transition-colors hover:underline underline-offset-2">React</a>
                        </div>
                        <div className="flex items-center gap-1.5 pl-5">
                            <span className="text-[8px] font-black uppercase text-zinc-500 tracking-tighter">{t('footer.assets')}</span>
                            <a href="https://lucide.dev/" target="_blank" rel="noopener noreferrer" className="text-[9px] font-black text-zinc-400 hover:text-primary transition-colors hover:underline underline-offset-2">Lucide</a>
                        </div>
                    </div>

                    {/* Version line */}
                    <div className="text-[10px] text-zinc-600 flex items-center gap-1 mt-4">
                        {t('footer.appVersion', { version })} <Heart size={10} className="text-red-500 fill-red-500" /> {t('footer.byKb')}
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="p-4 pt-2">
                    <button
                        onClick={onClose}
                        className="w-full py-4 bg-primary text-on-primary rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-95 shadow-[0_10px_30px_-5px_rgba(139,92,246,0.3)]"
                    >
                        {t('common.close')}
                    </button>
                </div>
            </div>
        </div>
    );
}
