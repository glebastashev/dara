import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { VSLPlayer } from "@/components/VSLPlayer";
import { Illusions } from "@/components/Illusions";
import { ScienceBase } from "@/components/ScienceBase";
import { ForWho } from "@/components/ForWho";
import { Scenarios } from "@/components/Scenarios";
import { Methodology } from "@/components/Methodology";
import { Timeline } from "@/components/Timeline";
import { Pricing } from "@/components/Pricing";
import { GroupBenefits } from "@/components/GroupBenefits";
import { Cases } from "@/components/Cases";
import { Diagnostic } from "@/components/Diagnostic";
import { AboutAuthor } from "@/components/AboutAuthor";
import { Manifest } from "@/components/Manifest";
import { SpecialistTariff } from "@/components/SpecialistTariff";
import { FinalCTA } from "@/components/FinalCTA";
import { FAQ } from "@/components/FAQ";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] relative">
      <Header />
      <Hero />
      <VSLPlayer />
      <Illusions />
      <ScienceBase />
      <ForWho />
      <Scenarios />
      <Methodology />
      <Timeline />
      <Pricing />
      <GroupBenefits />
      <Cases />
      <Diagnostic />
      <AboutAuthor />
      <Manifest />
      <SpecialistTariff />
      <FinalCTA />
      <FAQ />
    </main>
  );
}
