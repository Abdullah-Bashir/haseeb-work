"use client"

import { useState, useEffect } from "react"
import { 
  Bot, 
  Check, 
  ArrowLeft, 
  Crown, 
  ArrowRight,
  Sun,
  Moon
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"

interface Step {
  title: string
  description: string
  icon: string
}

interface Plan {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  buttonText: string
  popular: boolean
  type: string
}

export default function PricingPage() {
  const [currentStep, setCurrentStep] = useState<number>(0)
  const [isAnnual, setIsAnnual] = useState<boolean>(false)
  const [mounted, setMounted] = useState<boolean>(false)
  const { theme, setTheme } = useTheme()
  const router = useRouter()
  
  const steps: Step[] = [
    {
      title: "Free Personal Chatbot",
      description: "Get started with your AI companion at no cost. Perfect for trying out the basics.",
      icon: "🚀"
    },
    {
      title: "Train Your Bot",
      description: "Add your experiences, projects, and education to make your chatbot truly represent you.",
      icon: "⚡"
    },
    {
      title: "Share & Connect",
      description: "Share your unique link and let others chat with your AI counterpart 24/7.",
      icon: "🎯"
    }
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [steps.length])

  const nextStep = (): void => {
    setCurrentStep((prev) => (prev + 1) % steps.length)
  }

  const prevStep = (): void => {
    setCurrentStep((prev) => (prev - 1 + steps.length) % steps.length)
  }

  const handleBackToHome = (): void => {
    router.push('/')
  }

  const handleGetStarted = (plan: string): void => {
    if (plan === "free") {
      router.push('/signup')
    } else {
      // Handle pro plan subscription
      console.log("Pro plan selected")
    }
  }

  const toggleTheme = (): void => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const plans: Plan[] = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for getting started with your personal AI chatbot",
      features: [
        "Free personal Chatbot",
        "Limited chats with chatbot (100/month)",
        "Max 3 experiences, 3 projects, 3 education entries",
        "Basic chatbot personality",
        "botspark.me/username link",
        "Standard support"
      ],
      buttonText: "Get Started Free",
      popular: false,
      type: "free"
    },
    {
      name: "Pro",
      price: isAnnual ? "$4.17" : "$5",
      period: isAnnual ? "per month, billed annually" : "per month",
      description: "Everything you need for a professional AI presence",
      features: [
        "Free personal Chatbot",
        "Unlimited chats with chatbot",
        "Max 5 experiences, 5 projects, 5 education entries",
        "Advanced chatbot personality customization",
        "botspark.me/username link",
        "Chat history section",
        "Priority support",
        "Early access to new features"
      ],
      buttonText: "Go Pro",
      popular: true,
      type: "pro"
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
            // Show a neutral icon during SSR to prevent hydration mismatch
            <div className="w-4 h-4 bg-muted rounded-full" />
          ) : theme === "dark" ? (
            <Sun className="w-4 h-4 text-primary" />
          ) : (
            <Moon className="w-4 h-4 text-primary" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mt-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-12 items-start">
          {/* Left Side - Brand & Steps Slider - Hidden on mobile */}
          <div className="hidden lg:block text-foreground space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3 mt-12 sm:mt-16">
              <div className="p-2 sm:p-3 bg-primary rounded-xl shadow-lg">
                <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
                  botSpark
                </h1>
                <p className="text-muted-foreground text-xs sm:text-sm">AI-Powered Personal Chatbots</p>
              </div>
            </div>

            <div className="space-y-2 sm:space-y-3">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground leading-tight">
                Choose Your{" "}
                <span className="text-primary">
                  AI Plan
                </span>
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Whether you're just starting out or ready to go pro, we have the perfect plan to help you create an amazing AI chatbot that represents you.
              </p>
            </div>

            {/* Steps Slider */}
            <div className="relative bg-card border border-border rounded-xl p-3 sm:p-4 shadow-lg">
              <div className="relative h-32 sm:h-36 lg:h-40 overflow-hidden">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                      index === currentStep
                        ? "opacity-100 translate-x-0"
                        : index < currentStep
                        ? "opacity-0 -translate-x-full"
                        : "opacity-0 translate-x-full"
                    }`}
                  >
                    <div className="text-center space-y-2 sm:space-y-3">
                      <div className="text-2xl sm:text-3xl lg:text-4xl">{step.icon}</div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-xs sm:text-sm lg:text-base leading-relaxed px-2">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Step Indicators */}
              <div className="flex justify-center items-center gap-3 sm:gap-4 mt-3">
                <button
                  onClick={prevStep}
                  className="p-1 sm:p-2 hover:bg-accent/10 rounded-full transition-all duration-300"
                >
                  <ArrowLeft className="text-primary w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                
                <div className="flex gap-1 sm:gap-2">
                  {steps.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentStep(index)}
                      className={`w-1.5 h-1.5 sm:w-2 sm:h-2 lg:w-3 lg:h-3 rounded-full transition-all duration-300 ${
                        index === currentStep
                          ? "bg-primary scale-125"
                          : "bg-border hover:bg-primary/50"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextStep}
                  className="p-1 sm:p-2 hover:bg-accent/10 rounded-full transition-all duration-300"
                >
                  <ArrowRight className="text-primary w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Pricing Cards - Full width on mobile */}
          <div className="w-full lg:col-span-1">
            {/* Mobile Brand Header - Only show on mobile */}
            <div className="lg:hidden flex items-center justify-center gap-3 mb-6">
              <div className="p-3 bg-primary rounded-xl shadow-lg">
                <Bot className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="text-center">
                <h1 className="text-2xl font-bold text-primary">botSpark</h1>
                <p className="text-muted-foreground text-sm">AI-Powered Personal Chatbots</p>
              </div>
            </div>

            {/* Billing Toggle */}
            <div className="flex justify-center mb-6">
              <div className="bg-card border border-border rounded-xl p-1 flex">
                <button
                  onClick={() => setIsAnnual(false)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    !isAnnual
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setIsAnnual(true)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isAnnual
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Annual <span className="text-accent">Save 16%</span>
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:gap-6">
              {plans.map((plan, index) => (
                <div
                  key={plan.name}
                  className={`relative bg-card border rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg transition-all duration-300 hover:shadow-xl ${
                    plan.popular
                      ? "border-primary/50 ring-1 ring-primary/20"
                      : "border-border"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <Crown className="w-3 h-3" />
                        MOST POPULAR
                      </div>
                    </div>
                  )}

                  <div className="text-center mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline justify-center gap-1 mb-1">
                      <span className="text-2xl sm:text-3xl font-bold text-primary">
                        {plan.price}
                      </span>
                      <span className="text-muted-foreground text-sm">
                        /{plan.period}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {plan.description}
                    </p>
                  </div>

                  <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="text-primary w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span className="text-foreground text-sm sm:text-base">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleGetStarted(plan.type)}
                    className={`w-full py-2 px-4 font-bold rounded-lg sm:rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:ring-2 focus:ring-primary/50 shadow hover:shadow-md text-sm sm:text-base ${
                      plan.popular
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                        : "bg-accent/20 hover:bg-accent/30 text-foreground border border-accent/30"
                    }`}
                  >
                    {plan.buttonText}
                  </button>
                </div>
              ))}
            </div>

            {/* FAQ Section */}
            <div className="mt-6 sm:mt-8 bg-card border border-border rounded-xl p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 text-center">
                Frequently Asked Questions
              </h3>
              <div className="space-y-3 text-sm">
                <div className="pb-3 border-b border-border">
                  <p className="font-medium text-foreground mb-1">Can I switch plans later?</p>
                  <p className="text-muted-foreground">Yes! You can upgrade or downgrade your plan at any time.</p>
                </div>
                <div className="pb-3 border-b border-border">
                  <p className="font-medium text-foreground mb-1">What happens to my data if I cancel?</p>
                  <p className="text-muted-foreground">Your data is preserved for 30 days. You can reactivate your account anytime during this period.</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Is there a free trial for Pro?</p>
                  <p className="text-muted-foreground">Yes! All new users get 14 days free trial of Pro features.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-8px) translateX(4px);
          }
          50% {
            transform: translateY(-4px) translateX(8px);
          }
          75% {
            transform: translateY(-6px) translateX(-4px);
          }
        }
        
        @keyframes big-float {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
          }
          25% {
            transform: translateY(-15px) translateX(-10px) scale(1.05);
          }
          50% {
            transform: translateY(-8px) translateX(-20px) scale(1.02);
          }
          75% {
            transform: translateY(-12px) translateX(-8px) scale(1.08);
          }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-big-float {
          animation: big-float 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}