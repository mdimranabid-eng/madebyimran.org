import { TransitionLink } from "@/components/navigation";
export default function NotFound() {
  return (
    <main id="main-content" className="not-found section-pad">
      <span className="small-mono">404 / A little off-script</span>
      <h1>
        This scene
        <br />
        doesn’t exist.
      </h1>
      <TransitionLink href="/" className="solid-button">
        Choose another path ↗
      </TransitionLink>
    </main>
  );
}
