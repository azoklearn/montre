import { Instagram, MessageCircle, Phone, Star } from "lucide-react";
import { business } from "@/data/business";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo className="h-16 w-auto" />
            <p className="mt-6 max-w-md text-sm leading-7 text-white/54">
              Achat, vente et échange de montres de luxe et bijoux précieux à Paris.
            </p>
          </div>
          <div className="grid gap-8 text-sm text-white/58 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <p className="footer-title">Adresse</p>
              <p className="mt-3 leading-7">{business.address}</p>
            </div>
            <div>
              <p className="footer-title">Avis</p>
              <p className="mt-3 inline-flex items-center gap-2">
                <Star size={14} strokeWidth={1.1} className="fill-white text-white" />
                {business.rating} ({business.reviewCount}) avis
              </p>
            </div>
            <div>
              <p className="footer-title">Contact</p>
              <a className="mt-3 block transition-colors duration-500 ease-premium hover:text-white" href="https://bit.ly/DaVinciChat" target="_blank" rel="noreferrer">
                bit.ly/DaVinciChat
              </a>
            </div>
            <div>
              <p className="footer-title">Réseaux</p>
              <div className="mt-3 flex gap-2">
                {[
                  { label: "WhatsApp", icon: MessageCircle },
                  { label: "Téléphone", icon: Phone },
                  { label: "Instagram", icon: Instagram }
                ].map(({ label, icon: Icon }) => (
                  <a
                    key={label}
                    href="https://bit.ly/DaVinciChat"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="nav-icon"
                  >
                    <Icon size={16} strokeWidth={1.1} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-white/10 pt-7 text-[10px] uppercase tracking-[0.22em] text-white/38 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} DA VINCI WATCHES - PARIS. Tous droits réservés.</p>
          <p>Haute horlogerie · Joaillerie · Paris</p>
        </div>
      </div>
    </footer>
  );
}
