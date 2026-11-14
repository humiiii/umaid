import AnimatedHeader from "../components/AnimatedHeader";
import { wordsData } from "../constants";

const Words = () => (
  <section
    id="words"
    tabIndex={-1}
    aria-label="Testimonials"
    className="bg-primary rounded-t-4xl pb-16 text-black"
  >
    <AnimatedHeader
      title="Words"
      subTitle="Testimonials"
      text={`Let yourself be silently drawn by the strange\npull of what you really love\n{ Rumi }`}
      textColor="text-black"
    />
    <div className="grid gap-x-16 px-6 md:px-10 lg:grid-cols-2">
      {wordsData.map((word) => (
        <article key={word.title} className="border-t border-black/25 py-8">
          <h3 className="mb-5 text-3xl font-light lg:text-4xl">{word.title}</h3>
          <p className="text-DarkLava max-w-[62ch] text-base leading-relaxed md:text-lg">
            {word.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-relaxed text-black/60">
            {word.items.map((item) => (
              <li key={item.title}>{item.title}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Words;
