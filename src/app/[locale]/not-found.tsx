import { useTranslations } from "next-intl";
import { TransitionLink } from "@/components/navigation";
export default function NotFound() {
  const t = useTranslations("common.notFound");
  return (
    <main id="main-content" className="not-found section-pad">
      <span className="small-mono">{t("kicker")}</span>
      <h1>
        {t("titleLine1")}
        <br />
        {t("titleLine2")}
      </h1>
      <TransitionLink href="/" className="solid-button">
        {t("cta")}
      </TransitionLink>
    </main>
  );
}
