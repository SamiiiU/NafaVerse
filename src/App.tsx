import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Navigation } from './components/Navigation';
import { LoginModal } from './components/LoginModal';
import { InteractiveGraph } from './components/InteractiveGraph';
import { InteractiveLearnPlayEarn } from './components/InteractiveLearnPlayEarn';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { 
  TrendingUp, 
  Brain, 
  Target, 
  Gamepad2, 
  Trophy, 
  Coins,
  Play,
  ArrowRight,
  Sparkles,
  BookOpen,
  Award,
  Zap
} from 'lucide-react';

export default function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isUrdu, setIsUrdu] = useState(false);
  const [coinCount, setCoinCount] = useState(0);
  const [currentPage, setCurrentPage] = useState('home');
  
  // Refs for navigation
  const heroRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLElement>(null);

  const handleGetStarted = () => {
    // Coin animation effect
    setCoinCount(prev => prev + 10);
    setIsLoginModalOpen(true);
  };

  // Navigation handler
  const handleNavigation = (section: string) => {
    if (currentPage !== 'home' && (section === 'home' || section === 'features')) {
      // If we're not on home page, first navigate to home then scroll
      setCurrentPage('home');
      setTimeout(() => {
        if (section === 'home') {
          heroRef.current?.scrollIntoView({ behavior: 'smooth' });
        } else if (section === 'features') {
          journeyRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (currentPage === 'home') {
      // If we're on home page, scroll directly
      if (section === 'home') {
        heroRef.current?.scrollIntoView({ behavior: 'smooth' });
      } else if (section === 'features') {
        journeyRef.current?.scrollIntoView({ behavior: 'smooth' });
      } else {
        setCurrentPage(section);
      }
    } else {
      // For other pages
      setCurrentPage(section);
    }
  };

  const content = isUrdu ? {
    // Hero Frame
    heroTitle: "NAFAVERSE mein Khush Amdeed",
    heroSubtitle: "AI ke saath Finance seekhiye aur Master baniye",
    heroSubtext: "Pakistan ka pehla AI-powered financial literacy platform jo Islamic finance ke principles aur cutting-edge technology ko milata hai.",
    getStarted: "Shuru Kariye",
    stillThinking: "Abhi bhi soch rahe hain? Abhi shuru kariye",
    
    // Journey Frame  
    journeyTitle: "Financial Freedom ka Safar",
    journeySubtitle: "Teen aasan steps mein apna financial future badliye",
    understand: "Samjhiye",
    understandDesc: "Interactive content ke zariye investment ki basics seekhiye",
    simulate: "Practice Kariye", 
    simulateDesc: "Virtual portfolios ke saath real-time market scenarios practice kariye",
    grow: "Badhiye",
    growDesc: "Confidence ke saath execute kariye aur apni progress track kariye",
    readyToStart: "Shuru karnay ke liye ready hain? Aaj hi join kariye →",
    
    // Learn Play Earn Frame
    learnTitle: "Seekhiye. Kheliye. Kamaiye.",
    learnSubtitle: "Apni financial IQ badhayiye aur rewards jeetiye",
    takeQuiz: "Quiz liye →",
    
    // Final CTA Frame
    finalTitle: "Apna Financial Future Transform karnay ke liye Ready hain?",
    finalSubtitle: "Aaj hi NafaVerse join kariye aur Islamic principles aur AI guidance ke saath financial independence ka safar shuru kariye",
    startTrial: "Free Trial Shuru Kariye",
    joinCommunity: "Community Join Kariye"
  } : {
    // Hero Frame
    heroTitle: "Welcome to NAFAVERSE",
    heroSubtitle: "Master Finance with AI-Powered Learning", 
    heroSubtext: "Pakistan's first isometric financial literacy platform combining Islamic finance principles with cutting-edge technology.",
    getStarted: "Get Started",
    stillThinking: "Still thinking? Get started now",
    
    // Journey Frame
    journeyTitle: "Your Journey to Financial Freedom", 
    journeySubtitle: "Three simple steps to transform your financial future",
    understand: "Understand",
    understandDesc: "Learn investment fundamentals through interactive content",
    simulate: "Simulate",
    simulateDesc: "Practice with virtual portfolios & see real-time market scenarios",
    grow: "Grow", 
    growDesc: "Execute with confidence & track your progress",
    readyToStart: "Ready to start? Join today →",
    
    // Learn Play Earn Frame
    learnTitle: "Learn. Play. Earn.",
    learnSubtitle: "Boost your financial IQ and earn rewards",
    takeQuiz: "Take a quiz now →",
    
    // Final CTA Frame
    finalTitle: "Ready to Transform Your Financial Future?",
    finalSubtitle: "Join NafaVerse today and start your journey to financial independence with Islamic principles and AI guidance",
    startTrial: "Start Free Trial",
    joinCommunity: "Join Community"
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation 
        onLoginClick={() => setIsLoginModalOpen(true)}
        isUrdu={isUrdu}
        onLanguageToggle={() => setIsUrdu(!isUrdu)}
        onNavigation={handleNavigation}
        currentPage={currentPage}
      />

      {/* Conditional Content Based on Current Page */}
      {currentPage === 'home' ? (
        <>
          {/* Frame 1 - Hero Section (Darker Theme) */}
          <section ref={heroRef} className="min-h-screen pt-16 bg-gradient-to-br from-[#1E1B4B] via-[#0F0A2E] to-[#312E81] relative overflow-hidden">
            {/* Background Geometric Shapes */}
            <div className="absolute inset-0 opacity-15">
              <div className="absolute top-20 left-10 w-32 h-32 bg-[#8B5CF6] rounded-full blur-xl"></div>
              <div className="absolute bottom-20 right-10 w-48 h-48 bg-[#F59E0B] rounded-full blur-xl"></div>
              <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#8B5CF6]/50 rounded-full blur-2xl transform -translate-x-1/2 -translate-y-1/2"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
              <div className="text-center">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-4xl md:text-6xl lg:text-7xl mb-6 text-white"
                >
                  {content.heroTitle}
                </motion.h1>
                
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-xl md:text-2xl lg:text-3xl text-[#8B5CF6] mb-4"
                >
                  {content.heroSubtitle}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto"
                >
                  {content.heroSubtext}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="space-y-4"
                >
                  <Button
                    onClick={handleGetStarted}
                    size="lg"
                    className="bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white px-8 py-4 text-lg relative overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center">
                      <Sparkles className="w-5 h-5 mr-2" />
                      {content.getStarted}
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </Button>
                  
                  <div>
                    <Button
                      variant="ghost"
                      onClick={handleGetStarted}
                      className="text-white/80 hover:text-[#F59E0B] hover:bg-white/10"
                    >
                      {content.stillThinking}
                    </Button>
                  </div>
                </motion.div>

                {/* Coin Counter */}
                {coinCount > 0 && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mt-8 inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2"
                  >
                    <Coins className="w-5 h-5 text-[#8B5CF6]" />
                    <span className="text-white">+{coinCount} coins earned!</span>
                  </motion.div>
                )}
              </div>
            </div>
          </section>

          {/* Frame 2 - Journey to Financial Freedom (Light Theme) */}
          <section ref={journeyRef} className="py-20 bg-gradient-to-br from-[#8B5CF6]/10 via-white to-[#F59E0B]/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-4xl lg:text-5xl mb-4 text-[#1E293B]"
                >
                  {content.journeyTitle}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
                >
                  {content.journeySubtitle}
                </motion.p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {[
                  {
                    icon: Brain,
                    title: content.understand,
                    description: content.understandDesc,
                    color: 'from-[#1E1B4B] to-[#8B5CF6]'
                  },
                  {
                    icon: Target,
                    title: content.simulate, 
                    description: content.simulateDesc,
                    color: 'from-[#8B5CF6] to-[#F59E0B]'
                  },
                  {
                    icon: TrendingUp,
                    title: content.grow,
                    description: content.growDesc,
                    color: 'from-[#F59E0B] to-[#1E1B4B]'
                  }
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                    className="group"
                  >
                    <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm overflow-hidden">
                      <CardContent className="p-0">
                        {/* Header with Icon */}
                        <div className={`bg-gradient-to-br ${step.color} p-6 text-white relative overflow-hidden`}>
                          <div className="absolute top-2 right-2 opacity-10">
                            <step.icon className="w-16 h-16" />
                          </div>
                          <div className="relative z-10">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-2">
                              <step.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl">{step.title}</h3>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 text-center">
                          <p className="text-gray-600 leading-relaxed">{step.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <Button
                  onClick={() => setIsLoginModalOpen(true)}
                  size="lg"
                  className="bg-[#1E1B4B] hover:bg-[#1E1B4B]/90 text-white px-8 py-4"
                >
                  {content.readyToStart}
                </Button>
              </motion.div>
            </div>
          </section>

          {/* Frame 3 - Smart Investing Graphs (Mid-Dark Theme) */}
          <section className="py-20 bg-gradient-to-br from-[#0F0A2E] via-[#1E1B4B] to-[#312E81]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <InteractiveGraph isUrdu={isUrdu} />
              </motion.div>
            </div>
          </section>

          {/* Frame 4 - Learn, Play, Earn (Light Theme) */}
          <section className="py-20 bg-gradient-to-br from-[#8B5CF6]/5 via-white to-[#F59E0B]/10">
            <InteractiveLearnPlayEarn isUrdu={isUrdu} onTakeQuiz={() => setCoinCount(prev => prev + 5)} />
          </section>

          {/* Frame 5 - Final CTA (Darker Theme) */}
          <section className="py-20 bg-gradient-to-br from-[#0F0A2E] via-[#1E1B4B] to-[#312E81] relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 opacity-15">
              <div className="absolute top-10 left-20 w-40 h-40 bg-[#F59E0B] rounded-full blur-2xl"></div>
              <div className="absolute bottom-10 right-20 w-56 h-56 bg-[#8B5CF6] rounded-full blur-2xl"></div>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl mb-6 text-white"
              >
                READY.SET.INVEST
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto"
              >
                {content.finalSubtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Button
                  onClick={() => setIsLoginModalOpen(true)}
                  size="lg"
                  className="bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white px-8 py-4 group relative overflow-hidden"
                >
                  <Play className="w-5 h-5 mr-2" />
                  {content.startTrial}
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  className="border-[#F59E0B] text-[#F59E0B] hover:bg-[#F59E0B] hover:text-black px-8 py-4"
                >
                  {content.joinCommunity}
                </Button>
              </motion.div>
            </div>
          </section>
        </>
      ) : currentPage === 'about' ? (
        <AboutPage isUrdu={isUrdu} onBack={() => setCurrentPage('home')} />
      ) : currentPage === 'contact' ? (
        <ContactPage isUrdu={isUrdu} onBack={() => setCurrentPage('home')} />
      ) : null}

      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        isUrdu={isUrdu}
      />
    </div>
  );
}

// About Page Component
function AboutPage({ isUrdu, onBack }: { isUrdu: boolean; onBack: () => void }) {
  const content = isUrdu ? {
    title: "Hamare Baray Mein",
    subtitle: "NafaVerse - Pakistan ka pehla AI-powered financial literacy platform",
    mission: "Hamara Mission",
    missionText: "Ham Pakistan mein financial literacy ko barhana chahtay hain aur Islamic principles ke saath modern technology ka istemal kar ke logon ko behtar financial decisions bananay mein madad kartay hain.",
    vision: "Hamara Vision",
    visionText: "Har Pakistani ko financial independence hasil karnay ka mauka dena.",
    values: "Hamari Values",
    valuesText: ["Islamic Finance ke principles", "AI-powered learning", "Community-based approach", "Transparency aur trust"],
    team: "Hamari Team se Miliye",
    back: "Wapis"
  } : {
    title: "About Us",
    subtitle: "NafaVerse - Pakistan's First AI-Powered Financial Literacy Platform",
    mission: "Our Mission",
    missionText: "We aim to enhance financial literacy in Pakistan by combining Islamic financial principles with cutting-edge AI technology to help people make better financial decisions.",
    vision: "Our Vision",
    visionText: "To provide every Pakistani with the opportunity to achieve financial independence.",
    values: "Our Values",
    valuesText: ["Islamic Finance Principles", "AI-Powered Learning", "Community-Based Approach", "Transparency and Trust"],
    team: "Meet Our Team",
    back: "Back"
  };

  const teamMembers = [
    { name: "Aaisha Iqbal", linkedin: "https://www.linkedin.com/in/aaisha-iqbal/" },
    { name: "Javeria Amir", linkedin: "https://www.linkedin.com/in/javeria-amir-7730642b8/" },
    { name: "Muhammad Ali", linkedin: "https://www.linkedin.com/in/muhammad-ali-296943208/" },
    { name: "Rabeea Hussain", linkedin: "https://www.linkedin.com/in/rabeea-hussain-15a823375/" },
    { name: "Haleema Fatima", linkedin: "https://www.linkedin.com/in/haleema-fatima-271336326/" }
  ];

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-[#0F0A2E] via-[#1E1B4B] to-[#312E81]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Button 
          onClick={onBack}
          className="mb-8 bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white"
        >
          ← {content.back}
        </Button>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl mb-4 text-white">{content.title}</h1>
          <p className="text-xl text-[#8B5CF6]">{content.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
          >
            <h2 className="text-2xl mb-4 text-[#F59E0B]">{content.mission}</h2>
            <p className="text-white/80 leading-relaxed">{content.missionText}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
          >
            <h2 className="text-2xl mb-4 text-[#F59E0B]">{content.vision}</h2>
            <p className="text-white/80 leading-relaxed">{content.visionText}</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12"
        >
          <h2 className="text-2xl mb-6 text-[#F59E0B]">{content.values}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {content.valuesText.map((value, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-[#8B5CF6] rounded-full"></div>
                <span className="text-white/80">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
        >
          <h2 className="text-2xl mb-8 text-[#F59E0B] text-center">{content.team}</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#8B5CF6] to-[#F59E0B] rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                  <span className="text-white text-xl">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-white mb-4">{member.name}</h3>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[#8B5CF6] hover:text-[#F59E0B] transition-colors text-sm"
                >
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  LinkedIn
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Contact Page Component  
function ContactPage({ isUrdu, onBack }: { isUrdu: boolean; onBack: () => void }) {
  const content = isUrdu ? {
    title: "Hamse Rabta Kariye",
    subtitle: "Hamse rabta kariye - Ham aap ki madad ke liye hain",
    email: "Email",
    phone: "Phone",
    address: "Address",
    addressText: "Karachi, Pakistan",
    getInTouch: "Rabta Kariye",
    name: "Naam",
    message: "Message",
    send: "Bhejiye",
    back: "Wapis"
  } : {
    title: "Contact Us",
    subtitle: "Get in touch with us - We're here to help",
    email: "Email",
    phone: "Phone", 
    address: "Address",
    addressText: "Karachi, Pakistan",
    getInTouch: "Get In Touch",
    name: "Name",
    message: "Message",
    send: "Send",
    back: "Back"
  };

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-[#0F0A2E] via-[#1E1B4B] to-[#312E81]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Button 
          onClick={onBack}
          className="mb-8 bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white"
        >
          ← {content.back}
        </Button>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl mb-4 text-white">{content.title}</h1>
          <p className="text-xl text-[#8B5CF6]">{content.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="text-xl mb-4 text-[#F59E0B]">{content.email}</h3>
              <p className="text-white/80">info@nafaverse.com</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="text-xl mb-4 text-[#F59E0B]">{content.phone}</h3>
              <p className="text-white/80">+92 300 1234567</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <h3 className="text-xl mb-4 text-[#F59E0B]">{content.address}</h3>
              <p className="text-white/80">{content.addressText}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
          >
            <h2 className="text-2xl mb-6 text-[#F59E0B]">{content.getInTouch}</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-white/80 mb-2">{content.name}</label>
                <input 
                  type="text"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/50"
                  placeholder={content.name}
                />
              </div>
              
              <div>
                <label className="block text-white/80 mb-2">{content.email}</label>
                <input 
                  type="email"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/50"
                  placeholder={content.email}
                />
              </div>
              
              <div>
                <label className="block text-white/80 mb-2">{content.message}</label>
                <textarea 
                  rows={5}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/50"
                  placeholder={content.message}
                />
              </div>
              
              <Button className="w-full bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white">
                {content.send}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}