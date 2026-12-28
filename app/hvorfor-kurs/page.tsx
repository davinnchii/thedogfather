import type { Metadata } from "next";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { Container, SectionTitle } from "../components/ui";
import { whyCourseData, footerData } from "../constants/data";

export const metadata: Metadata = {
  title: whyCourseData.title,
  description:
    "Små grupper med maks 6 hunder, individuell veiledning, by- og miljøtrening og egen kursmappe. Les hvorfor du bør gå på hundekurs hos The DogFather i Skien.",
  alternates: { canonical: whyCourseData.href },
};

export default function WhyCoursePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <div className="pt-24 pb-16">
        <section className="py-12 md:py-16 px-4 bg-surface-secondary">
          <Container size="5xl">
            <SectionTitle eyebrow="Kurs" divider className="mb-10">
              {whyCourseData.title}
            </SectionTitle>

            <div className="rounded-xl border border-neutral-200/60 bg-surface/80 px-5 py-6 md:px-8 md:py-8 shadow-md">
              <div className="space-y-4">
                {whyCourseData.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base md:text-lg font-medium text-on-surface-secondary leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-200/60 text-center">
                <p className="text-lg md:text-xl font-bold uppercase tracking-wide text-primary">
                  {whyCourseData.tagline}
                </p>
                <p className="mt-2 text-base md:text-lg font-medium text-on-surface-secondary leading-relaxed">
                  {whyCourseData.closing}
                </p>
              </div>
            </div>
          </Container>
        </section>
        <section id="contact" className="bg-surface px-4 pb-16">
          <ContactForm />
        </section>
      </div>
      <Footer {...footerData} />
    </main>
  );
}
