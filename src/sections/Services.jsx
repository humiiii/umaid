const expertise = [
  {
    title: "Interfaces",
    description:
      "Responsive frontends with a careful eye for layout, usability, and the details that make an interface feel right.",
    tools: "React / Next.js / Tailwind CSS",
  },
  {
    title: "Architecture",
    description:
      "Connecting the interface to application state, APIs, and data, with a foundation that stays clear as the project grows.",
    tools: "APIs / Redux / Django / Databases",
  },
  {
    title: "Motion & delivery",
    description:
      "Bringing the experience together through considered animation, smooth interactions, and consistency across devices.",
    tools: "GSAP / Web animation / Deployment",
  },
];

const Services = () => (
  <section
    id="expertise"
    tabIndex={-1}
    aria-labelledby="expertise-title"
    className="px-6 py-20 md:px-10 md:py-28"
  >
    <div className="mb-14 grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
      <p className="text-base">Expertise</p>
      <h2
        id="expertise-title"
        className="max-w-[14ch] text-[clamp(2.75rem,6.5vw,6rem)] leading-[1.02] font-light tracking-tight"
      >
        Structure. Detail.
        <br />
        <span className="text-DarkLava">Motion.</span>
      </h2>
    </div>
    <div className="border-t border-black/30">
      {expertise.map((item) => (
        <article
          key={item.title}
          className="grid gap-5 border-b border-black/30 py-8 md:grid-cols-2 md:gap-16 md:py-10"
        >
          <h3 className="flex items-start gap-5 text-[clamp(2rem,3.5vw,3.5rem)] leading-tight font-light">
            <span
              aria-hidden="true"
              className="bg-gold mt-[0.5em] h-2 w-2 shrink-0 rounded-full"
            />
            {item.title}
          </h3>
          <div className="max-w-[48ch] space-y-5">
            <p className="text-DarkLava text-base leading-relaxed md:text-lg">
              {item.description}
            </p>
            <p className="text-sm leading-relaxed text-black/65">
              {item.tools}
            </p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Services;
