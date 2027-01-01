import { Header } from "./Header";
import { Footer } from "./Footer";
import { JsonLd } from "./JsonLd";

export { JsonLd };
export { WHATSAPP_LINK } from "../../lib/contact";
export {
  PageHero,
  QuickAnswer,
  ContentSection,
  FaqList,
  CtaSection,
  InternalLinks,
} from "./PageSections";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
