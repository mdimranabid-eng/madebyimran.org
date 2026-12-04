"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { content, websitePreviews } from "@/content/portfolio";

/** Canvas bends the imagery; real links keep the gallery keyboard/touch accessible. */
export function LiquidGallery() {
  const t = useTranslations("digital.hero");
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const gallery = root.current!;
    const canvas = gallery.querySelector("canvas")!;
    const context = canvas.getContext("2d", { alpha: true });
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!context) return;
    const links = Array.from(
      gallery.querySelectorAll<HTMLElement>(".ds-gallery-item"),
    );
    let disposed = false,
      frame = 0,
      last = 0,
      travel = 0,
      clock = 0;
    let width = 0,
      cardWidth = 0,
      cardHeight = 0,
      visible = true,
      hovered = false,
      focused = false;
    let pointer: number | null = null,
      dragX = 0,
      dragOrigin = 0,
      dragTime = 0,
      moved = false,
      inertia = 0;
    let surfaceHeight = 740,
      ribbonTop = 230,
      bendAmount = 115;
    const images = content.cases.map((project) => {
      const image = new window.Image();
      image.src = websitePreviews[project.slug][0].src;
      return image;
    });
    // Image and caption share one high-resolution texture and one deformation.
    const textures: HTMLCanvasElement[] = [];
    const edges: HTMLCanvasElement[][] = [];
    let texturesReady = false;
    let scrollTarget = 0,
      scrollOffset = 0;
    const onScroll = () => {
      scrollTarget = window.scrollY * 0.38;
    };
    const resize = () => {
      width = gallery.clientWidth;
      const compact = innerWidth <= 900;
      cardWidth =
        width < 700
          ? Math.min(width * 0.74, 340)
          : Math.min(900, width * 0.235);
      cardWidth = Math.min(cardWidth, Math.max(180, innerHeight * 0.66));
      cardHeight = cardWidth / 1.5;
      surfaceHeight = Math.min(
        Math.max(440, innerHeight - 100),
        Math.max(740, cardHeight * 1.6 + 360),
      );
      if (compact)
        surfaceHeight = Math.max(440, Math.ceil((cardHeight + 44) * 1.6 + 120));
      bendAmount = Math.min(
        127,
        Math.max(18, (surfaceHeight - (cardHeight + 44) * 1.6 - 24) / 2),
      );
      ribbonTop = bendAmount + cardHeight * 0.21 + 12;
      if (compact) {
        bendAmount = Math.min(40, width * 0.06);
        ribbonTop = bendAmount + 12;
        surfaceHeight = Math.ceil(ribbonTop + bendAmount * 1.06 + (cardHeight + 44) * 1.6 + 24);
      }
      // Reserve the entire curved ribbon envelope, including captions at the edges.
      // On desktop the invitation sits under the flat middle of the ribbon,
      // away from the curled outer edges, and remains inside the first screen.
      const galleryTop = Math.max(100, (innerHeight - surfaceHeight) / 2);
      const copyTop = compact
        ? surfaceHeight + 24
        : ribbonTop + cardHeight + 44 + 32;
      gallery.style.setProperty("--ribbon-copy-top", `${copyTop}px`);
      if (!compact) {
        const room = Math.max(60, innerHeight - galleryTop - copyTop - 90);
        const maxCopySize = width >= 3200 ? 160 : width >= 2400 ? 120 : 88;
        gallery.style.setProperty("--ribbon-copy-size", `${Math.min(maxCopySize, width * 0.055, room / 2.05)}px`);
      }
      gallery.style.height = `${surfaceHeight}px`;
      gallery.style.top = `${Math.max(100, (innerHeight - surfaceHeight) / 2)}px`;
      canvas.style.height = `${surfaceHeight}px`;
      const statement = gallery.querySelector<HTMLElement>(".ds-ribbon-statement");
      const totalHeight = compact
        ? copyTop + (statement?.offsetHeight || 260) + 110
        : innerHeight - galleryTop;
      gallery.style.height = `${Math.max(surfaceHeight, totalHeight)}px`;
      gallery.closest<HTMLElement>(".ds-pinned-hero")?.style.setProperty(
        "--hero-content-height",
        `${Math.max(100, (innerHeight - surfaceHeight) / 2) + totalHeight}px`,
      );
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(surfaceHeight * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      links.forEach((link) => {
        link.style.width = `${cardWidth}px`;
        link.style.setProperty("--liquid-height", `${cardHeight}px`);
      });
      if (!texturesReady) return;
      textures.length = 0;
      edges.length = 0;
      // Guard against drawing with zero dimensions
      if (cardWidth <= 0 || cardHeight <= 0) return;
      images.forEach((image, index) => {
        const base = document.createElement("canvas");
        const scale = Math.max(2, dpr);
        base.width = Math.ceil(cardWidth * scale);
        base.height = Math.ceil((cardHeight + 44) * scale);
        const ctx = base.getContext("2d")!;
        ctx.scale(scale, scale);
        ctx.drawImage(image, 0, 0, cardWidth, cardHeight);
        ctx.fillStyle = "#f2f2f2";
        ctx.font = `${width >= 3600 ? 21 : width >= 2400 ? 17 : 13}px Arial, sans-serif`;
        ctx.textBaseline = "top";
        ctx.fillText(
          content.cases[index].title,
          2,
          cardHeight + 15,
          cardWidth - 8,
        );
        textures.push(base);
        edges.push(
          [0.7, 1.6, 3].map((radius) => {
            const blurred = document.createElement("canvas");
            blurred.width = base.width;
            blurred.height = base.height;
            const bc = blurred.getContext("2d")!;
            bc.filter = `blur(${radius * scale}px)`;
            bc.drawImage(base, 0, 0);
            return blurred;
          }),
        );
      });
    };
    const curve = (screenX: number) => {
      const normalized = (screenX - width / 2) / (width / 2);
      const curl = Math.min(
        1,
        Math.pow(Math.max(0, (Math.abs(normalized) - 0.52) / 0.48), 2.4),
      );
      const bend =
        -Math.sign(normalized) *
        curl *
        bendAmount *
        (1 + Math.sin(clock * 0.85) * 0.06);
      const stretch = 1 + curl * 0.6;
      return {
        curl,
        stretch,
        y: ribbonTop + bend - cardHeight * (stretch - 1) * 0.35,
      };
    };
    const render = (now: number) => {
      frame = requestAnimationFrame(render);
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (!visible || document.hidden || motion.matches) return;
      const paused = hovered || focused || pointer !== null;
      if (pointer === null) {
        travel += inertia * dt;
        inertia *= Math.exp(-5 * dt);
      }
      if (!paused) travel += dt * 78;
      if (!paused || pointer !== null || Math.abs(inertia) > 1) clock += dt;
      scrollOffset += (scrollTarget - scrollOffset) * (1 - Math.exp(-8 * dt));
      const stride = cardWidth + 18;
      const offset = travel + scrollOffset;
      context.clearRect(0, 0, width, surfaceHeight);
      // Position the native links for keyboard access; pointer clicks use curved hit testing.
      links.forEach((link, index) => {
        const cycle = stride * links.length;
        const x =
          ((((index * stride - offset + stride) % cycle) + cycle) % cycle) -
          stride;
        link.style.transform = `translate3d(${x}px, ${ribbonTop}px, 0)`;
      });
      // Draw as many repeated instances as the viewport needs, including beyond both edges.
      const first = Math.floor(offset / stride) - 1;
      const count = Math.ceil(width / stride) + 3;
      for (let slot = first; slot < first + count; slot++) {
        const index = ((slot % images.length) + images.length) % images.length;
        const x = slot * stride - offset;
        if (x > width || x + cardWidth < 0) continue;
        const image = textures[index];
        if (!image || image.width <= 0 || image.height <= 0) continue;
        const totalHeight = cardHeight + 44;
        if (x >= width * 0.24 && x + cardWidth <= width * 0.76) {
          context.drawImage(image, x, ribbonTop, cardWidth, totalHeight);
          continue;
        }
        const strips = Math.ceil(cardWidth / 2);
        const dw = cardWidth / strips;
        for (let strip = 0; strip < strips; strip++) {
          const u = strip / strips;
          const screenX = x + u * cardWidth;
          if (screenX + dw < 0 || screenX > width) continue;
          const { curl, stretch, y } = curve(screenX + dw / 2);
          // The caption blurs with the photo, avoiding sharp, duplicated edge glyphs.
          // Interpolate adjacent cached blur levels, rather than ghosting sharp and heavily blurred images.
          const strength = curl * curl * (3 - 2 * curl) * 3;
          const low = Math.floor(strength);
          const high = Math.min(3, low + 1);
          const blend = strength - low;
          const first = low === 0 ? image : edges[index][low - 1];
          const second = high === 0 ? image : edges[index][high - 1];
          if (!first || first.width <= 0 || first.height <= 0) continue;
          context.drawImage(
            first,
            u * first.width,
            0,
            first.width / strips,
            first.height,
            screenX,
            y,
            dw + 0.1,
            totalHeight * stretch,
          );
          if (blend > 0.001) {
            if (!second || second.width <= 0 || second.height <= 0) {
              continue;
            }
            context.globalAlpha = blend;
            context.drawImage(
              second,
              u * second.width,
              0,
              second.width / strips,
              second.height,
              screenX,
              y,
              dw + 0.1,
              totalHeight * stretch,
            );
            context.globalAlpha = 1;
          }
        }
      }
      gallery.dataset.cardWidth = String(cardWidth);
      gallery.dataset.ribbonTop = String(ribbonTop);
      gallery.dataset.instances = String(count);
      if (gallery.dataset.liquid !== "ready") gallery.dataset.liquid = "ready";
      gallery.dataset.travel = String(Math.round(travel));
    };
    const down = (event: PointerEvent) => {
      if ((event.target as Element).closest("a")) return;
      if (event.button !== 0 || motion.matches) return;
      pointer = event.pointerId;
      dragX = event.clientX;
      dragOrigin = event.clientX;
      dragTime = event.timeStamp;
      moved = false;
      inertia = 0;
    };
    const move = (event: PointerEvent) => {
      if (pointer !== event.pointerId) return;
      const delta = event.clientX - dragX;
      if (Math.abs(event.clientX - dragOrigin) > 5) {
        moved = true;
        gallery.setPointerCapture(event.pointerId);
        gallery.dataset.dragging = "true";
      }
      if (moved) {
        travel -= delta;
        inertia = Math.max(
          -900,
          Math.min(
            900,
            -delta / Math.max(0.008, (event.timeStamp - dragTime) / 1000),
          ),
        );
      }
      dragX = event.clientX;
      dragTime = event.timeStamp;
    };
    const up = (event: PointerEvent) => {
      if (pointer !== event.pointerId) return;
      pointer = null;
      delete gallery.dataset.dragging;
      if (gallery.hasPointerCapture(event.pointerId))
        gallery.releasePointerCapture(event.pointerId);
      if (event.type === "pointercancel") inertia = 0;
    };
    const preventImageDrag = (event: DragEvent) => event.preventDefault();
    const enter = () => {
      hovered = true;
    };
    const leave = () => {
      hovered = false;
    };
    const focus = (event: FocusEvent) => {
      focused = true;
      inertia = 0;
      if (pointer !== null) return;
      const link = (event.target as HTMLElement).closest<HTMLElement>(
        ".ds-gallery-item",
      );
      const index = link ? links.indexOf(link) : -1;
      if (index >= 0)
        travel =
          index * (cardWidth + 18) - (width - cardWidth) / 2 - scrollOffset;
    };
    const blur = (event: FocusEvent) => {
      if (!gallery.contains(event.relatedTarget as Node)) focused = false;
    };
    const change = () => {
      if (motion.matches) {
        delete gallery.dataset.liquid;
        links.forEach((link) => {
          link.style.removeProperty("transform");
          link.style.removeProperty("width");
        });
      }
    };
    const observer = new ResizeObserver(resize);
    observer.observe(gallery);
    window.addEventListener("resize", resize, { passive: true });
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    intersection.observe(gallery);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    gallery.addEventListener("pointerdown", down);
    gallery.addEventListener("pointermove", move);
    gallery.addEventListener("pointerup", up);
    gallery.addEventListener("pointercancel", up);
    gallery.addEventListener("dragstart", preventImageDrag);
    gallery.addEventListener("pointerenter", enter);
    gallery.addEventListener("pointerleave", leave);
    gallery.addEventListener("focusin", focus);
    gallery.addEventListener("focusout", blur);
    motion.addEventListener("change", change);
    Promise.all(images.map((image) => image.decode()))
      .then(() => {
        if (!disposed) {
          texturesReady = true;
          resize();
          frame = requestAnimationFrame(render);
        }
      })
      .catch(() => {
        if (!disposed) gallery.dataset.liquid = "fallback";
      });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      intersection.disconnect();
      window.removeEventListener("scroll", onScroll);
      gallery.removeEventListener("pointerdown", down);
      gallery.removeEventListener("pointermove", move);
      gallery.removeEventListener("pointerup", up);
      gallery.removeEventListener("pointercancel", up);
      gallery.removeEventListener("dragstart", preventImageDrag);
      gallery.removeEventListener("pointerenter", enter);
      gallery.removeEventListener("pointerleave", leave);
      gallery.removeEventListener("focusin", focus);
      gallery.removeEventListener("focusout", blur);
      motion.removeEventListener("change", change);
    };
  }, []);

  return (
    <div
      ref={root}
      className="ds-gallery ds-liquid-gallery"
      data-liquid="pending"
      aria-label={t("galleryAria")}
    >
      <canvas className="ds-liquid-canvas" aria-hidden="true" />
      <div className="ds-gallery-track">
        {content.cases.map((project, index) => (
          <div
            key={project.slug}
            className="ds-gallery-item"
            tabIndex={0}
            role="group"
            aria-label={project.title}
          >
            <Image
              src={websitePreviews[project.slug][0].src}
              alt={`${project.title} website homepage`}
              width={1440}
              height={1000}
              sizes="(max-width:700px) 74vw, 330px"
              unoptimized
              loading="eager"
              fetchPriority={index < 2 ? "high" : "auto"}
            />
            <span>{project.title}</span>
          </div>
        ))}
      </div>
      <h2 className="ds-ribbon-statement">
        {t("ribbonLine1")}
        <br />
        <a
          href="#selected-work"
          onClick={(event) => {
            const projects = document.getElementById("selected-work");
            if (!projects) return;
            event.preventDefault();
            history.replaceState(null, "", "#selected-work");
            window.scrollTo({
              top: window.scrollY + projects.getBoundingClientRect().top,
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            });
            projects.focus({ preventScroll: true });
          }}
        >
          {t("ribbonLink")}
        </a>
      </h2>
    </div>
  );
}
