import { SectionContainer, SectionHeader } from "@/components/ui/section-container"

const testimonials = [
  {
    content:
      "Soumya's Excellence in Web Development helped us build a better HR and Payroll system for our company.",
    author: "Mr. Abhishek Tondak",
    role: "CEO",
    company: "TMS Groups",
  },
  {
    content:
      "He collaborated very well with the team to build our all new website and we are very happy with the results.",
    author: "Jürgen",
    role: "Senior Developer",
    company: "Lieferando.de",
  },
]

export default function Testimonials() {
  return (
    <SectionContainer id="testimonials">
      <SectionHeader title="Testimonials" />

      <div className="grid gap-4 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.author}
            className="flex flex-col rounded-xl border border-border bg-card p-6 md:p-8"
          >
            <blockquote className="flex-1 text-lg leading-relaxed text-foreground md:text-xl">
              &ldquo;{testimonial.content}&rdquo;
            </blockquote>
            <figcaption className="mt-8 border-t border-border pt-5 text-sm">
              <span className="block font-medium text-foreground">{testimonial.author}</span>
              <span className="mt-1 block text-secondary-text">{testimonial.role}, {testimonial.company}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionContainer>
  )
}
