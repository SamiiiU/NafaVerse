import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { 
  BookOpen, 
  Gamepad2, 
  Trophy, 
  Coins,
  Award,
  Play,
  CheckCircle,
  Clock,
  Brain
} from 'lucide-react';

interface InteractiveLearnPlayEarnProps {
  isUrdu: boolean;
  onTakeQuiz: () => void;
}

export function InteractiveLearnPlayEarn({ isUrdu, onTakeQuiz }: InteractiveLearnPlayEarnProps) {
  const content = isUrdu ? {
    title: "Seekhen. Khelein. Kamayein.",
    subtitle: "Apni financial IQ badhayein aur rewards jeeten",
    quizTitle: "Finance Quiz",
    level: "Level 1",
    question: "Compound interest kya hai?",
    correctAnswer: "Interest earned on interest",
    options: [
      "Interest earned on interest",
      "Simple interest only", 
      "Bank fees",
      "Inflation rate"
    ],
    progress: "Progress:",
    features: [
      "Interactive financial literacy quizzes",
      "Earn rewards for correct answers", 
      "Redeem rewards and unlock features"
    ],
    takeQuiz: "Take a quiz now →",
    rewards: "Rewards",
    playLearn: "Play & Learn", 
    knowledge: "Knowledge"
  } : {
    title: "Learn. Play. Earn.",
    subtitle: "Boost your financial IQ and earn rewards",
    quizTitle: "Finance Quiz",
    level: "Level 1",
    question: "What is compound interest?",
    correctAnswer: "Interest earned on interest",
    options: [
      "Interest earned on interest",
      "Simple interest only",
      "Bank fees", 
      "Inflation rate"
    ],
    progress: "Progress:",
    features: [
      "Interactive financial literacy quizzes",
      "Earn rewards for correct answers",
      "Redeem rewards and unlock features"
    ],
    takeQuiz: "Take a quiz now →",
    rewards: "Rewards",
    playLearn: "Play & Learn",
    knowledge: "Knowledge"
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl mb-6 text-[#1E1B4B]"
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

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Quiz Interface */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <Card className="bg-white border-2 border-gray-200 shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-0">
              {/* Quiz Header */}
              <div className="bg-gradient-to-r from-[#1E1B4B] to-[#8B5CF6] p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <Brain className="w-4 h-4" />
                    </div>
                    <span className="text-lg">{content.quizTitle}</span>
                  </div>
                  <span className="bg-[#8B5CF6] px-3 py-1 rounded-full text-sm">
                    {content.level}
                  </span>
                </div>
              </div>

              {/* Quiz Content */}
              <div className="p-6">
                <h3 className="text-lg mb-6 text-gray-800">
                  {content.question}
                </h3>

                <div className="space-y-3">
                  {content.options.map((option, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                        option === content.correctAnswer
                          ? 'bg-green-50 border-green-500 text-green-700'
                          : 'bg-gray-50 border-gray-200 hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/5'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {option === content.correctAnswer && (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{content.progress}</span>
                    <span className="text-sm text-[#8B5CF6]">3/10</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "30%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] h-2 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right Side - Interactive Features */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Feature Card */}
          <Card className="bg-white border border-gray-200 shadow-lg rounded-2xl overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#8B5CF6] to-[#F59E0B] rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg text-gray-800">{content.title}</h3>
                  <p className="text-gray-600 text-sm">{content.subtitle}</p>
                </div>
              </div>

              {/* Interactive Icons */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { icon: Trophy, label: content.rewards, color: 'from-slate-600 to-slate-800' },
                  { icon: Play, label: content.playLearn, color: 'from-indigo-600 to-indigo-800' },
                  { icon: BookOpen, label: content.knowledge, color: 'from-violet-600 to-violet-800' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="text-center"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-lg`}>
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-sm text-gray-600">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Features List */}
          <div className="space-y-4">
            {content.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3"
              >
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">{feature}</span>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            viewport={{ once: true }}
          >
            <Button
              onClick={onTakeQuiz}
              size="lg"
              className="bg-gradient-to-r from-[#8B5CF6] to-[#F59E0B] hover:from-[#8B5CF6]/90 hover:to-[#F59E0B]/90 text-white px-8 py-4 rounded-xl group"
            >
              <Award className="w-5 h-5 mr-2" />
              {content.takeQuiz}
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="ml-2"
              >
                <Coins className="w-5 h-5" />
              </motion.div>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}