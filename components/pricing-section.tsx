"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, ArrowRight } from "lucide-react"
import { PaymentModal } from "./payment-modal"

const plans = [
  {
    name: "スタンダード",
    description: "小規模チーム向けの基本プラン",
    price: "200,000",
    priceUnit: "円〜",
    priceNote: "/ 1研修あたり",
    features: [
      "半日〜1日研修",
      "最大20名まで",
      "標準カリキュラム",
      "研修資料提供",
      "基本的なフォローアップ",
    ],
    cta: "詳細を問い合わせる",
    popular: false,
  },
  {
    name: "プロフェッショナル",
    description: "中規模組織向けの充実プラン",
    price: "500,000",
    priceUnit: "円〜",
    priceNote: "/ 1研修あたり",
    features: [
      "1〜3日間研修",
      "最大50名まで",
      "カスタマイズ対応",
      "オリジナル教材作成",
      "3ヶ月フォローアップ",
      "効果測定レポート",
    ],
    cta: "詳細を問い合わせる",
    popular: true,
  },
  {
    name: "エンタープライズ",
    description: "大規模組織向けの包括プラン",
    price: "要相談",
    priceUnit: "",
    priceNote: "",
    features: [
      "長期プログラム対応",
      "人数無制限",
      "完全カスタマイズ",
      "専任コンサルタント",
      "年間サポート",
      "経営層への報告支援",
      "組織診断込み",
    ],
    cta: "ご相談ください",
    popular: false,
  },
]

const subscriptionPlans = [
  {
    name: "ライト",
    price: "50,000",
    priceUnit: "円",
    priceNote: "/ 月額",
    features: [
      "オンライン研修見放題",
      "1アカウント",
      "基本コンテンツ",
    ],
  },
  {
    name: "ベーシック",
    price: "150,000",
    priceUnit: "円",
    priceNote: "/ 月額",
    features: [
      "オンライン研修見放題",
      "10アカウントまで",
      "全コンテンツ",
      "進捗管理機能",
    ],
  },
  {
    name: "プレミアム",
    price: "300,000",
    priceUnit: "円",
    priceNote: "/ 月額",
    features: [
      "オンライン研修見放題",
      "無制限アカウント",
      "全コンテンツ",
      "進捗管理・分析",
      "カスタムコンテンツ",
    ],
  },
]

export function PricingSection() {
  const [isOneTime, setIsOneTime] = useState(true)
  const [paymentModalOpen, setPaymentModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName)
    setPaymentModalOpen(true)
  }

  return (
    <section id="pricing" className="py-24 bg-muted">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Pricing
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            料金プラン
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            貴社のニーズに合わせた最適なプランをお選びください
          </p>
        </div>

        {/* Toggle */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-lg border border-border bg-card p-1">
            <button
              onClick={() => setIsOneTime(true)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                isOneTime
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              単発研修
            </button>
            <button
              onClick={() => setIsOneTime(false)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                !isOneTime
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              サブスクリプション
            </button>
          </div>
        </div>

        {/* One-time Plans */}
        {isOneTime && (
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-card rounded-2xl p-8 ${
                  plan.popular
                    ? "border-2 border-primary shadow-lg ring-1 ring-primary/20"
                    : "border border-border"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-4 py-1 rounded-full">
                    人気プラン
                  </span>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                </div>
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-lg text-foreground">{plan.priceUnit}</span>
                  <p className="text-sm text-muted-foreground">{plan.priceNote}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleSelectPlan(plan.name)}
                  className={`w-full ${
                    plan.popular
                      ? "bg-primary hover:bg-accent text-primary-foreground"
                      : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Subscription Plans */}
        {!isOneTime && (
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-3">
            {subscriptionPlans.map((plan, index) => (
              <div
                key={plan.name}
                className={`bg-card rounded-2xl p-8 border ${
                  index === 1 ? "border-primary" : "border-border"
                }`}
              >
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                </div>
                <div className="text-center mb-6">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-lg text-foreground">{plan.priceUnit}</span>
                  <p className="text-sm text-muted-foreground">{plan.priceNote}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleSelectPlan(plan.name)}
                  variant={index === 1 ? "default" : "secondary"}
                  className="w-full"
                >
                  申し込む
                </Button>
              </div>
            ))}
          </div>
        )}

        <p className="mt-12 text-center text-sm text-muted-foreground">
          ※ 料金は税別です。詳細はお問い合わせください。
        </p>
      </div>

      <PaymentModal
        open={paymentModalOpen}
        onOpenChange={setPaymentModalOpen}
        planName={selectedPlan}
      />
    </section>
  )
}
