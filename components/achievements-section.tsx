"use client"

import { Building2, Quote } from "lucide-react"

const achievements = [
  {
    company: "大手製造業A社",
    industry: "製造業",
    participants: 300,
    program: "リーダーシップ研修",
    result: "管理職のエンゲージメントスコアが25%向上",
  },
  {
    company: "IT企業B社",
    industry: "情報通信",
    participants: 150,
    program: "DX推進研修",
    result: "社内DXプロジェクトの成功率が40%改善",
  },
  {
    company: "金融機関C社",
    industry: "金融",
    participants: 500,
    program: "営業力強化研修",
    result: "新規獲得件数が前年比30%増加",
  },
  {
    company: "小売業D社",
    industry: "小売",
    participants: 200,
    program: "新入社員研修",
    result: "離職率が15%から5%に低下",
  },
]

const testimonials = [
  {
    quote: "研修後、チームの生産性が明らかに向上しました。実践的な内容で、すぐに業務に活かせています。",
    author: "営業部長 山田様",
    company: "製造業A社",
  },
  {
    quote: "カスタマイズされたプログラムが素晴らしかった。社員の意識が大きく変わりました。",
    author: "人事部長 佐藤様",
    company: "IT企業B社",
  },
  {
    quote: "フォローアップまで丁寧にしていただき、学びが定着しています。継続的にお願いしたいです。",
    author: "研修担当 田中様",
    company: "金融機関C社",
  },
]

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Track Record
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            導入実績
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            様々な業界・規模の企業様にご利用いただいています
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
          {achievements.map((item) => (
            <div
              key={item.company}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-foreground">{item.company}</h3>
                    <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                      {item.industry}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {item.program} / {item.participants}名受講
                  </p>
                  <p className="text-sm font-medium text-primary">{item.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <h3 className="text-center text-2xl font-bold text-foreground mb-12">
            お客様の声
          </h3>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-muted rounded-lg p-6 relative"
              >
                <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/20" />
                <p className="text-foreground leading-relaxed mb-4">
                  {testimonial.quote}
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Logos */}
        <div className="mt-20 text-center">
          <p className="text-sm text-muted-foreground mb-8">
            多くの企業様にご信頼いただいています
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            {["Company A", "Company B", "Company C", "Company D", "Company E"].map((company) => (
              <div
                key={company}
                className="text-xl font-bold text-foreground/50"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
