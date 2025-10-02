import { Code, Palette, Megaphone, BarChart, Wrench, Heart, GraduationCap, Camera } from "lucide-react"

const categories = [
  { icon: Code, name: "Technology", count: "1,234 jobs", color: "bg-blue-500" },
  { icon: Palette, name: "Design", count: "856 jobs", color: "bg-purple-500" },
  { icon: Megaphone, name: "Marketing", count: "642 jobs", color: "bg-pink-500" },
  { icon: BarChart, name: "Finance", count: "923 jobs", color: "bg-green-500" },
  { icon: Wrench, name: "Engineering", count: "1,089 jobs", color: "bg-orange-500" },
  { icon: Heart, name: "Healthcare", count: "756 jobs", color: "bg-red-500" },
  { icon: GraduationCap, name: "Education", count: "534 jobs", color: "bg-indigo-500" },
  { icon: Camera, name: "Media", count: "421 jobs", color: "bg-yellow-500" },
]

export function JobCategoriesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Browse by Category</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore job opportunities across different industries and find the perfect match for your skills.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-gray-50 hover:bg-[#7ED957] transition-all duration-300 cursor-pointer hover:shadow-xl"
            >
              <div
                className={`w-14 h-14 rounded-xl ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <category.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-white transition-colors duration-300">
                {category.name}
              </h3>
              <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">
                {category.count}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
