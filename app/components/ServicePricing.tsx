export interface ServicePricingBlock {
  /** Overskrift over en liste, f.eks. «Inkludert i prisen:» */
  heading?: string;
  /** Punktliste (priser, inkludert, kjøretillegg) */
  items?: string[];
  /** Løpende tekst */
  text?: string;
}

export interface ServicePricingData {
  blocks: ServicePricingBlock[];
}

interface ServicePricingProps {
  pricing: ServicePricingData;
  title?: string;
  className?: string;
}

/**
 * Priser, betingelser og tillegg for én tjeneste.
 * Vises både på forsiden (tjenestekortet) og på tjenestens egen side.
 */
export default function ServicePricing({
  pricing,
  title = "Priser og betingelser",
  className = "",
}: ServicePricingProps) {
  return (
    <div
      className={`rounded-lg border border-white/15 bg-black/25 px-4 py-4 md:px-5 shadow-md shadow-black/30 ${className}`.trim()}
    >
      <h4 className="font-semibold text-highlight ">{title}</h4>
      <p className="mb-3 text-xs text-white-80">Gjelder fra 1. januar 2027.</p>
      <div className="space-y-3 text-sm text-white-90 leading-relaxed">
        {pricing.blocks.map((block, idx) => (
          <div key={idx}>
            {block.heading && (
              <p className="font-semibold text-white mb-1">{block.heading}</p>
            )}
            {block.items && block.items.length > 0 && (
              <ul className="list-disc list-outside pl-5 space-y-1">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {block.text && <p className={block.items ? "mt-1" : undefined}>{block.text}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
