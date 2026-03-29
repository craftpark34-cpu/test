"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-foreground">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070')`,
        }}
      >
        <div className="absolute inset-0 bg-foreground/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-background sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="block text-balance">人と組織の成長を</span>
          <span className="block mt-2 text-balance">加速させる</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-background/80 sm:text-xl">
          実践的なプログラムと経験豊富な講師陣が、
          <br className="hidden sm:block" />
          貴社の課題解決と人材育成を徹底サポートします。
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-accent text-primary-foreground px-8 py-6 text-lg group"
          >
            無料相談を予約する
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-background/30 text-background hover:bg-background/10 px-8 py-6 text-lg"
          >
            <Play className="mr-2 h-5 w-5" />
            サービス紹介動画
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4 max-w-3xl mx-auto">
          {[
            { value: "500+", label: "導入企業数" },
            { value: "10,000+", label: "受講者数" },
            { value: "98%", label: "満足度" },
            { value: "15年", label: "運営実績" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl sm:text-4xl font-bold text-background">{stat.value}</p>
              <p className="mt-1 text-sm text-background/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-background/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-background/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
