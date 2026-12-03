import { useRef, useState } from "react";
import { MdArrowForward, MdArrowOutward, MdClose } from "react-icons/md";
import AnimatedHeader from "../components/AnimatedHeader";
import { atsNocProject, projects } from "../constants";

const featuredProjects = projects.slice(0, 2);
const moreProjects = projects.slice(2);

const FeaturedProject = ({ project }) => (
  <a
    href={project.href}
    target="_blank"
    rel="noopener noreferrer"
    className="project-card block min-w-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-black md:row-span-4 md:grid md:grid-rows-subgrid"
  >
    <div className="aspect-[16/10] overflow-hidden rounded-lg bg-black/5">
      <img
        src={project.image}
        alt=""
        decoding="async"
        className={`project-card-image h-full w-full ${project.role ? "bg-white object-contain" : "object-cover object-top"}`}
      />
    </div>
    <div className="mt-5 flex items-start justify-between gap-2 border-b border-black/30 pb-3">
      <h3 className="min-w-0 text-[28px] leading-tight font-light lg:text-[34px]">
        {project.name}
      </h3>
      <MdArrowOutward
        aria-hidden="true"
        className="project-card-arrow mt-1 size-6 shrink-0"
      />
    </div>
    <div className="mt-3 max-w-[55ch] space-y-1 text-sm leading-relaxed text-black/80 md:text-base">
      {project.role && <p>{project.role}</p>}
      {project.description && <p>{project.description}</p>}
    </div>
    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm leading-relaxed text-black/75">
      {project.frameworks.map((framework) => (
        <li key={framework}>{framework}</li>
      ))}
    </ul>
  </a>
);

const MoreProjects = ({ onOpenCaseStudy }) => {
  const [preview, setPreview] = useState({
    index: 0,
    visible: false,
    slide: false,
  });

  function showPreview(event, index) {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia(
        "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
      ).matches
    ) {
      return;
    }
    setPreview((current) =>
      current.visible && current.index === index
        ? current
        : { index, visible: true, slide: current.visible },
    );
  }

  function hidePreview() {
    setPreview((current) =>
      current.visible ? { ...current, visible: false } : current,
    );
  }

  return (
    <section
      aria-labelledby="more-projects-title"
      className="mt-12 px-6 md:mt-16 md:px-10"
    >
      <h3
        id="more-projects-title"
        className="mb-4 text-xl font-light sm:text-2xl"
      >
        More projects
      </h3>
      <ul className="border-b border-black/25" onPointerLeave={hidePreview}>
        {moreProjects.map((project, index) => {
          const Row = project.href ? "a" : "button";
          const Arrow = project.href ? MdArrowOutward : MdArrowForward;
          const actionProps = project.href
            ? {
                href: project.href,
                target: "_blank",
                rel: "noopener noreferrer",
                onClick: hidePreview,
              }
            : {
                type: "button",
                "aria-haspopup": "dialog",
                "aria-controls": "ats-noc-study",
                onClick: () => {
                  hidePreview();
                  onOpenCaseStudy();
                },
              };

          return (
            <li key={project.name} className="border-t border-black/25">
              <Row
                {...actionProps}
                onPointerEnter={(event) => showPreview(event, index)}
                aria-label={`${project.action}: ${project.name}`}
                className="project-hover-row relative isolate flex w-full cursor-pointer items-center justify-between gap-4 overflow-hidden px-2 py-3 text-left text-black focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-3 sm:px-4"
              >
                <span className="min-w-0 lg:max-w-[47%]">
                  <span className="block text-2xl leading-tight font-light md:text-[28px]">
                    {project.name}
                  </span>
                  <span className="mt-0.5 block text-sm opacity-75">
                    {project.category}
                  </span>
                </span>
                <Arrow
                  aria-hidden="true"
                  className="size-5 shrink-0 sm:size-6"
                />
              </Row>
            </li>
          );
        })}
      </ul>
      <div
        aria-hidden="true"
        data-visible={preview.visible}
        className="project-hover-preview bg-primary pointer-events-none fixed top-1/2 left-3/4 z-50 aspect-video w-[min(38vw,35rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg shadow-[0_16px_48px_rgba(0,0,0,0.22)]"
      >
        <div
          className="project-hover-track flex h-full flex-col-reverse"
          data-slide={preview.slide}
          style={{ transform: `translateY(${preview.index * 100}%)` }}
        >
          {moreProjects.map((project) => (
            <img
              key={project.name}
              src={project.image}
              alt=""
              decoding="async"
              className="h-full w-full shrink-0 object-cover object-top"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Works = () => {
  const caseStudyRef = useRef(null);

  return (
    <section
      id="work"
      tabIndex={-1}
      aria-label="Selected work"
      className="flex min-h-screen flex-col pb-16"
    >
      <AnimatedHeader
        title="works"
        subTitle="Selected work"
        text={`The alchemy of chaos and vision\nwhere hands shape what\nthe soul whispers`}
        textColor="text-black"
      />
      <div className="grid gap-10 px-6 md:grid-cols-2 md:gap-x-8 md:gap-y-0 md:px-10">
        {featuredProjects.map((project) => (
          <FeaturedProject key={project.name} project={project} />
        ))}
      </div>
      <MoreProjects onOpenCaseStudy={() => caseStudyRef.current.showModal()} />
      <dialog
        id="ats-noc-study"
        ref={caseStudyRef}
        aria-labelledby="ats-noc-title"
        data-lenis-prevent
        className="project-case-study bg-primary m-auto max-h-[calc(100dvh-2rem)] w-[min(48rem,calc(100%-2rem))] max-w-none overflow-y-auto overscroll-contain rounded-2xl p-5 text-black md:p-7"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="mb-1 text-sm text-black/70">Case study</p>
            <h3
              id="ats-noc-title"
              className="text-3xl leading-tight font-light"
            >
              {atsNocProject.name}
            </h3>
          </div>
          <form method="dialog">
            <button
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-black/25 hover:bg-black/5"
              aria-label="Close case study"
            >
              <MdClose aria-hidden="true" className="size-5" />
            </button>
          </form>
        </div>
        <p className="mb-4 max-w-[62ch] leading-relaxed">
          I built a dashboard that turns Excel uploads into a searchable list of
          sites, grouped by urgency. A browser worker validates the file and
          classifies each site so operators can see which readings need
          attention.
        </p>
        <figure>
          <img
            src={atsNocProject.image}
            alt="ATS NOC dashboard showing priority summaries and a table of sites that need attention"
            className="w-full rounded-lg"
          />
          <figcaption className="mt-2 text-sm text-black/70">
            Dashboard shown with sample data.
          </figcaption>
        </figure>
      </dialog>
    </section>
  );
};

export default Works;
