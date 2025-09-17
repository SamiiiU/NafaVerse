import { useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Menu, Globe, User, Settings, Coins } from 'lucide-react';
import { LoginModal } from './LoginModal';
import { NafaVerseLogo } from './NafaVerseLogo';

interface NavigationProps {
  onLoginClick: () => void;
  isUrdu: boolean;
  onLanguageToggle: () => void;
  onNavigation: (section: string) => void;
  currentPage: string;
}

export function Navigation({ onLoginClick, isUrdu, onLanguageToggle, onNavigation, currentPage }: NavigationProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = isUrdu 
    ? ['Ghar', 'Features', 'Hmare Bare Mein', 'Rabta']
    : ['Home', 'Features', 'About', 'Contact'];
  
  const navSections = ['home', 'features', 'about', 'contact'];

  return (
    <>
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#164E63] backdrop-blur-sm border-b border-[#00B8A9]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <NafaVerseLogo size="sm" animated />
              <span className="text-white text-xl bg-gradient-to-r from-[#00B8A9] to-[#FFD700] bg-clip-text text-transparent">
                NafaVerse
              </span>
            </div>

            {/* Center Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => onNavigation(navSections[index])}
                  className={`transition-all duration-200 px-3 py-2 rounded-lg hover:bg-white/10 ${
                    currentPage === navSections[index] 
                      ? 'text-[#00B8A9] bg-white/5' 
                      : 'text-white/80 hover:text-[#00B8A9]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              {/* Language Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={onLanguageToggle}
                className="text-white/80 hover:text-[#FFD700] hover:bg-white/10 transition-all duration-200"
              >
                <Globe className="w-4 h-4 mr-2" />
                {isUrdu ? 'English' : 'Urdu'}
              </Button>

              {/* Login/Signup */}
              <div className="hidden md:flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onLoginClick}
                  className="text-white/80 hover:text-white hover:bg-white/10"
                >
                  {isUrdu ? 'Login' : 'Login'}
                </Button>
                <Button
                  size="sm"
                  onClick={onLoginClick}
                  className="bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] hover:from-[#A78BFA]/90 hover:to-[#60A5FA]/90 text-white transition-all duration-200"
                >
                  {isUrdu ? 'Sign Up' : 'Sign Up'}
                </Button>
              </div>

              {/* Mobile Menu */}
              <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="md:hidden text-white hover:bg-white/10"
                  >
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] border-[#00B8A9]/20 text-white">
                  <SheetHeader>
                    <SheetTitle className="text-white text-lg">
                      {isUrdu ? 'Menu' : 'Menu'}
                    </SheetTitle>
                    <SheetDescription className="text-white/60">
                      {isUrdu ? 'Navigation options aur settings' : 'Navigation options and settings'}
                    </SheetDescription>
                  </SheetHeader>
                  <MobileSidebar 
                    navItems={navItems}
                    navSections={navSections}
                    onLoginClick={onLoginClick}
                    onNavigation={onNavigation}
                    isUrdu={isUrdu}
                  />
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Left Side Dashboard Panel */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="sm" 
            className="fixed left-4 top-20 z-40 bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] hover:from-[#A78BFA]/90 hover:to-[#60A5FA]/90 text-white border border-[#A78BFA]/20 shadow-lg transition-all duration-200"
          >
            <User className="w-4 h-4" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] border-[#00B8A9]/20 w-80 text-white">
          <SheetHeader>
            <SheetTitle className="text-white text-lg">
              {isUrdu ? 'Dashboard' : 'Dashboard'}
            </SheetTitle>
            <SheetDescription className="text-white/60">
              {isUrdu ? 'Apni profile aur progress dekhein' : 'View your profile and progress'}
            </SheetDescription>
          </SheetHeader>
          <DashboardPanel isUrdu={isUrdu} onLoginClick={onLoginClick} />
        </SheetContent>
      </Sheet>
    </>
  );
}

function MobileSidebar({ navItems, navSections, onLoginClick, onNavigation, isUrdu }: { 
  navItems: string[];
  navSections: string[];
  onLoginClick: () => void;
  onNavigation: (section: string) => void;
  isUrdu: boolean;
}) {
  return (
    <div className="flex flex-col space-y-6 pt-6">
      <div className="space-y-3">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={() => onNavigation(navSections[index])}
            className="block w-full text-left text-white/80 hover:text-[#00B8A9] hover:bg-white/5 px-3 py-2 rounded-lg transition-all duration-200"
          >
            {item}
          </button>
        ))}
      </div>
      
      <div className="border-t border-[#00B8A9]/20 pt-4 space-y-3">
        <Button
          variant="ghost"
          onClick={onLoginClick}
          className="w-full justify-start text-white/80 hover:text-white hover:bg-white/10"
        >
          {isUrdu ? 'Login' : 'Login'}
        </Button>
        <Button
          onClick={onLoginClick}
          className="w-full bg-gradient-to-r from-[#00B8A9] to-[#FFD700] hover:from-[#00B8A9]/90 hover:to-[#FFD700]/90 text-white"
        >
          {isUrdu ? 'Sign Up' : 'Sign Up'}
        </Button>
      </div>
    </div>
  );
}

function DashboardPanel({ isUrdu, onLoginClick }: { 
  isUrdu: boolean; 
  onLoginClick: () => void;
}) {
  return (
    <div className="space-y-6 pt-4">
      {/* User Profile Section */}
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-[#A78BFA] to-[#60A5FA] rounded-full mx-auto mb-3 flex items-center justify-center shadow-lg">
          <User className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-white text-lg">
          {isUrdu ? 'Guest User' : 'Guest User'}
        </h3>
        <p className="text-white/60 text-sm">
          {isUrdu ? 'Apna journey shuru karein' : 'Start your journey'}
        </p>
      </div>

      {/* Progress Card */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-[#00B8A9]/10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-white/80 text-sm">
            {isUrdu ? 'Coins Balance' : 'Coins Balance'}
          </span>
          <Coins className="w-5 h-5 text-[#FFD700]" />
        </div>
        <div className="text-3xl text-white mb-3">0</div>
        <div className="w-full bg-white/10 rounded-full h-2">
          <div className="bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] h-2 rounded-full w-0 transition-all duration-500"></div>
        </div>
        <p className="text-white/50 text-xs mt-2">
          {isUrdu ? 'Quiz complete karke coins kamayein' : 'Complete quizzes to earn coins'}
        </p>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <Button
          variant="ghost"
          className="w-full justify-start text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200"
        >
          <Settings className="w-4 h-4 mr-3" />
          {isUrdu ? 'Settings' : 'Settings'}
        </Button>
        
        <Button
          onClick={onLoginClick}
          className="w-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] hover:from-[#A78BFA]/90 hover:to-[#60A5FA]/90 text-white transition-all duration-200"
        >
          {isUrdu ? 'Login / Sign Up' : 'Login / Sign Up'}
        </Button>
      </div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/5 rounded-lg p-3 text-center">
          <div className="text-lg text-[#00B8A9]">0</div>
          <div className="text-xs text-white/60">
            {isUrdu ? 'Lessons' : 'Lessons'}
          </div>
        </div>
        <div className="bg-white/5 rounded-lg p-3 text-center">
          <div className="text-lg text-[#FFD700]">0</div>
          <div className="text-xs text-white/60">
            {isUrdu ? 'Achievements' : 'Achievements'}
          </div>
        </div>
      </div>
    </div>
  );
}