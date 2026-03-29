"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CreditCard, Building, Shield, Check } from "lucide-react"

interface PaymentModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  planName: string | null
}

export function PaymentModal({ open, onOpenChange, planName }: PaymentModalProps) {
  const [step, setStep] = useState<"info" | "payment" | "complete">("info")
  const [paymentMethod, setPaymentMethod] = useState<"card" | "invoice">("card")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === "info") {
      setStep("payment")
    } else if (step === "payment") {
      setStep("complete")
    }
  }

  const handleClose = () => {
    onOpenChange(false)
    setTimeout(() => setStep("info"), 300)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg bg-card">
        {step === "complete" ? (
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <DialogTitle className="text-2xl font-bold text-foreground mb-2">
              お申し込みありがとうございます
            </DialogTitle>
            <DialogDescription className="text-muted-foreground mb-6">
              担当者より2営業日以内にご連絡いたします。
            </DialogDescription>
            <Button onClick={handleClose} className="bg-primary hover:bg-accent text-primary-foreground">
              閉じる
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-foreground">
                {step === "info" ? "お申し込み情報入力" : "お支払い方法選択"}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                {planName && `${planName}プランのお申し込み`}
              </DialogDescription>
            </DialogHeader>

            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-4 my-4">
              <div className={`flex items-center gap-2 ${step === "info" ? "text-primary" : "text-muted-foreground"}`}>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === "info" ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}>
                  1
                </span>
                <span className="text-sm">情報入力</span>
              </div>
              <div className="w-8 h-0.5 bg-border" />
              <div className={`flex items-center gap-2 ${step === "payment" ? "text-primary" : "text-muted-foreground"}`}>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === "payment" ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}>
                  2
                </span>
                <span className="text-sm">支払い</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {step === "info" && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">会社名</label>
                      <Input placeholder="株式会社〇〇" className="bg-input" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">部署名</label>
                      <Input placeholder="人事部" className="bg-input" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">ご担当者名</label>
                      <Input placeholder="山田 太郎" className="bg-input" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">電話番号</label>
                      <Input placeholder="03-1234-5678" className="bg-input" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">メールアドレス</label>
                    <Input placeholder="example@company.com" className="bg-input" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">ご希望の研修内容・時期</label>
                    <textarea
                      className="w-full h-24 px-3 py-2 bg-input border border-border rounded-md text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="例：4月の新入社員研修を検討しています"
                    />
                  </div>
                </>
              )}

              {step === "payment" && (
                <>
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-foreground">お支払い方法</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("card")}
                        className={`p-4 rounded-lg border ${
                          paymentMethod === "card"
                            ? "border-primary bg-primary/5"
                            : "border-border"
                        } flex flex-col items-center gap-2 hover:border-primary/50 transition-colors`}
                      >
                        <CreditCard className={`h-6 w-6 ${paymentMethod === "card" ? "text-primary" : "text-muted-foreground"}`} />
                        <span className="text-sm font-medium text-foreground">クレジットカード</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("invoice")}
                        className={`p-4 rounded-lg border ${
                          paymentMethod === "invoice"
                            ? "border-primary bg-primary/5"
                            : "border-border"
                        } flex flex-col items-center gap-2 hover:border-primary/50 transition-colors`}
                      >
                        <Building className={`h-6 w-6 ${paymentMethod === "invoice" ? "text-primary" : "text-muted-foreground"}`} />
                        <span className="text-sm font-medium text-foreground">請求書払い</span>
                      </button>
                    </div>
                  </div>

                  {paymentMethod === "card" && (
                    <div className="space-y-4 pt-4 border-t border-border">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">カード番号</label>
                        <Input placeholder="1234 5678 9012 3456" className="bg-input" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">有効期限</label>
                          <Input placeholder="MM/YY" className="bg-input" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">セキュリティコード</label>
                          <Input placeholder="123" className="bg-input" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">カード名義</label>
                        <Input placeholder="TARO YAMADA" className="bg-input" />
                      </div>
                    </div>
                  )}

                  {paymentMethod === "invoice" && (
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        請求書払いをご選択の場合、担当者より詳細をご連絡いたします。
                        月末締め翌月末払いとなります。
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-4 text-sm text-muted-foreground">
                    <Shield className="h-4 w-4" />
                    <span>SSL暗号化通信で安全に処理されます</span>
                  </div>
                </>
              )}

              <div className="flex gap-3 pt-4">
                {step === "payment" && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep("info")}
                    className="flex-1"
                  >
                    戻る
                  </Button>
                )}
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-accent text-primary-foreground"
                >
                  {step === "info" ? "次へ進む" : "申し込みを確定する"}
                </Button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
