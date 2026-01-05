import { useState } from "react"

// 1. Make id optional using the '?' symbol
export type FAQItem = {
  id?: string 
  question: string 
  answer: string
}

type FAQProps = {
  title?: string
  items: FAQItem[]
}

function FAQ({ title = "FAQ", items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-24 bg-[#f3f7ff]">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-xl md:text-4xl font-semibold text-center">{title}</h2>

        <div className="mt-14 space-y-4">
          {items.map((item, index) => (
            // 2. Use item.id OR the index as a key to prevent errors
            <div key={item.id || index} className="bg-white rounded-xl shadow-sm">
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between px-6 py-5 border-l-4 border-l-gray-800 text-left cursor-pointer"
              >
                <span className="text-sm md:text-xl font-medium">{item.question}</span>
                <span className="text-3xl font-bold">{openIndex === index ? "−" : "+"}</span>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-lg text-gray-600 border-l-4 border-l-gray-800 leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ