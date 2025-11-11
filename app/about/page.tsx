"use client"

import { useState, useEffect } from "react"
import { 
  Bot, 
  ArrowLeft,
  Users,
  Sparkles,
  Globe,
  MessageSquare,
  Target,
  Heart
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"

interface Feature {
  icon: JSX.Element
  title: string
  description: string
}

interface Value {
  icon: JSX.Element
  title: string
  description: string
}

export default function AboutPage() {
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

  const features: Feature[] = [
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "AI-Powered Conversations",
      description: "Your personal AI chatbot that represents you 24/7, engaging in meaningful conversations with anyone who visits your link."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Easy Personalization",
      description: "Simply add your experiences, projects, and education. Our AI learns about you to create an authentic digital representation."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Accessibility",
      description: "Share your unique botspark.me link worldwide. Your AI assistant is always available, breaking timezone and language barriers."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Seamless Connections",
      description: "Let people interact with your AI counterpart anytime - perfect for networking, customer support, or personal branding."
    }
  ]

  const values: Value[] = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Our Mission",
      description: "To democratize AI personal assistants, making advanced AI technology accessible to everyone for personal and professional growth."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Our Vision",
      description: "A world where everyone has an AI companion that authentically represents them, fostering better connections and opportunities."
    }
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
                <h1 className="text-3xl sm:text-4xl font-bold text-primary">About BotSpark</h1>
                <p className="text-muted-foreground text-sm sm:text-base">Revolutionizing Personal AI Assistants</p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="text-center mb-8">
            <p className="text-lg text-foreground leading-relaxed">
              Welcome to <span className="text-primary font-semibold">BotSpark</span> - where your digital personality meets advanced AI technology. 
              We're on a mission to create authentic AI companions that truly represent you.
            </p>
          </div>

          {/* Values Section */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {values.map((value, index) => (
              <div key={index} className="bg-background border border-border rounded-lg p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/20 rounded-full">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>

          {/* Features Section */}
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-6">
              What Makes BotSpark Special
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="bg-background border border-border rounded-lg p-4 sm:p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/20 rounded-lg flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why We're Here Section */}
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Why Were Here</h2>
            <p className="text-foreground leading-relaxed">
              In todays fast-paced digital world, meaningful connections are more important than ever. 
              We believe everyone deserves a personal AI assistant that can represent them authentically, 
              answer questions about their work and experiences, and be available 24/7 to help build bridges 
              between people and opportunities.
            </p>
            <p className="text-foreground leading-relaxed mt-4">
              Whether youre a professional looking to enhance your digital presence, a creator wanting to 
              engage with your audience, or someone who wants to share their knowledge with the world - 
              BotSpark is here to make it happen.
            </p>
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