import { AboutSection } from "@/app/about-section";
import { AgendaSection } from "@/app/agenda-section";
import { HeroSection } from "@/app/hero-section";
import { InvitationProvider } from "@/app/invitation-provider";
import { MaturitySection } from "@/app/maturity-section";
import { OverviewSection } from "@/app/overview-section";
import { RegisterSection } from "@/app/register-section";
import { SiteFooter } from "@/app/site-footer";
import { SiteHeader } from "@/app/site-header";
import { SpeakersSection } from "@/app/speakers-section";
import { TakeawaysSection } from "@/app/takeaways-section";

/** Decided on the server so the client knows whether to show a loading state. */
const aiEnabled = Boolean(process.env.AI_API_KEY ?? process.env.OPENAI_API_KEY);

export default function Home() {
  return (
    <InvitationProvider>
      <SiteHeader />
      <main id="main" className="flex-1">
        <HeroSection />
        <OverviewSection />
        <MaturitySection aiEnabled={aiEnabled} />
        <TakeawaysSection />
        <SpeakersSection />
        <AgendaSection />
        <AboutSection />
        <RegisterSection />
      </main>
      <SiteFooter />
    </InvitationProvider>
  );
}
