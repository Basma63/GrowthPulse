import { Briefcase, Users, TrendingUp, Shield } from "lucide-react"

const features = [
  {
    icon: Briefcase,
    title: "Wide Range of Jobs",
    description: "Access thousands of job opportunities across various industries and experience levels.",
  },
  {
    icon: Users,
    title: "Top Talent Pool",
    description: "Connect with qualified professionals ready to contribute to your organization.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Find positions that offer advancement opportunities and professional development.",
  },
  {
    icon: Shield,
    title: "Secure & Trusted",
    description: "Your data is protected with industry-leading security measures and privacy standards.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose JobAway</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We connect talented professionals with leading companies, creating opportunities for growth and success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl bg-gray-50 hover:bg-[#7ED957] transition-all duration-300 hover:shadow-xl"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#7ED957] group-hover:bg-white flex items-center justify-center mb-6 transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-white group-hover:text-[#7ED957] transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-white transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-600 group-hover:text-white/90 transition-colors duration-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
