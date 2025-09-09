import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export function Newsletter() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-r from-primary to-accent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <Mail className="h-8 w-8 text-white" />
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 text-balance">
            Stay Updated with Our Latest Deals
          </h2>
          <p className="text-xl text-white/90 mb-8 text-pretty">
            Subscribe to our newsletter and be the first to know about exclusive offers, new products, and special
            discounts.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="bg-white/10 border-white/20 text-white placeholder:text-white/70 focus:bg-white/20"
            />
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
              Subscribe
            </Button>
          </div>

          <p className="text-sm text-white/70 mt-4">No spam, unsubscribe at any time. We respect your privacy.</p>
        </div>
      </div>
    </section>
  )
}
