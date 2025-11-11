"use client"

import { useState, useEffect } from "react"
import { 
  Bot, 
  ArrowLeft,
  UserPlus,
  Settings,
  Link,
  Share2,
  Edit,
  CheckCircle,
  Sparkles
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"

interface Step {
  icon: JSX.Element
  step: string
  title: string
  description: string
  details: string[]
}

export default function HelpPage() {
  const [mounted, setMounted] = useState<boolean>(false)
  const { theme, setTheme } = useTheme()
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = (): void => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const handleBackToHome = (): void => {
    router.push('/')
  }

  const steps: Step[] = [
    {
      icon: <UserPlus className="w-6 h-6" />,
      step: "1",
      title: "Create Your Account",
      description: "Sign up in seconds with your email or Google account to get started with BotSpark.",
      details: ["Choose between Free and Pro plans", "Complete quick setup process", "Access your dashboard immediately"]
    },
    {
      icon: <Settings className="w-6 h-6" />,
      step: "2",
      title: "Provide Information in Dashboard",
      description: "Fill in your experiences, projects, education, and preferences to train your AI chatbot.",
      details: ["Add up to 3 experiences (Free) or 5 (Pro)", "Include your projects and achievements", "Customize your chatbot's personality"]
    },
    {
      icon: <Link className="w-6 h-6" />,
      step: "3",
      title: "Copy Your Bot Link",
      description: "Get your unique personal link (botspark.me/yourname) that's ready to share with others.",
      details: ["Your link is generated automatically", "Customize your username", "Test your bot before sharing"]
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      step: "4",
      title: "Share With Others",
      description: "Share your BotSpark link on social media, in your bio, or with anyone who wants to chat with your AI.",
      details: ["Share on LinkedIn, Twitter, Instagram", "Add to your email signature", "Include in your resume or portfolio"]
    },
    {
      icon: <Edit className="w-6 h-6" />,
      step: "5",
      title: "Update Info Anytime",
      description: "Come back to your dashboard anytime to update your information and keep your AI current.",
      details: ["Edit experiences and projects", "Add new achievements", "Update chatbot personality settings"]
    }
  ]

  const tips: string[] = [
    "Be detailed in your experiences - the more information, the better your AI performs",
    "Use your real projects and achievements for authentic conversations",
    "Regularly update your information to keep your AI assistant current",
    "Share your link across multiple platforms for maximum reach",
    "Test your bot yourself to see how others will experience it"
  ]

  return (
    <div className="relative min-h-screen bg-background overflow-hidden flex items-center justify-center px-3 sm:px-6 lg:px-8 py-8">
      {/* Animated Bubbles Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Bubble 1 */}
        <div className="absolute top-20 left-10 w-12 h-12 sm:w-16 sm:h-16 lg:w-24 lg:h-24 bg-primary/20 rounded-full animate-float">
          <div className="w-full h-full bg-primary/30 rounded-full blur-sm" />
        </div>
        
        {/* Bubble 2 */}
        <div className="absolute top-10 right-5 sm:top-1/3 sm:right-1/4 w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-accent/15 rounded-full animate-float" style={{ animationDelay: '1s', animationDuration: '8s' }}>
          <div className="w-full h-full bg-accent/25 rounded-full blur-sm" />
        </div>
        
        {/* Bubble 3 */}
        <div className="absolute bottom-20 left-5 sm:bottom-1/4 sm:left-1/3 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-primary/25 rounded-full animate-float" style={{ animationDelay: '2s', animationDuration: '10s' }}>
          <div className="w-full h-full bg-primary/35 rounded-full blur-sm" />
        </div>
        
        {/* Bubble 4 */}
        <div className="absolute top-1/2 right-8 sm:right-1/3 w-8 h-8 sm:w-12 sm:h-12 bg-accent/20 rounded-full animate-float" style={{ animationDelay: '0.5s', animationDuration: '7s' }}>
          <div className="w-full h-full bg-accent/30 rounded-full blur-sm" />
        </div>

        {/* Large Center Bubble */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-primary/15 rounded-full animate-big-float">
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/15 rounded-full blur-2xl" />
        </div>

        {/* Big Moving Bubble - Bottom Right */}
        <div className="absolute -bottom-20 -right-20 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-primary/10 rounded-full animate-big-float" style={{ animationDelay: '2s' }}>
          <div className="w-full h-full bg-gradient-to-br from-primary/15 to-accent/10 rounded-full blur-xl" />
        </div>
      </div>

      {/* Header Controls */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20">
        <button
          onClick={handleBackToHome}
          className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-card border border-border rounded-lg text-foreground hover:bg-accent/10 transition-all duration-300"
        >
          <ArrowLeft className="text-primary w-4 h-4 sm:w-5 sm:h-5" />
          <span className="font-medium hidden sm:block text-sm">Back</span>
        </button>
      </div>

      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
        <button
          onClick={toggleTheme}
          className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-accent/10 transition-all duration-300"
        >
          {!mounted ? (
            <div className="w-4 h-4 bg-muted rounded-full" />
          ) : theme === "dark" ? (
            <Sparkles className="w-4 h-4 text-primary" />
          ) : (
            <Sparkles className="w-4 h-4 text-primary" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mt-14">
        <div className="bg-card border border-border rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-primary rounded-xl shadow-lg">
                <Bot className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-primary">BotSpark Help</h1>
                <p className="text-muted-foreground text-sm sm:text-base">Get Started in 5 Simple Steps</p>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-6 mb-8">
            {steps.map((step, index) => (
              <div key={index} className="bg-background border border-border rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                      {step.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                        Step {step.step}
                      </span>
                      <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground mb-3">{step.description}</p>
                    <ul className="space-y-1">
                      {step.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-center gap-2 text-sm text-foreground">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tips Section */}
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-foreground text-center mb-4">
              Pro Tips for Success
            </h2>
            <ul className="space-y-2">
              {tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground">
                  <Sparkles className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-8">
            <p className="text-lg text-foreground mb-4">
              Ready to create your personal AI chatbot?
            </p>
            <button
              onClick={() => router.push('/signup')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-8px) translateX(4px); }
          50% { transform: translateY(-4px) translateX(8px); }
          75% { transform: translateY(-6px) translateX(-4px); }
        }
        
        @keyframes big-float {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          25% { transform: translateY(-15px) translateX(-10px) scale(1.05); }
          50% { transform: translateY(-8px) translateX(-20px) scale(1.02); }
          75% { transform: translateY(-12px) translateX(-8px) scale(1.08); }
        }
        
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-big-float { animation: big-float 8s ease-in-out infinite; }
      `}</style>
    </div>
  )
}