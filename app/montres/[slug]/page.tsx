import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, CalendarDays, Gem, ShieldCheck, Truck } from "lucide-react";
import { AddToCartButton } from "@/components/AddToCartButton";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { Reveal } from "@/components/Reveal";
import { SmoothScroll } from "@/components/SmoothScroll";
import { formatPrice, getProduct, products } from "@/data/products";

type ProductPageProps = {
  params: {
    slug: string;
  };
};

const siteUrl = "https://davinciwatchesparis.com";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProduct(params.slug);

  if (!product) {
    return {
      title: "Montre introuvable | DA VINCI WATCHES - PARIS"
    };
  }

  return {
    title: `${product.name} | DA VINCI WATCHES - PARIS`,
    description: `${product.name} disponible chez DA VINCI WATCHES - PARIS. ${product.intro}`,
    openGraph: {
      title: `${product.name} | DA VINCI WATCHES - PARIS`,
      description: product.intro,
      images: [
        {
          url: new URL(product.image, siteUrl).toString(),
          width: 1024,
          height: 1536,
          alt: product.name
        }
      ]
    }
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProduct(params.slug);

  if (!product) {
    notFound();
  }

  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3);
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: product.brand,
    image: product.image,
    description: product.description,
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: product.price,
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "DA VINCI WATCHES - PARIS"
      }
    }
  };

  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Navbar />
      <main className="bg-black pt-28 md:pt-32">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />

        <section className="relative overflow-hidden pb-20 pt-8 md:pb-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_20%,rgba(255,255,255,0.08),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_42%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <Reveal>
              <Link
                href="/#montres"
                className="mb-6 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-white/54 transition-colors duration-500 ease-premium hover:text-white"
              >
                <ArrowLeft size={15} strokeWidth={1.1} />
                Retour aux montres
              </Link>
              <div className="premium-frame group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.65rem] bg-steel-900 md:aspect-[5/6]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(min-width: 1024px) 52vw, 100vw"
                    className="object-cover transition-transform duration-[1600ms] ease-premium group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgba(0,0,0,0.6))]" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="sticky top-28">
                <span className="eyebrow">{product.availability}</span>
                <h1 className="mt-7 font-display text-6xl font-medium leading-[0.92] text-white md:text-8xl">
                  {product.name}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/64">{product.intro}</p>

                <div className="mt-8 rounded-[1.6rem] border border-white/10 bg-white/[0.035] p-5">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-white/42">Prix</p>
                      <p className="mt-2 font-display text-5xl text-white">{formatPrice(product.price)}</p>
                    </div>
                    <AddToCartButton slug={product.slug} className="sm:min-w-56" />
                  </div>
                  <div className="mt-5 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
                    {[
                      { label: product.year, icon: CalendarDays },
                      { label: product.condition, icon: BadgeCheck },
                      { label: "Authentifiée", icon: ShieldCheck }
                    ].map(({ label, icon: Icon }) => (
                      <div key={label} className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white/56">
                        <Icon size={15} strokeWidth={1.1} className="text-white" />
                        {label}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {[
                    { title: "Rendez-vous privé", icon: Gem },
                    { title: "Paiement sécurisé", icon: ShieldCheck },
                    { title: "Remise à Paris", icon: Truck }
                  ].map(({ title, icon: Icon }) => (
                    <div key={title} className="rounded-[1.1rem] border border-white/10 bg-white/[0.035] p-4">
                      <Icon size={18} strokeWidth={1.1} />
                      <p className="mt-3 text-xs uppercase tracking-[0.16em] text-white/58">{title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-shell border-y border-white/10" aria-labelledby="details-title">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.88fr_1.12fr]">
            <Reveal>
              <span className="eyebrow">Dossier produit</span>
              <h2 id="details-title" className="section-title mt-6">
                Détails, état et présentation.
              </h2>
              <p className="mt-7 text-base leading-8 text-white/62">{product.description}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-4 md:grid-cols-2">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-5">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-white/36">{spec.label}</p>
                    <p className="mt-3 font-display text-3xl text-white">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-6">
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/36">Points forts</p>
                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  {product.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-3 text-sm text-white/64">
                      <span className="size-1.5 rounded-full bg-white" />
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-shell" aria-labelledby="related-title">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="eyebrow">Autres pièces</span>
                <h2 id="related-title" className="section-title mt-6">
                  Compléter la sélection.
                </h2>
              </div>
              <Link
                href="/#montres"
                className="text-[10px] uppercase tracking-[0.22em] text-white/52 transition-colors duration-500 ease-premium hover:text-white"
              >
                Voir toute la collection
              </Link>
            </Reveal>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.08}>
                  <article className="collection-card group">
                    <Link href={`/montres/${item.slug}`} className="block">
                      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.45rem] bg-black">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="object-cover transition-transform duration-[1400ms] ease-premium group-hover:scale-[1.08]"
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_44%,rgba(0,0,0,0.82))]" />
                        <div className="absolute inset-x-6 bottom-6">
                          <h3 className="font-display text-4xl text-white">{item.name}</h3>
                          <p className="mt-3 text-sm text-white/62">{formatPrice(item.price)}</p>
                        </div>
                      </div>
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
