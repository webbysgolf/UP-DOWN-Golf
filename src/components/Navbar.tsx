import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, User, Shield, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  activeSection: string;
  scrollTo: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isAdmin, setIsAdmin, activeSection, scrollTo }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', labelZh: '首页' },
    { id: 'about', label: 'About', labelZh: '关于' },
    { id: 'trackman', label: 'TrackMan', labelZh: '科技' },
    { id: 'juniors', label: 'Juniors', labelZh: '青少' },
    { id: 'alp', label: 'ALP', labelZh: '飞跃' },
    { id: 'camps', label: 'Camps', labelZh: '训练营' },
    { id: 'coaches', label: 'Coaches', labelZh: '教练' },
    { id: 'portal', label: 'Members', labelZh: '会员' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-golf-dark/95 backdrop-blur-md text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('home')}>
            <div className="w-10 h-10 bg-golf-cyan rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-white fill-current">
                <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tighter block leading-none">UP & DOWN</span>
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-60">Golf Academy</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm font-medium transition-colors hover:text-golf-cyan ${
                  activeSection === item.id ? 'text-golf-cyan' : 'text-white/70'
                }`}
              >
                <span className="block">{item.label}</span>
                <span className="text-[10px] opacity-50 block -mt-1">{item.labelZh}</span>
              </button>
            ))}
            <button
              onClick={() => setIsAdmin(!isAdmin)}
              className={`p-2 rounded-full transition-colors ${
                isAdmin ? 'bg-golf-cyan text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
              title={isAdmin ? "Exit Admin Mode" : "Enter Admin Mode"}
            >
              {isAdmin ? <ShieldAlert size={20} /> : <Shield size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setIsAdmin(!isAdmin)}
              className={`p-2 rounded-full ${isAdmin ? 'text-golf-cyan' : 'text-white/70'}`}
            >
              {isAdmin ? <ShieldAlert size={20} /> : <Shield size={20} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-golf-dark border-t border-white/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollTo(item.id);
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-4 text-base font-medium text-white/80 hover:text-golf-cyan hover:bg-white/5 rounded-lg"
                >
                  <div className="flex justify-between items-center">
                    <span>{item.label}</span>
                    <span className="text-xs opacity-40">{item.labelZh}</span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
