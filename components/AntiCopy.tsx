
'use client';
import { useEffect } from 'react';

export default function AntiCopy() {
  useEffect(() => {
    const onCopy = (e: ClipboardEvent) => { e.preventDefault(); };
    const onContext = (e: MouseEvent) => { e.preventDefault(); };
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((e.ctrlKey && ['c','s','p'].includes(k)) || k === 'printscreen') {
        e.preventDefault();
        const overlay = document.createElement('div');
        overlay.style.position='fixed'; overlay.style.inset='0'; overlay.style.background='#000'; overlay.style.opacity='1'; overlay.style.zIndex='9999';
        document.body.appendChild(overlay);
        setTimeout(()=> overlay.remove(), 1200);
      }
    };
    document.addEventListener('copy', onCopy);
    document.addEventListener('contextmenu', onContext);
    document.addEventListener('keydown', onKey);
    document.body.classList.add('noselect');
    return () => {
      document.removeEventListener('copy', onCopy);
      document.removeEventListener('contextmenu', onContext);
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('noselect');
    };
  }, []);
  return null;
}
