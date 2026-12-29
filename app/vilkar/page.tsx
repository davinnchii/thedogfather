import Logo from "../components/Logo";

export const metadata = {
  title: "Salgsvilkår",
  description:
    "Les salgsvilkår for The DogFather – vaksine og forsikring, avbestilling, betaling, transport, angrerett, reklamasjon og kontaktinformasjon.",
  alternates: { canonical: "/vilkar" },
};

export default function VilkarPage() {
  return (
    <main className="min-h-screen bg-surface text-on-surface">
      <section className="px-4 py-8 md:py-12">
        <div className="max-w-5xl mx-auto rounded-3xl border border-primary-300 bg-surface shadow-[0_18px_45px_rgba(0,0,0,0.08)] px-4 py-10 md:px-10 md:py-12">
          <div className="max-w-3xl mx-auto">
          <header className="mb-10 md:mb-12">
            <div className="mb-6 flex items-center justify-center">
              <Logo
                href="/"
                width={400}
                height={200}
                alt="The DogFather-logo"
                className="object-contain"
                linkClassName="flex items-center hover:opacity-90 transition-opacity"
              />
            </div>
            <div className="text-center md:text-left">
            <p className="text-sm uppercase tracking-[0.2em] text-muted mb-3">
              The DogFather
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Salgsvilkår
            </h1>
            <p className="mt-4 text-base md:text-lg text-muted max-w-2xl">
              Under finner du vilkår som gjelder for kjøp av tjenester hos The DogFather.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <span className="hidden md:inline text-muted">•</span>
              <a
                href="/vilkar.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary-300 bg-primary-15 px-4 py-2 text-sm font-medium text-foreground hover:bg-primary-25 hover:border-primary-400 transition-colors hover:bg-primary-hover hover:text-white"
              >
                <span>Last ned som PDF</span>
              </a>
            </div>
            </div>
          </header>

          <div className="space-y-8 text-sm md:text-base leading-relaxed bg-surface-dark/5 rounded-2xl border border-neutral-200/70 px-5 py-6 md:px-8 md:py-8 shadow-sm">
            <section>
              <p className="text-sm uppercase tracking-[0.2em] text-muted mb-2">
                Salgsvilkår – The DogFather
              </p>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                Vilkår før opphold
              </h2>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                1. Vaksine og forsikring
              </h2>
              <p>
                Kun vaksinerte og forsikrede hunder tas imot. Eier må kunne
                fremvise vaksinasjonsbok og forsikringsbevis før opphold.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                2. Løpetid
              </h2>
              <p>Tisper i løpetid tas ikke imot for opphold.</p>
              <p className="mt-2">
                Dersom løpetid oppstår under oppholdet, kan eier bli bedt om å hente hunden. Avbrutt opphold refunderes ikke.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                3. Parter
              </h2>
              <p className="mb-3">
                Selger er The DogFather v/ Will Smith, organisasjonsnummer 987 653 299.
              </p>
              <div className="space-y-2">
                <div>
                  <p className="font-semibold text-foreground">Registrert adresse</p>
                  <p>Blekebakkvegen 20, 3725 Skien</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Driftsadresse</p>
                  <p>Nedre Hjellegate 18, 3724 Skien</p>
                </div>
                <div className="pt-1 text-sm text-muted space-y-1">
                  <p>
                    E‑post:{" "}
                    <a
                      href="mailto:will@thedogfather.no"
                      className="underline hover:text-primary"
                    >
                      will@thedogfather.no
                    </a>
                  </p>
                  <p>Telefon: +47 97 41 54 14</p>
                  <p>
                    Nettside:{" "}
                    <a
                      href="https://thedogfather.no"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-primary"
                    >
                      thedogfather.no
                    </a>
                  </p>
                </div>
              </div>
              <p className="mt-3">Kjøper er den personen som foretar bestillingen.</p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                4. Tjenester
              </h2>
              <p className="mb-3">The DogFather tilbyr tjenester innen:</p>
              <ul className="list-disc list-outside pl-5 space-y-1">
                <li>Dagpass</li>
                <li>Døgnpass</li>
                <li>Hundelufting</li>
                <li>Kurs og trening</li>
                <li>Transport av hund</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                5. Priser
              </h2>
              <p className="mb-4">
                Alle priser fremgår av nettsiden og oppgis i norske kroner (NOK).
              </p>

              <div className="rounded-xl border border-white/15 bg-black/15 px-4 py-4">
                <h3 className="text-base font-semibold text-foreground mb-2">
                  Tillegg ved ferie og helligdager
                </h3>
                <p className="text-muted mb-3">
                  Gjelder fra 1. januar 2027. Skoleferiene følger skoleruta til Skien kommune.
                </p>
                <div className="space-y-3">
                  <p>
                    <span className="font-semibold text-foreground">Offentlige hellig- og høytidsdager og skoleferier, inkludert sommerferien:</span>{" "}
                    +150 kr per døgn for døgnpass; +100 kr for dagpass og hundelufting.
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Jul, romjul og nyttår (24. desember–1. januar):</span>{" "}
                    +250 kr per døgn for døgnpass.
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Påskeferien:</span>{" "}
                    +250 kr per døgn for døgnpass.
                  </p>
                </div>
                <p className="mt-3 text-sm text-muted">
                  Ordinære søndager har ikke helligdagstillegg. Ferie- og helligdagstillegg kombineres ikke. Tillegg gjelder per døgn, uavhengig av om det er én eller to hunder fra samme husstand.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                6. Betaling
              </h2>
              <p className="mb-3">
                Betaling skjer før oppstart av avtalt tjeneste, og kan gjennomføres via Vipps eller bankoverføring.
              </p>
              <p className="mb-3">
                Bestillingen anses som bekreftet først når betaling er mottatt.
              </p>
              <p>
                Ved manglende betaling forbeholder The DogFather seg retten til å avlyse avtalen.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                7. Levering av tjeneste
              </h2>
              <p className="mb-3">
                Tjenesten anses levert når avtalt hundepass, kurs eller annen tjeneste er gjennomført i henhold til avtale.
              </p>
              <p>Tidspunkt for levering avtales på forhånd.</p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                8. Avbestilling og endring
              </h2>
              <p className="mb-3">Avbestilling er kostnadsfri innen følgende frister:</p>
              <ul className="list-disc list-outside pl-5 space-y-1 mb-3">
                <li>Privattime (hundetrening): senest 48 timer før avtalt oppstart.</li>
                <li>Hundelufting: senest 48 timer før avtalt oppstart.</li>
                <li>Dagpass: senest 48 timer før avtalt oppstart.</li>
                <li>Døgnpass: senest 72 timer før avtalt oppstart.</li>
                <li>Kurs: senest 14 dager før kursstart.</li>
              </ul>
              <p className="mb-3">
                Ved avbestilling etter gjeldende frist faktureres avtalt pris. Dette gjelder også ved sykdom, da tiden eller plassen er reservert.
              </p>
              <p className="mb-3">
                Ved manglende oppmøte («no-show») faktureres avtalt pris i sin helhet.
              </p>
              <p className="mb-3">
                Endringer i bestillingen må avtales innen samme frister som gjelder for avbestilling.
              </p>
              <p className="mb-1 font-semibold text-foreground">For kurs gjelder i tillegg:</p>
              <p>
                Ved avbestilling mindre enn 14 dager før kursstart refunderes ikke kursavgiften. Dersom plassen blir fylt av en annen deltaker, kan kursavgiften etter avtale overføres til et senere kurs.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                9. Transport
              </h2>
              <p className="mb-3">
                Priser for henting, levering og kjøring fremgår under hver enkelt tjeneste på nettsiden.
              </p>
              <p className="mb-3">
                All transport skjer i krasjtestet MIMsafe Variocage-bur eller med krasjtestet MIMsafe Allsafe-sikkerhetssele, testet i henhold til ISO 27955:2010.
              </p>
              <p className="mb-3">Hundens sikkerhet under transport har høyeste prioritet.</p>
              <p>
                The DogFather forbeholder seg retten til å avvise transport dersom det vurderes som uforsvarlig.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                10. Angrerett
              </h2>
              <p className="mb-3">
                Ved avtaler inngått ved fjernsalg eller utenom faste forretningslokaler gjelder angrerettloven.
              </p>
              <p className="mb-3">
                Når kunden har angrerett, er angrefristen 14 dager fra avtaleinngåelsen, forutsatt at kunden har mottatt de lovpålagte opplysningene.
              </p>
              <p className="mb-3">
                Dersom kunden uttrykkelig ber om at tjenesten starter før angrefristen utløper, kan The DogFather kreve forholdsmessig betaling for den delen av tjenesten som er gjennomført, dersom lovens vilkår er oppfylt.
              </p>
              <p className="mb-3">
                Angreretten bortfaller når tjenesten er fullt gjennomført, dersom kunden på forhånd uttrykkelig har samtykket til oppstart og erkjent at angreretten da bortfaller.
              </p>
              <p className="mb-3">
                For hundekurs som regnes som fritidsaktiviteter, med fastsatt dato eller kursperiode, gjelder unntaket fra angreretten i angrerettloven § 22 bokstav m.
              </p>
              <p className="mb-3">
                Kunden kan benytte angreskjemaet eller gi tydelig beskjed om bruk av angreretten, for eksempel på e-post til{" "}
                <a href="mailto:will@thedogfather.no" className="underline hover:text-primary">
                  will@thedogfather.no
                </a>
                .
              </p>
              <p className="mb-3">
                Øvrige avbestillinger og endringer følger vilkårene i punkt 8. Disse begrenser ikke kundens lovbestemte rettigheter.
              </p>
              <p>
                <a
                  href="/angreskjema.pdf"
                  download="The_DogFather_Angreskjema.pdf"
                  className="font-semibold underline hover:text-primary"
                >
                  Last ned angreskjema (PDF)
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                11. Reklamasjon
              </h2>
              <p className="mb-3">
                Dersom kunden mener det foreligger en mangel ved tjenesten, må dette meldes til The DogFather så snart som mulig.
              </p>
              <p>Henvendelser behandles fortløpende.</p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                12. Konfliktløsning
              </h2>
              <p className="mb-3">Eventuelle tvister skal søkes løst i minnelighet.</p>
              <p>
                Dersom dette ikke lykkes, kan saken bringes inn for Forbrukertilsynet eller behandles i henhold til norsk lov.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                13. Bestilling og kontakt
              </h2>
              <p className="mb-3">
                Alle nye forespørsler sendes via forespørselsskjemaet på nettsiden.
              </p>
              <p className="mb-3">
                Bestillingen er bindende når den er bekreftet og betaling er mottatt.
              </p>
              <p className="mb-6">
                Ta gjerne kontakt dersom du har spørsmål om vilkårene eller ønsker å avtale et opphold.
              </p>

              <div className="text-sm text-muted space-y-1">
                <p>Med vennlig hilsen</p>
                <p className="font-semibold text-foreground">Will – The DogFather</p>
              </div>
            </section>
          </div>
          </div>
        </div>
      </section>
    </main>
  );
}

