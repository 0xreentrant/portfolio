export type Testimonial = {
  name: string
  role?: string
  relation?: string
  quote: string
  photo: { src: string; alt: string }
}

export const testimonials: Testimonial[] = [
  {
    name: "Shane Runquist",
    role: "Interim CTO at Revolve",
    photo: { src: "/photos/shane-runquist.jpg", alt: "Shane Runquist" },
    quote:
      "I can highly recommend Alex's AI consulting services. Our 1-on-1 session helped me upskill my use of today's tools and walked through a specific task: research a startup and prepare me for their open CTO position. Besides kick-starting the research and effectively preparing me for a discussion with the founders, Alex guided my approach to AI in general. Which model to use for which tasks, and why? How to reduce token usage? What prompting techniques will get the results you want? Alex can quickly help you optimize your work flow with a direct and friendly approach.",
  },
  {
    name: "Tim Andes",
    role: "Cloud Infrastructure Engineer",
    photo: { src: "/photos/tim-andes.jpg", alt: "Tim Andes" },
    quote:
      "Alex is a unicorn. A seasoned Full-Stack Engineer with over 12 years of experience in building robust software solutions. He has a proven track record of delivering high-quality applications, Alex excels in leading teams, mentoring colleagues like myself, and optimizing user experiences. His ability to significantly reduce deployment times, increase application speed, and improve user engagement speaks for itself via the impacts made in his job experiences. Alex's strong technical skills, coupled with his contagious optimism and incredible work ethic, make him one fullstack engineer you do not want to miss out on hiring.",
  },
]
