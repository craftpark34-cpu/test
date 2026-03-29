"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Briefcase, Presentation, BookOpen, Heart, Zap } from "lucide-react"

const services = [
  {
    icon: Users,
    title: "リーダーシップ研修",
    description: "次世代リーダーに必要なスキルとマインドセットを養成。チームを率いる力を身につけます。",
    features: ["マネジメント基礎", "コーチング手法", "意思決定力強化"],
  },
  {
    icon: Briefcase,
    title: "ビジネススキル研修",
    description: "論理的思考やプレゼンテーション、交渉術など、ビジネスの基盤となるスキルを習得。",
    features: ["ロジカルシンキング", "プレゼン技術", "ビジネス文書作成"],
  },
  {
    icon: Presentation,
    title: "営業力強化研修",
    description: "顧客との関係構築から成約までの一連のプロセスを体系的に学びます。",
    features: ["ヒアリング技術", "提案力向上", "クロージング"],
  },
  {
    icon: BookOpen,
    title: "新入社員研修",
    description: "社会人としての基礎から企業理解まで、新入社員の早期戦力化を支援します。",
    features: ["ビジネスマナー", "報連相", "タイムマネジメント"],
  },
  {
    icon: Heart,
    title: "メンタルヘルス研修",
    description: "ストレス管理やセルフケアの方法を学び、健康的な職場環境づくりを促進します。",
    features: ["ストレス対策", "セルフケア", "ラインケア"],
  },
  {
    icon: Zap,
    title: "DX推進研修",
    description: "デジタル変革を推進するための知識とスキルを、実践的なワークショップで習得。",
    features: ["デジタルリテラシー", "データ活用", "AI基礎"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-muted">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Our Services
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            研修プログラム一覧
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            貴社のニーズに合わせたカスタマイズも可能です
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <Button 
                  variant="ghost" 
                  className="w-full justify-center text-primary hover:text-primary group-hover:bg-primary/5"
                >
                  詳細を見る
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" className="bg-primary hover:bg-accent text-primary-foreground">
            すべてのプログラムを見る
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
