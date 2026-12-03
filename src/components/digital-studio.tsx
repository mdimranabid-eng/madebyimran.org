"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LiquidGallery } from "./liquid-gallery";
import { content, websitePreviews } from "@/content/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function DigitalStudio() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ds-wordmark, .ds-topnav, .ds-intro-note", {
          opacity: 0,
          y: 18,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        });
        ScrollTrigger.create({
          trigger: root.current,
          start: "top -90",
          end: "bottom top",
          toggleClass: { targets: ".ds-header", className: "is-scrolled" },
        });
        gsap.fromTo(
          ".ds-statement h2",
          { opacity: 0.3, y: 45 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".ds-statement",
              start: "top 90%",
              end: "top 40%",
              scrub: 0.6,
            },
          },
        );
        gsap.fromTo(
          ".ds-services",
          { scale: 0.94, borderRadius: "75px" },
          {
            scale: 1,
            borderRadius: "35px",
            ease: "none",
            transformOrigin: "center top",
            scrollTrigger: {
              trigger: ".ds-services",
              start: "top 95%",
              end: "top 30%",
              scrub: 0.7,
            },
          },
        );
        // Each illustration responds to its own viewport position, including on phones.
        gsap.utils.toArray<HTMLElement>(".ds-service-art").forEach((art) => {
          const animation = gsap.timeline({
            scrollTrigger: {
              trigger: art,
              start: "top 90%",
              end: "bottom 35%",
              scrub: 0.8,
            },
            defaults: { ease: "power2.out" },
          });
          if (art.classList.contains("ds-art-design")) {
            animation.from(art.querySelectorAll("i"), {
              x: 0, rotation: 0, scale: 0.65, opacity: 0.25, stagger: 0.12,
            }).from(art.querySelector("span"), { y: 22, scale: 0.8, opacity: 0 }, 0.2);
          } else if (art.classList.contains("ds-art-code")) {
            animation.from(art.querySelector("i"), {
              rotation: -25, scale: 0.65, y: 35,
            }).from(art.querySelector("span"), {
              scale: 0.6, rotation: -10, opacity: 0.15,
            }, 0);
          } else {
            animation.from(art.querySelector("div"), {
              y: 55, rotation: 10, scale: 0.8,
            }).from(art.querySelector("b"), { x: -18, y: 18, opacity: 0.15 }, 0.15);
          }
        });
        gsap.utils.toArray<HTMLElement>(".ds-project").forEach((project) => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: project,
              start: "top 92%",
              end: "top 35%",
              scrub: 0.6,
            },
          });
          timeline.fromTo(
            project.querySelector(".ds-project-image"),
            { y: 55, scale: 0.94, opacity: 0.5 },
            { y: 0, scale: 1, opacity: 1, ease: "none" },
            0,
          );
          timeline.fromTo(
            project.querySelector(".ds-project-copy"),
            { y: 35, opacity: 0.25 },
            { y: 0, opacity: 1, ease: "none" },
            0,
          );
        });
        gsap.fromTo(
          ".ds-process .ds-section-top, .ds-contact h2",
          { opacity: 0.3, y: 35 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: {
              trigger: ".ds-process",
              start: "top 90%",
              end: "bottom 40%",
              scrub: 0.6,
            },
          },
        );
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <main id="main-content" ref={root} className="digital-page ds-page">
      <div className="ds-pinned-hero">
        <header className="ds-header">
          <Link
            className="ds-wordmark"
            href="/"
            aria-label="Made by Imran. Home"
          >
            madeby<span>imran.</span>
          </Link>
          <nav className="ds-topnav" aria-label="Digital navigation">
            <a href="#selected-work">Projects</a>
            <a href="#services">Services</a>
            <Link href="/mobile-apps">Mobile apps</Link>
            <Link href="/digital/lets-talk">Let’s Talk</Link>
          </nav>
        </header>

        <section
          className="ds-hero"
          aria-label="Website design and development"
        >
          <div className="ds-intro-note">
            <span className="ds-status" />
            Independent designer & developer.
            <br />
            From the first idea to the final detail.
          </div>
          <h1 className="ds-accessible-title" data-entry-heading>
            Designed to be felt. Built to perform.
          </h1>
          <LiquidGallery />
          <div className="ds-hero-bottom">
            <span>Scroll to explore</span>
            <a href="#selected-work" aria-label="Explore selected websites">
              ↓
            </a>
            <span>Websites. Interfaces. Experiences.</span>
          </div>
        </section>
      </div>
      <div className="ds-content-sheet">
        <section className="ds-statement" aria-label="Design approach">
          <h2>
            Designed to be felt.
            <br />
            <span>Built to perform.</span>
          </h2>
          <div className="ds-statement-bottom">
            <p>
              Custom websites with a distinct visual identity, crafted end to
              end, from design to development.
            </p>
            <Link className="ds-round-link" href="/digital/lets-talk">
              Let’s talk <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section id="services" className="ds-services">
          <div className="ds-section-top">
            <h2>
              One person.
              <br />
              <span>The whole picture.</span>
            </h2>
            <p>
              I bring design and development together so your website feels like
              your business, and works for the people who use it.
            </p>
          </div>
          <div className="ds-service-grid">
            <article>
              <div className="ds-service-art ds-art-design" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>Design</span>
              </div>
              <h3>A presence of your own.</h3>
              <p>
                Visual direction, thoughtful typography and clear content that
                give people a reason to remember your business.
              </p>
            </article>
            <article>
              <div className="ds-service-art ds-art-code" aria-hidden="true">
                <span>&lt;/&gt;</span>
                <i />
              </div>
              <h3>Built around real needs.</h3>
              <p>
                Responsive websites and useful web applications. The platform
                follows your goals, your content and your team.
              </p>
            </article>
            <article>
              <div className="ds-service-art ds-art-launch" aria-hidden="true">
                <div>
                  <span>Ready for launch</span>
                  <b>↗</b>
                  <i />
                </div>
              </div>
              <h3>Considered through launch.</h3>
              <p>
                Mobile layouts, accessible interactions, performance and
                deployment, with a clear path for what comes next.
              </p>
            </article>
          </div>
        </section>

        <section id="selected-work" className="ds-work" tabIndex={-1}>
          <div className="ds-work-heading">
            <h2>Selected websites</h2>
            <span>Six different businesses. Six distinct experiences.</span>
          </div>
          <nav className="ds-project-index" aria-label="Choose a website project">
            {content.cases.map((project, index) => (
              <a key={project.slug} href={`#project-${project.slug}`}>
                <span>{String(index + 1).padStart(2, "0")}</span> {project.title}
              </a>
            ))}
          </nav>
          {content.cases.map((project, index) => (
            <article className="ds-project" id={`project-${project.slug}`} key={project.slug}>
              <div className="ds-project-meta">
                <span>{String(index + 1).padStart(2, "0")} /</span>
                <span>{project.category}</span>
                <span>{project.stack.join(" · ")}</span>
              </div>
              <div className="ds-project-body">
                <a
                  className="ds-project-image"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} website (new tab)`}
                >
                  <Image
                    src={websitePreviews[project.slug][0].src}
                    alt={`${project.title} homepage design`}
                    width={1440}
                    height={1000}
                    sizes="(max-width:700px) 90vw, 55vw"
                  />
                  <span>
                    Open website <span aria-hidden="true">↗</span>
                  </span>
                </a>
                <div className="ds-project-copy">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {new URL(project.live).hostname}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="ds-process" id="process">
          <div className="ds-section-top">
            <h2>
              From a thought
              <br />
              to a <span>real thing.</span>
            </h2>
            <p>
              A direct conversation. A clear direction. One continuous process
              from design to a working website.
            </p>
          </div>
          <div className="ds-process-steps">
            <article>
              <span>01</span>
              <h3>Understand.</h3>
              <p>
                We talk about your business, your audience and what the website
                needs to do.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Shape.</h3>
              <p>
                I explore the visual direction and turn the key journeys into a
                responsive design.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Build.</h3>
              <p>
                I develop, test and launch the experience, with your feedback at
                the decisions that matter.
              </p>
            </article>
          </div>
        </section>

        <section className="ds-contact" id="contact">
          <p>Have something in mind?</p>
          <h2>
            Good work starts
            <br />
            with a <span>conversation.</span>
          </h2>
          <Link className="ds-contact-button" href="/digital/lets-talk">
            Let’s talk <span aria-hidden="true">↗</span>
          </Link>
          <div className="ds-footer">
            <Link href="/">made by imran.</Link>
            <Link href="/film">Film & documentary</Link>
            <Link href="/digital/lets-talk">Let’s Talk</Link>
            <span>Independent in spirit. Intentional by design.</span>
          </div>
        </section>
      </div>
    </main>
  );
}
