import { Contact } from "@/components/Contact";
import { ContrastTable } from "@/components/ContrastTable";
import { Hero } from "@/components/Hero";
import { LaunchSystem } from "@/components/LaunchSystem";
import { Partnership } from "@/components/Partnership";
import { Problem } from "@/components/Problem";
import { WhoThisIsFor } from "@/components/WhoThisIsFor";
import { Results } from "@/components/Results";
import { Pricing } from "@/components/Pricing";
import { ImagineThis } from "@/components/ImagineThis";
import { FAQ } from "@/components/FAQ";
import { SectionDivider } from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent flex flex-col gap-0">
      <Hero />
      <SectionDivider />
      <Problem />
      <SectionDivider />
      <LaunchSystem />
      <SectionDivider />
      <WhoThisIsFor />
      <SectionDivider />
      <Results />
      <SectionDivider />
      <Pricing />
      <SectionDivider />
      <ContrastTable />
      <SectionDivider />
      <Partnership />
      <SectionDivider />
      <ImagineThis />
      <SectionDivider />
      <FAQ />
      <SectionDivider />
      <Contact />
    </main>
  );
}
