import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#2D5F4F] to-[#3A6F5C]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Take the Next Step in Your Career?
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Join thousands of professionals who have found their dream jobs through JobAway. Start your journey today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button className="bg-[#7ED957] hover:bg-[#6BC847] text-gray-900 rounded-full px-8 py-6 text-lg font-semibold flex items-center gap-2">
              Get Started Now <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              className="bg-white hover:bg-gray-50 text-gray-900 rounded-full px-8 py-6 text-lg font-semibold border-2"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
