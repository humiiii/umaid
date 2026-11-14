import { MdArrowOutward, MdArrowUpward } from "react-icons/md";
import { socials } from "../constants";
import EmailContact from "../components/EmailContact";

const Contact = () => (
  <footer
    id="contact"
    tabIndex={-1}
    aria-labelledby="contact-title"
    className="contact-footer text-primary overflow-hidden bg-black px-6 pt-16 md:px-10 md:pt-24"
  >
    <div className="grid gap-10 border-b border-white/25 pb-12 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20">
      <div>
        <p className="mb-8 text-base text-white/65">You dream it, I code it.</p>
        <a
          href="mailto:muhammadumaid6@gmail.com"
          className="group focus-visible:outline-gold inline-flex max-w-full items-center gap-5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-8 md:gap-8"
        >
          <h2
            id="contact-title"
            className="text-[clamp(3.75rem,9vw,9rem)] leading-none font-light tracking-[-0.05em]"
          >
            Let’s talk.
          </h2>
          <span className="border-gold text-gold group-hover:bg-gold flex size-14 shrink-0 items-center justify-center rounded-full border transition-colors group-hover:text-black md:size-20">
            <MdArrowOutward aria-hidden="true" className="size-7 md:size-10" />
          </span>
        </a>
      </div>
      <blockquote className="max-w-[42ch] text-base leading-relaxed text-white/65 lg:justify-self-end">
        <p>
          I am truly near. I respond to one’s prayer when they call upon Me. So
          speak, He hears even the whispers of your heart.
        </p>
        <cite className="mt-3 block text-sm text-white/45 not-italic">{`{ Qur’an 2:186 }`}</cite>
      </blockquote>
    </div>

    <div className="grid gap-10 py-10 md:grid-cols-[1.4fr_1fr] md:gap-16 md:py-14">
      <div>
        <h3 className="mb-4 text-sm text-white/50">Say hello</h3>
        <EmailContact
          className="items-start"
          linkClassName="text-[clamp(1.125rem,2.2vw,2rem)] leading-relaxed"
        />
      </div>
      <div className="grid grid-cols-2 gap-8 md:gap-16 md:justify-self-end">
        <div>
          <h3 className="mb-3 text-sm text-white/50">Elsewhere</h3>
          <div className="flex flex-col items-start gap-1">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group focus-visible:outline-gold inline-flex min-h-11 items-center gap-3 text-base underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {social.name}
                <MdArrowOutward
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer navigation">
          <h3 className="mb-3 text-sm text-white/50">Explore</h3>
          <div className="flex flex-col items-start gap-1">
            {[
              { id: "work", title: "Work" },
              { id: "expertise", title: "Expertise" },
              { id: "about", title: "About" },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="focus-visible:outline-gold inline-flex min-h-11 items-center text-base underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {item.title}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </div>

    <div className="border-t border-white/25 pt-8">
      <p className="mb-6 text-base text-white/65">Just imagine, I code.</p>
      <p
        aria-hidden="true"
        className="text-[clamp(3.5rem,15.7vw,16rem)] leading-[0.95] tracking-[-0.06em] whitespace-nowrap select-none"
      >
        M. UMAID
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-white/25 py-6 text-sm text-white/55">
        <p>© {new Date().getFullYear()} M. Umaid Rather</p>
        <a
          href="#home"
          className="text-primary focus-visible:outline-gold inline-flex min-h-11 items-center gap-2 rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Back to top <MdArrowUpward aria-hidden="true" className="size-4" />
        </a>
      </div>
    </div>
  </footer>
);

export default Contact;
