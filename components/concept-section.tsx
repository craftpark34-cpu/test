"use client"

import { Target, Users, Lightbulb, TrendingUp } from "lucide-react"

const concepts = [
  {
    icon: Target,
    number: "01",
    title: "課題解決型アプローチ",
    description:
      "企業ごとの課題を徹底分析し、最適なカリキュラムをカスタマイズ。実務に直結する学びを提供します。",
  },
  {
    icon: Users,
    number: "02",
    title: "実践重視のプログラム",
    description:
      "座学だけでなく、ワークショップやロールプレイを通じて、現場ですぐに活用できるスキルを習得。",
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "経験豊富な講師陣",
    description:
      "各分野のプロフェッショナルが、豊富な実務経験に基づいた生きた知識をお伝えします。",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "継続的なサポート",
    description:
      "研修後のフォローアップも充実。学びを定着させ、組織全体のパフォーマンス向上を実現します。",
  },
]

export function ConceptSection() {
  return (
    <section id="concept" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Our Concept
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            私たちが選ばれる理由
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            GROWTH LABは、企業の成長を支える人材育成のパートナーとして、
            <br className="hidden md:block" />
            確かな成果をお約束します。
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2">
          {concepts.map((concept) => (
            <div
              key={concept.number}
              className="group relative bg-card border border-border rounded-lg p-8 hover:border-primary transition-colors"
            >
              <div className="flex items-start gap-4">
                <span className="text-5xl font-bold text-muted/50 group-hover:text-primary/30 transition-colors">
                  {concept.number}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <concept.icon className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold text-foreground">
                      {concept.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {concept.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
