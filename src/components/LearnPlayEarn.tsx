import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  BookOpen, 
  Gamepad2, 
  Trophy, 
  Coins,
  Award,
  Zap,
  Target,
  TrendingUp,
  Play,
  Sparkles
} from 'lucide-react';

interface LearnPlayEarnProps {
  isUrdu: boolean;
  onTakeQuiz: () => void;
}

export function LearnPlayEarn({ isUrdu, onTakeQuiz }: LearnPlayEarnProps) {
  const content = isUrdu ? {
    title: "Seekhen. Khelein. Kamayein.",
    subtitle: "Apni financial IQ badhayein aur rewards jeeten",
    learn: "Seekhen",
    learnDesc: "Interactive lessons aur real-world case studies ke zariye financial concepts master karein",
    play: "Khelein", 
    playDesc: "Engaging games aur simulations ke zariye practical experience hasil karein",
    earn: "Kamayein",
    earnDesc: "Achievements unlock karein, coins collect karein aur exclusive rewards jeeten",
    startLearning: "Learning Start Karein",
    takeQuiz: "Quiz Lein",
    earnRewards: "Rewards Jeeten",
    stats: {
      lessons: "50+ Lessons",
      quizzes: "100+ Quizzes", 
      rewards: "Daily Rewards"
    }
  } : {
    title: "Learn. Play. Earn.",
    subtitle: "Boost your financial IQ and earn rewards while you grow",
    learn: "Learn",
    learnDesc: "Master financial concepts through interactive lessons and real-world case studies",
    play: "Play",
    playDesc: "Gain practical experience through engaging games and market simulations", 
    earn: "Earn",
    earnDesc: "Unlock achievements, collect coins, and win exclusive rewards for your progress",
    startLearning: "Start Learning",
    takeQuiz: "Take Quiz",
    earnRewards: "Earn Rewards",
    stats: {
      lessons: "50+ Lessons",
      quizzes: "100+ Quizzes",
      rewards: "Daily Rewards"
    }
  };

  const features = [
    {
      icon: BookOpen,
      title: content.learn,
      description: content.learnDesc,
      color: 'from-[#1E293B] to-[#00B8A9]',
      action: content.startLearning,
      stat: content.stats.lessons
    },
    {
      icon: Gamepad2,
      title: content.play,
      description: content.playDesc, 
      color: 'from-[#00B8A9] to-[#FFD700]',
      action: content.takeQuiz,
      stat: content.stats.quizzes
    },
    {
      icon: Trophy,
      title: content.earn,
      description: content.earnDesc,
      color: 'from-[#FFD700] to-[#1E293B]', 
      action: content.earnRewards,
      stat: content.stats.rewards
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl mb-6 text-[#1E293B]"
        >
          {content.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
        >
          {content.subtitle}
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {features.map((feature, index) => (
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
                {/* Header with Icon and Stats */}
                <div className={`bg-gradient-to-br ${feature.color} p-6 text-white relative overflow-hidden`}>
                  <div className="absolute top-2 right-2 opacity-10">
                    <feature.icon className="w-16 h-16" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <span className="text-sm font-medium bg-white/10 px-2 py-1 rounded-full">
                        {feature.stat}
                      </span>
                    </div>
                    <h3 className="text-xl mb-2">{feature.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  <Button
                    onClick={onTakeQuiz}
                    className={`w-full bg-gradient-to-r ${feature.color} hover:opacity-90 text-white transition-all duration-300 group-hover:scale-105`}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    {feature.action}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="ml-2"
                    >
                      <Coins className="w-4 h-4" />
                    </motion.div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Interactive Demo Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#164E63] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-32 h-32 bg-[#00B8A9] rounded-full blur-xl"></div>
          <div className="absolute bottom-10 left-10 w-40 h-40 bg-[#FFD700] rounded-full blur-xl"></div>
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl mb-6">
              {isUrdu ? "Apni Financial Journey Abhi Shuru Karein!" : "Start Your Financial Journey Today!"}
            </h3>
            <p className="text-white/80 mb-8 text-lg">
              {isUrdu 
                ? "Hamare AI-powered platform Pe sikhein, practice karein aur real rewards jeetein. Har step pe coins kamayein aur financial expert banein."
                : "Learn on our AI-powered platform, practice with real scenarios, and earn actual rewards. Collect coins with every step and become a financial expert."
              }
            </p>

            {/* Progress Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: isUrdu ? "Active Users" : "Active Users", value: "10K+", icon: Target },
                { label: isUrdu ? "Lessons" : "Lessons", value: "50+", icon: BookOpen },
                { label: isUrdu ? "Success Rate" : "Success Rate", value: "95%", icon: TrendingUp }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-[#00B8A9]/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <stat.icon className="w-6 h-6 text-[#00B8A9]" />
                  </div>
                  <div className="text-xl text-[#FFD700] mb-1">{stat.value}</div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>

            <Button
              onClick={onTakeQuiz}
              size="lg"
              className="bg-[#00B8A9] hover:bg-[#00B8A9]/90 text-white px-8 py-4 group relative overflow-hidden"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute -top-1 -right-1"
              >
                <Sparkles className="w-4 h-4 text-[#FFD700]" />
              </motion.div>
              <Award className="w-5 h-5 mr-2" />
              {isUrdu ? "Abhi Shuru Karein" : "Get Started Now"}
              <Zap className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="relative">
            <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXNoYm9hcmQlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzU3NjA2NDc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Financial Learning Dashboard"
                className="w-full h-64 object-cover rounded-xl"
              />
              
              {/* Floating Achievement Badges */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 bg-gradient-to-br from-[#FFD700] to-[#00B8A9] rounded-full p-3 shadow-lg"
              >
                <Trophy className="w-6 h-6 text-white" />
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -bottom-4 -left-4 bg-gradient-to-br from-[#00B8A9] to-[#FFD700] rounded-full p-3 shadow-lg"
              >
                <Coins className="w-6 h-6 text-white" />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}