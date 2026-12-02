import type { Metadata } from "next";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import CoursePageContent from "../components/CoursePageContent";
import ContactForm from "../components/ContactForm";
import { videregaendeKursData, footerData } from "../constants/data";

export const metadata: Metadata = {
  title: "Videregående kurs – unghund/voksen",
  description:
    "Videregående kurs for hunder som har gjennomført grunnkurs eller har tilsvarende ferdigheter – videreutvikle samarbeid og stabile ferdigheter i krevende hverdagsmiljøer hos The Dogfather.",
  alternates: { canonical: "/videregaende-kurs" },
};

export default function VideregaendeKursPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <div className="pt-24 pb-16">
        <CoursePageContent course={videregaendeKursData} />
        <section id="contact" className="bg-surface px-4 pb-16">
          <ContactForm
            title="Påmelding til videregående kurs"
            subtitle="Fyll ut skjemaet under og velg «Videregående kurs – unghund/voksen», så tar jeg kontakt så snart som mulig."
            preselectedServices={["videregaende-kurs"]}
          />
        </section>
      </div>
      <Footer {...footerData} />
    </main>
  );
}
