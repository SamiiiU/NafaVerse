import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Eye, EyeOff } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  isUrdu: boolean;
}

export function LoginModal({ isOpen, onClose, isUrdu }: LoginModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    onClose();
  };

  const content = isUrdu ? {
    welcomeBack: 'NafaVerse mein wapsi',
    welcomeNew: 'NafaVerse mein khush amdeed',
    subtitle: 'Apni financial literacy ka safar jari rakhen',
    subtitleNew: 'Apni financial literacy ka safar shuru karein',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Password Confirm Karein',
    name: 'Pura Naam',
    forgotPassword: 'Password bhool gaye?',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    noAccount: 'Account nahi hai?',
    hasAccount: 'Account hai?',
    orContinue: 'Ya continue karein'
  } : {
    welcomeBack: 'Welcome back to NafaVerse',
    welcomeNew: 'Welcome to NafaVerse',
    subtitle: 'Continue your financial literacy journey',
    subtitleNew: 'Start your financial literacy journey',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    name: 'Full Name',
    forgotPassword: 'Forgot Password?',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    noAccount: "Don't have an account?",
    hasAccount: 'Already have an account?',
    orContinue: 'Or continue with'
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-gradient-to-br from-[#0F0A2E] to-[#1E1B4B] border-[#8B5CF6]/20 text-white">
        <DialogHeader className="text-center space-y-3">
          <DialogTitle className="text-2xl bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] bg-clip-text text-transparent">
            {isSignUp ? content.welcomeNew : content.welcomeBack}
          </DialogTitle>
          <DialogDescription className="text-white/70">
            {isSignUp ? content.subtitleNew : content.subtitle}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white/80">
                {content.name}
              </Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="bg-white/5 border-[#A78BFA]/30 text-white placeholder:text-white/50 focus:border-[#A78BFA] transition-colors"
                required={isSignUp}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-white/80">
              {content.email}
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="bg-white/5 border-[#A78BFA]/30 text-white placeholder:text-white/50 focus:border-[#A78BFA] transition-colors"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-white/80">
              {content.password}
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                className="bg-white/5 border-[#A78BFA]/30 text-white placeholder:text-white/50 focus:border-[#A78BFA] transition-colors pr-10"
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-auto p-1 text-white/60 hover:text-white"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          {isSignUp && (
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-white/80">
                {content.confirmPassword}
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                className="bg-white/5 border-[#A78BFA]/30 text-white placeholder:text-white/50 focus:border-[#A78BFA] transition-colors"
                required={isSignUp}
              />
            </div>
          )}

          {!isSignUp && (
            <div className="text-right">
              <button
                type="button"
                className="text-[#A78BFA] hover:text-[#FFD700] text-sm transition-colors"
              >
                {content.forgotPassword}
              </button>
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] hover:from-[#A78BFA]/90 hover:to-[#60A5FA]/90 text-white transition-all duration-200"
          >
            {isSignUp ? content.signUp : content.signIn}
          </Button>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-[#A78BFA] hover:text-[#FFD700] text-sm transition-colors"
            >
              {isSignUp ? content.hasAccount : content.noAccount}{' '}
              <span className="underline">
                {isSignUp ? content.signIn : content.signUp}
              </span>
            </button>
          </div>

          <div className="relative">
            <Separator className="bg-[#8B5CF6]/30" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#0F0A2E] to-[#1E1B4B] px-4 text-white/60 text-sm">
              {content.orContinue}
            </span>
          </div>

          <div className="space-y-3">
            <Button
              type="button"
              variant="outline"
              className="w-full border-[#8B5CF6]/40 bg-white/5 text-white hover:bg-[#8B5CF6]/20 hover:border-[#8B5CF6] transition-all duration-200 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-white">Continue with Google</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full border-[#8B5CF6]/40 bg-white/5 text-white hover:bg-[#8B5CF6]/20 hover:border-[#8B5CF6] transition-all duration-200 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span className="text-white">Continue with Facebook</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full border-[#8B5CF6]/40 bg-white/5 text-white hover:bg-[#8B5CF6]/20 hover:border-[#8B5CF6] transition-all duration-200 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <span className="text-white">Continue with Apple</span>
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}