import type { Metadata } from "next";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { DemoExperience } from "../components/demo/DemoExperience";

export const metadata: Metadata = {
  title: "الديمو التفاعلي — جرّب Botify Agents بنفسك",
  description:
    "ديمو تفاعلي على شكل محادثة واتساب: شوف مساعد Botify Agents وهو يفهم طلب العميل، يرشّح وحدة، يبعت الصور، ويعرض المقارنة. عرض موجّه بردود محددة مسبقاً.",
  alternates: {
    canonical: "/demo",
  },
};

export default function DemoPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <DemoExperience />
      </main>
      <Footer />
    </>
  );
}
