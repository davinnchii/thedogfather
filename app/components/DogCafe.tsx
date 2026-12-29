import { Container, SectionTitle } from "./ui";

interface DogCafeProps {
  title: string;
  text: string;
  info: string;
  linkText: string;
  href: string;
}

export default function DogCafe({ title, text, info, linkText, href }: DogCafeProps) {
  return (
    <section id="hundekafe" className="py-12 md:py-14 px-4 bg-surface">
      <Container size="5xl">
        <div className="rounded-xl border border-neutral-200/60 bg-surface-secondary px-5 py-8 md:px-8 shadow-md text-center">
          <SectionTitle size="sm" divider className="mb-5">
            {title}
          </SectionTitle>
          <p className="text-lg md:text-xl font-semibold text-on-surface">{text}</p>
          <p className="mt-2 text-base md:text-lg font-medium text-on-surface-secondary">
            {info}
          </p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm md:text-base font-semibold text-on-primary hover:bg-primary/90 transition-colors"
          >
            {linkText}
          </a>
        </div>
      </Container>
    </section>
  );
}
