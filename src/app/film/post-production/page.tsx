import type { Metadata } from "next";
import Image from "next/image";
import {
  VxBezel,
  VxButton,
  VxFooter,
  VxHeader,
  VxKicker,
  VxMotion,
  VxSectionHead,
} from "@/components/cinema/vanguard-chrome";
import { cinemaSerif } from "@/components/cinema/fonts";
import {
  deliveryFormats,
  editingCapabilities,
  editingProcess,
} from "@/content/film-work";

const description =
  "Post-production by Imran — video editing, scope-accurate colour grading, dialogue & sound mix, bilingual subtitles and motion graphics across a transparent ten-stage workflow.";

export const metadata: Metadata = {
  title: "Post-Production — Video Editing, Colour & Sound",
  description,
  alternates: { canonical: "/film/post-production" },
  openGraph: {
    title: "Post-Production & Video Editing Process | Made by Imran",
    description,
    images: ["/images/film/edit-suite.jpg"],
  },
};

export default function PostProductionPage() {
  return (
    <div className={`vx ${cinemaSerif.variable}`}>
      <VxHeader />
      <VxMotion />

      <main id="main-content" className="vx-page">
        {/* ---------- 1. Edit Suite Hero + Animated NLE Timeline ---------- */}
        <section className="vx-subhero" aria-labelledby="post-title">
          <div className="vx-subhero__bg" aria-hidden="true">
            <Image
              src="/images/film/edit-suite.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              data-parallax="8"
            />
          </div>

          <div className="vx-wrap vx-subhero__inner">
            <div>
              <p className="vx-eyebrow">
                <span>Post-Production</span>
                Editing · Colour · Sound · Motion
              </p>
              <h1 id="post-title" className="vx-display" data-entry-heading>
                The story is forged <em>in the edit.</em>
              </h1>
              <p className="vx-lede" style={{ marginTop: 20 }}>
                Editing is never just cutting clips to music. It is distilling
                hours of footage into an unmistakable narrative, balancing
                colour on calibrated scopes, and mixing sound so every word
                lands cleanly.
              </p>

              <div className="vx-hero__actions" style={{ marginTop: 24 }}>
                <VxButton href="/about#contact">Let’s Talk</VxButton>
                <VxButton href="/film#work" variant="ghost">
                  Watch finished films
                </VxButton>
              </div>

              <nav
                className="vx-pill-jumps"
                aria-label="Post-production sections"
              >
                <a href="#pillars" className="vx-pill-jump">
                  <span>01</span> Craft Pillars
                </a>
                <a href="#workflow" className="vx-pill-jump">
                  <span>02</span> 10-Stage Workflow
                </a>
                <a href="#deliverables" className="vx-pill-jump">
                  <span>03</span> Master Deliverables
                </a>
              </nav>
            </div>

            {/* Live Multi-Track NLE Finishing Console */}
            <VxBezel coreClassName="vx-nle">
              <div className="vx-nle__head">
                <span>MASTER TIMELINE · 24.00 FPS</span>
                <span>TC 00:02:14:08 · -14 LUFS</span>
              </div>

              <div className="vx-nle__tracks" aria-hidden="true">
                <span className="vx-nle__playhead" />

                <div className="vx-nle__row">
                  <small>V3 GFX</small>
                  <div className="vx-nle__clips">
                    <i style={{ width: "26%", background: "rgba(235,109,61,0.55)" }} />
                    <i style={{ width: "18%", background: "transparent" }} />
                    <i style={{ width: "38%", background: "rgba(235,109,61,0.45)" }} />
                  </div>
                </div>

                <div className="vx-nle__row">
                  <small>V2 LUT</small>
                  <div className="vx-nle__clips">
                    <i style={{ width: "92%", background: "rgba(223,194,152,0.38)" }} />
                  </div>
                </div>

                <div className="vx-nle__row">
                  <small>V1 CUT</small>
                  <div className="vx-nle__clips">
                    <i style={{ width: "22%", background: "rgba(223,194,152,0.72)" }} />
                    <i style={{ width: "31%", background: "rgba(223,194,152,0.56)" }} />
                    <i style={{ width: "19%", background: "rgba(223,194,152,0.72)" }} />
                    <i style={{ width: "24%", background: "rgba(223,194,152,0.6)" }} />
                  </div>
                </div>

                <div className="vx-nle__row">
                  <small>A1 VOX</small>
                  <div className="vx-nle__clips">
                    <i style={{ width: "44%", background: "rgba(91,214,149,0.5)" }} />
                    <i style={{ width: "10%", background: "transparent" }} />
                    <i style={{ width: "42%", background: "rgba(91,214,149,0.5)" }} />
                  </div>
                </div>

                <div className="vx-nle__row">
                  <small>A2 MIX</small>
                  <div className="vx-nle__clips">
                    <i style={{ width: "96%", background: "rgba(91,214,149,0.28)" }} />
                  </div>
                </div>
              </div>

              <div className="vx-nle__head">
                <span>Bilingual EN / AR Subtitles</span>
                <span>Rec.709 · ProRes &amp; H.264</span>
              </div>
            </VxBezel>
          </div>
        </section>

        {/* ---------- 2. Three Finishing Pillars (#pillars) ---------- */}
        <section
          id="pillars"
          className="vx-section vx-wrap"
          aria-labelledby="pillars-title"
        >
          <VxSectionHead
            no="01"
            eyebrow="Finishing Craft"
            id="pillars-title"
            title={
              <>
                Picture, colour and sound. <em>One coherent finish.</em>
              </>
            }
            lede="Whether Imran filmed your production or you are sending raw camera media from an external crew, every project receives the same obsessive treatment across narrative rhythm, colour science and audio clarity."
          />

          <div className="vx-pillars">
            {editingCapabilities.map((capability, index) => (
              <VxBezel
                key={capability.title}
                data-reveal
                style={{ "--i": index } as React.CSSProperties}
              >
                <div className="vx-pillar__img">
                  <Image
                    src={capability.image}
                    alt={capability.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="vx-pillar__body">
                  <span>0{index + 1} · Specialist Suite</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.detail}</p>
                </div>
              </VxBezel>
            ))}
          </div>
        </section>

        {/* ---------- 3. Ten-Stage Post-Production Workflow (#workflow) ---------- */}
        <section
          id="workflow"
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="workflow-title"
        >
          <VxSectionHead
            no="02"
            eyebrow="The Ten-Stage Pipeline"
            id="workflow-title"
            title={
              <>
                Nothing lost. Nothing rushed. <em>Every frame accounted for.</em>
              </>
            }
            lede="A transparent ten-step workflow protects your footage with triple-copy backups, surfaces the story structure early, streamlines time-coded review rounds and delivers broadcast-clean masters."
          />

          <div className="vx-rail-wrap">
            <div className="vx-rail-line" aria-hidden="true">
              <span data-vx-rail />
            </div>

            <ol className="vx-timeline">
              {editingProcess.map((item, index) => (
                <li
                  key={item.step}
                  data-reveal
                  style={{ "--i": index % 3 } as React.CSSProperties}
                >
                  <VxBezel coreClassName="vx-step-shell">
                    <div className="vx-step__num">{item.step}</div>
                    <div className="vx-step__content">
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </div>
                    <div className="vx-step__outcome">
                      <small>Client Outcome</small>
                      <p>{item.outcome}</p>
                    </div>
                  </VxBezel>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- 4. Multi-Screen Mastering & Deliverables (#deliverables) ---------- */}
        <section
          id="deliverables"
          className="vx-section vx-section--line vx-wrap"
          aria-labelledby="deliverables-title"
        >
          <VxBezel coreClassName="vx-deliverables-shell" data-reveal>
            <div>
              <VxKicker no="03">Final Masters</VxKicker>
              <h2 id="deliverables-title" className="vx-h2">
                Mastered for <em>every screen.</em>
              </h2>
              <p className="vx-body" style={{ marginTop: 18 }}>
                Every approved cut is mastered for the exact venues where your
                audience watches — from conference LED walls and executive
                presentations to YouTube, LinkedIn and 9:16 vertical social
                feeds, complete with bilingual English and Arabic subtitle
                packages.
              </p>

              <div className="vx-ratios" aria-label="Supported aspect ratios">
                <div className="vx-ratio vx-ratio--16x9">16:9</div>
                <div className="vx-ratio vx-ratio--4x5">4:5</div>
                <div className="vx-ratio vx-ratio--9x16">9:16</div>
                <div className="vx-ratio vx-ratio--1x1">1:1</div>
              </div>
            </div>

            <ul className="vx-check-list">
              {deliveryFormats.map((format) => (
                <li key={format}>{format}</li>
              ))}
            </ul>
          </VxBezel>
        </section>

        {/* ---------- 5. Closing Stage ---------- */}
        <section className="vx-closing" aria-labelledby="post-closing-title">
          <div className="vx-closing__media" aria-hidden="true">
            <Image
              src="/images/film/edit-color.jpg"
              alt=""
              fill
              sizes="100vw"
              data-parallax="10"
            />
          </div>

          <div className="vx-wrap vx-closing__inner">
            <VxKicker no="04">Send Footage or a Brief</VxKicker>
            <h2 id="post-closing-title" className="vx-display" data-reveal>
              Your footage holds a great film. <em>Let’s shape it.</em>
            </h2>
            <div className="vx-closing__cta" data-reveal>
              <VxButton href="/about#contact">Let’s Talk</VxButton>
              <VxButton href="/film/cinematography" variant="ghost">
                Explore cinematography
              </VxButton>
            </div>
          </div>
        </section>
      </main>

      <VxFooter />
    </div>
  );
}
