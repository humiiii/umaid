import { useRef, useState } from "react";
import AnimatedHeader from "../components/AnimatedHeader";
import { projects } from "../constants";
import { MdArrowOutward } from "react-icons/md";
import gsap from "gsap";

const ProjectTools = ({ frameworks }) => (
  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm leading-loose md:text-base">
    {frameworks.map((framework) => (
      <span key={framework.id}>{framework.name}</span>
    ))}
  </div>
);

const Works = () => {
  const [previewProject, setPreviewProject] = useState(null);
  const previewRef = useRef(null);

  const canPreview = (event) =>
    event.pointerType === "mouse" &&
    window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
    ).matches;
  const movePreview = (event, immediate = false) => {
    if (!canPreview(event)) return;
    const width = previewRef.current.offsetWidth;
    const height = previewRef.current.offsetHeight;
    gsap.to(previewRef.current, {
      x: Math.max(
        16,
        Math.min(event.clientX + 24, window.innerWidth - width - 16),
      ),
      y: Math.max(
        16,
        Math.min(event.clientY + 24, window.innerHeight - height - 16),
      ),
      duration: immediate ? 0 : 0.25,
      overwrite: "auto",
      ease: "power2.out",
    });
  };
  const showPreview = (event, project) => {
    if (!canPreview(event)) return;
    setPreviewProject(project);
    movePreview(event, true);
    gsap.to(previewRef.current, {
      autoAlpha: 1,
      duration: 0.2,
      overwrite: "auto",
    });
  };
  const hidePreview = () =>
    gsap.to(previewRef.current, {
      autoAlpha: 0,
      duration: 0.15,
      overwrite: "auto",
    });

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
      <div className="grid gap-12 px-6 md:grid-cols-2 md:gap-8 md:px-10">
        {projects.slice(0, 2).map((project) => (
          <a
            key={project.id}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block min-w-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-black"
          >
            <div className="mb-6 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-black/5 p-3 md:p-5">
              <img
                src={project.image}
                alt={`${project.name} website preview`}
                className="h-full w-full rounded-md object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
                decoding="async"
              />
            </div>
            <div className="mb-3 flex items-start justify-between gap-4 border-b border-black/30 pb-4">
              <h3 className="text-[26px] leading-tight font-light lg:text-[32px]">
                {project.name}
              </h3>
              <MdArrowOutward
                aria-hidden="true"
                className="mt-1 size-6 shrink-0"
              />
            </div>
            <ProjectTools frameworks={project.frameworks} />
          </a>
        ))}
      </div>
      <div className="mt-16 px-6 md:px-10">
        <h3 className="mb-6 text-base">More projects</h3>
        <div onPointerLeave={hidePreview}>
          {projects.slice(2).map((project) => (
            <a
              key={project.id}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={(event) => showPreview(event, project)}
              onPointerMove={movePreview}
              onPointerLeave={hidePreview}
              onClick={hidePreview}
              className="project-row group relative isolate block overflow-hidden border-t border-black/40 px-4 py-6 last:border-b focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:px-6"
            >
              <div className="mb-2 flex items-start justify-between gap-4">
                <h4 className="text-[26px] leading-tight font-light lg:text-[32px]">
                  {project.name}
                </h4>
                <MdArrowOutward
                  aria-hidden="true"
                  className="mt-1 size-6 shrink-0"
                />
              </div>
              <ProjectTools frameworks={project.frameworks} />
              <img
                src={project.image}
                alt={`${project.name} website preview`}
                loading="lazy"
                decoding="async"
                className="mt-5 aspect-[16/10] w-full rounded-xl bg-black/5 object-contain p-3 md:hidden"
              />
            </a>
          ))}
        </div>
      </div>
      <div
        ref={previewRef}
        aria-hidden="true"
        className="bg-primary pointer-events-none invisible fixed top-0 left-0 z-50 hidden aspect-[16/10] w-[min(360px,40vw)] overflow-hidden rounded-xl p-3 opacity-0 shadow-[0_20px_50px_rgba(0,0,0,0.2)] motion-reduce:!hidden md:block"
      >
        {previewProject && (
          <img
            src={previewProject.image}
            alt=""
            className="h-full w-full rounded-md object-contain"
          />
        )}
      </div>
    </section>
  );
};

export default Works;
