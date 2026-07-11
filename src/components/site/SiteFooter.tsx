import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact, nav } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-ink text-cream">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-saffron to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-saffron font-display text-lg font-bold text-ink">
              M
            </span>
            <div>
              <p className="font-display text-base font-bold">Memory Academy</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-saffron/90">
                Creating Champions
              </p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-cream/70">
            Inspire minds. Empower lives. Create excellence. A Change Learning
            Academy for soft-skills, C.A. &amp; S.S. initiatives — Karimnagar.
          </p>
        </div>

        <div>
          <p className="eyebrow text-saffron">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.slice(1).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-cream/80 hover:text-cream">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-saffron">Reach Us</p>
          <ul className="mt-4 space-y-3 text-sm text-cream/80">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-saffron" /> {contact.address}</li>
            {contact.phones.map((p) => (
              <li key={p} className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-saffron" /> {p}</li>
            ))}
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-saffron" /> {contact.email}</li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-saffron">Follow</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li>Journey of Success — Alpha Mind Innovations</li>
            <li>Change Learner VK</li>
            <li>Super Champ India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-5 text-xs text-cream/60 md:flex-row md:px-8">
          <p>© {new Date().getFullYear()} Memory Academy · C.L.A.C.S · Alpha Mind Innovations. All rights reserved.</p>
          <p>4th Dimension of Education · Science of Recollection</p>
        </div>
      </div>
    </footer>
  );
}
