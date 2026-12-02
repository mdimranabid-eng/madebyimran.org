"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { content } from "@/content/portfolio";
gsap.registerPlugin(ScrollTrigger, useGSAP);
export function Devices({
  interactive = false,
  variant = "laptop",
}: {
  interactive?: boolean;
  variant?: "laptop" | "phone";
}) {
  const root = useRef<HTMLDivElement>(null);
  const [collection, setCollection] = useState(0);
  useGSAP(
    () => {
      if (!interactive) return;
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 760px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".device-laptop",
            { y: 25, rotateX: 7 },
            {
              y: -20,
              rotateX: 0,
              scrollTrigger: {
                trigger: root.current,
                start: "top 80%",
                end: "bottom 15%",
                scrub: 1,
              },
            },
          );
          gsap.fromTo(
            ".device-phone",
            { y: 55 },
            {
              y: -35,
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          );
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <div
      ref={root}
      className={`devices ${variant === "phone" ? "phone-feature" : ""}`}
    >
      <div className="device-laptop">
        <div className="camera-dot" />
        <div className="laptop-screen">
          <div className="mock-nav">
            <span className="mock-brand">{content.mockup.brand}</span>
            <div>
              {content.mockup.collections.map((item, i) =>
                interactive ? (
                  <button
                    key={item}
                    aria-pressed={collection === i}
                    onClick={() => setCollection(i)}
                  >
                    {item}
                  </button>
                ) : (
                  <span key={item}>{item}</span>
                ),
              )}
            </div>
            <span aria-hidden="true">＋</span>
          </div>
          <div className="mock-image">
            <Image
              src={
                content.mockup.collectionImages[collection] ||
                content.mockup.image
              }
              alt="Demo furniture store collection"
              fill
              sizes="(max-width:700px) 65vw, (max-width:1000px) 40vw, 650px"
            />
            <div className="mock-copy">
              <span>{content.mockup.caption}</span>
              <div className="mock-headline">{content.mockup.heading}</div>
              <span className="mock-cta">
                Explore {content.mockup.collections[collection].toLowerCase()} ↗
              </span>
            </div>
          </div>
          <div className="mock-bottom">
            <span>{content.mockup.footer}</span>
            <span>{content.mockup.footerAction}</span>
          </div>
        </div>
        <div className="laptop-base" />
      </div>
      <div className="device-phone">
        <div className="phone-island" />
        <div className="phone-screen">
          <span className="phone-time">
            9:41 <span>•••</span>
          </span>
          <span className="mock-brand">
            {variant === "phone"
              ? content.mockup.phoneBrand
              : content.mockup.brand}
          </span>
          <div className="phone-headline">{content.mockup.phoneTitle}</div>
          <div className="phone-image">
            <Image
              src={
                variant === "phone"
                  ? content.mockup.phoneImage
                  : content.mockup.image
              }
              alt="Demo mobile interface with editorial photography"
              fill
              sizes="180px"
            />
          </div>
          <p>{content.mockup.phoneSubtitle}</p>
          <div className="phone-controls">
            <span>⌂</span>
            <span>＋</span>
            <span>○</span>
          </div>
        </div>
      </div>
    </div>
  );
}
