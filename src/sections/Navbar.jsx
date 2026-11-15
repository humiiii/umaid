import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import { MdArrowOutward } from "react-icons/md";
import { socials } from "../constants";
import EmailContact from "../components/EmailContact";
import useReducedMotion from "../hooks/useReducedMotion";

const menuItems = [
  { id: "work", title: "Work" },
  { id: "expertise", title: "Expertise" },
  { id: "about", title: "About" },
  { id: "contact", title: "Contact" },
];

const menuControlClassName =
  "border-primary/30 text-primary flex min-h-11 cursor-pointer items-center gap-3 rounded-full border bg-black px-4 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:min-h-9";

const Navbar = () => {
  const dialogRef = useRef(null);
  const menuButtonRef = useRef(null);
  const destinationRef = useRef(null);
  const openingRef = useRef(null);
  const closingRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!isMenuOpen || reducedMotion) return;
      openingRef.current = gsap
        .timeline()
        .fromTo(
          dialogRef.current,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 0.55, ease: "power3.inOut" },
        )
        .fromTo(
          ".menu-link-label",
          { yPercent: 115 },
          { yPercent: 0, duration: 0.65, stagger: 0.065, ease: "power3.out" },
          0.22,
        )
        .fromTo(
          "[data-menu-meta]",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.05 },
          0.4,
        );
      return () => {
        closingRef.current?.kill();
        closingRef.current = null;
      };
    },
    {
      scope: dialogRef,
      dependencies: [isMenuOpen, reducedMotion],
      revertOnUpdate: true,
    },
  );

  const openMenu = () => {
    if (dialogRef.current.open) return;
    dialogRef.current.showModal();
    setIsMenuOpen(true);
    lenis?.stop();
  };
  const closeMenu = () => {
    if (closingRef.current || !dialogRef.current.open) return;
    openingRef.current?.kill();
    if (reducedMotion) {
      dialogRef.current.close();
      return;
    }
    closingRef.current = gsap.to(dialogRef.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.35,
      ease: "power3.inOut",
      onComplete: () => dialogRef.current.close(),
    });
  };
  const navigate = (target) => {
    lenis?.start();
    history.pushState(null, "", `#${target.id}`);
    if (lenis)
      lenis.scrollTo(target, { duration: 0.65, immediate: reducedMotion });
    else
      target.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
    target.focus({ preventScroll: true });
  };
  const onClose = () => {
    setIsMenuOpen(false);
    lenis?.start();
    const target = destinationRef.current;
    destinationRef.current = null;
    if (target) navigate(target);
    else menuButtonRef.current?.focus({ preventScroll: true });
  };
  const keepFocusInMenu = (event) => {
    if (event.key !== "Tab") return;
    const controls = Array.from(
      dialogRef.current.querySelectorAll("a[href], button:not([disabled])"),
    );
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
  const goToSection = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    if (dialogRef.current.open) {
      destinationRef.current = target;
      closeMenu();
    } else navigate(target);
  };

  return (
    <>
      <a href="#work" className="skip-link">
        Skip to selected work
      </a>
      <nav
        aria-label="Main navigation"
        className="portfolio-nav fixed top-6 right-6 z-[60] flex items-center gap-1.5 text-black md:right-10"
      >
        <div className="hidden items-center gap-1 md:flex">
          {["work", "about", "contact"].map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(event) => goToSection(event, id)}
              className="bg-primary/95 hover:bg-primary flex min-h-9 items-center rounded-full border border-black/10 px-3 text-sm capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              {id}
            </a>
          ))}
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="portfolio-menu"
          aria-haspopup="dialog"
          onClick={openMenu}
          className={menuControlClassName}
        >
          Menu{" "}
          <span aria-hidden="true" className="flex w-3 flex-col gap-1">
            <span className="h-px w-full bg-current" />
            <span className="h-px w-full bg-current" />
          </span>
        </button>
      </nav>
      <dialog
        ref={dialogRef}
        id="portfolio-menu"
        aria-labelledby="menu-title"
        onClose={onClose}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onKeyDown={keepFocusInMenu}
        data-lenis-prevent="true"
        className="portfolio-dialog bg-primary text-black"
      >
        <div className="menu-shell flex min-h-full flex-col px-6 py-5 md:px-10 md:py-6">
          <div className="flex items-center justify-between gap-4 border-b border-black/20 pb-5">
            <h2 id="menu-title" className="text-sm tracking-wide">
              M. UMAID{" "}
              <span className="ml-3 hidden font-light text-black/50 sm:inline">
                / Navigation
              </span>
            </h2>
            <button
              type="button"
              autoFocus
              onClick={closeMenu}
              className={menuControlClassName}
            >
              Close{" "}
              <span aria-hidden="true" className="relative h-3 w-3">
                <span className="absolute top-1/2 left-0 h-px w-full rotate-45 bg-current" />
                <span className="absolute top-1/2 left-0 h-px w-full -rotate-45 bg-current" />
              </span>
            </button>
          </div>
          <div className="grid flex-1 gap-6 py-6 lg:grid-cols-[1.65fr_0.85fr] lg:gap-24 lg:py-8">
            <nav
              aria-label="All sections"
              className="flex flex-col justify-center"
            >
              {menuItems.map(({ id, title }, index) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(event) => goToSection(event, id)}
                  className="menu-section-link group flex items-baseline gap-5 border-b border-black/20 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:gap-8"
                >
                  <span
                    className="text-sm font-light text-black/50"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <span className="overflow-hidden pb-1">
                    <span className="menu-link-label block text-[clamp(3rem,6.5vw,6.75rem)] leading-[1.04] font-light tracking-[-0.045em]">
                      {title}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="menu-link-arrow ml-auto shrink-0 self-center text-[clamp(1.75rem,3vw,3rem)]"
                  >
                    <MdArrowOutward focusable="false" />
                  </span>
                </a>
              ))}
              <div
                data-menu-meta
                className="mt-6 flex gap-6 text-base font-light text-black/65"
              >
                <a
                  href="#home"
                  onClick={(event) => goToSection(event, "home")}
                  className="underline-offset-4 hover:underline focus-visible:outline-2"
                >
                  Home
                </a>
                <a
                  href="#words"
                  onClick={(event) => goToSection(event, "words")}
                  className="underline-offset-4 hover:underline focus-visible:outline-2"
                >
                  Testimonials
                </a>
              </div>
            </nav>
            <div
              data-menu-meta
              className="flex flex-col justify-between gap-8 lg:border-l lg:border-black/20 lg:pl-10"
            >
              <div className="hidden lg:block">
                <p className="mt-2 max-w-[12ch] text-4xl leading-tight font-light tracking-tight">
                  Have something
                  <br />
                  in mind?
                </p>
                <p className="mt-4 text-base font-light text-black/60">
                  Let’s make it happen.
                </p>
              </div>
              <div>
                <p className="mb-4 text-sm text-black/50">
                  Start a conversation
                </p>
                <EmailContact linkClassName="text-base xl:text-lg" />
              </div>
            </div>
          </div>
          <div
            data-menu-meta
            className="flex flex-wrap items-center justify-between gap-5 border-t border-black/20 pt-5 text-sm font-light"
          >
            <p className="text-black/50">
              Interfaces. Motion. A little personality.
            </p>
            <div className="flex flex-wrap gap-5">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {social.name}{" "}
                  <MdArrowOutward
                    aria-hidden="true"
                    focusable="false"
                    className="inline-block size-4 align-text-bottom"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default Navbar;
