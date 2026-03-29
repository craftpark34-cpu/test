"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react"

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            お問い合わせ
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            まずはお気軽にご相談ください。無料でご相談いただけます。
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6">
                GROWTH LAB株式会社
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">所在地</p>
                    <p className="text-muted-foreground">
                      〒100-0001
                      <br />
                      東京都千代田区丸の内1-1-1
                      <br />
                      丸の内ビルディング 10F
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">電話番号</p>
                    <p className="text-muted-foreground">03-1234-5678</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">メールアドレス</p>
                    <p className="text-muted-foreground">info@growthlab.jp</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">営業時間</p>
                    <p className="text-muted-foreground">
                      平日 9:00〜18:00（土日祝休み）
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-muted rounded-lg">
              <h4 className="font-semibold text-foreground mb-2">
                無料相談のご案内
              </h4>
              <p className="text-sm text-muted-foreground">
                貴社の課題やご要望をお聞かせください。
                経験豊富なコンサルタントが最適な研修プランをご提案いたします。
                オンライン・対面どちらでも対応可能です。
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border rounded-xl p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  送信完了しました
                </h3>
                <p className="text-muted-foreground">
                  2営業日以内に担当者よりご連絡いたします。
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      会社名 <span className="text-destructive">*</span>
                    </label>
                    <Input placeholder="株式会社〇〇" className="bg-input" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      部署名
                    </label>
                    <Input placeholder="人事部" className="bg-input" />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      お名前 <span className="text-destructive">*</span>
                    </label>
                    <Input placeholder="山田 太郎" className="bg-input" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      電話番号
                    </label>
                    <Input placeholder="03-1234-5678" className="bg-input" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    メールアドレス <span className="text-destructive">*</span>
                  </label>
                  <Input
                    type="email"
                    placeholder="example@company.com"
                    className="bg-input"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    お問い合わせ種別
                  </label>
                  <select className="w-full px-3 py-2 bg-input border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option>研修内容について</option>
                    <option>料金について</option>
                    <option>無料相談の予約</option>
                    <option>その他</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    お問い合わせ内容 <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    className="w-full h-32 px-3 py-2 bg-input border border-border rounded-md text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="ご要望やご質問をお書きください"
                    required
                  />
                </div>
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="privacy"
                    className="mt-1 rounded border-border"
                    required
                  />
                  <label htmlFor="privacy" className="text-sm text-muted-foreground">
                    <a href="#" className="text-primary hover:underline">
                      プライバシーポリシー
                    </a>
                    に同意します
                  </label>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-accent text-primary-foreground"
                  size="lg"
                >
                  送信する
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
