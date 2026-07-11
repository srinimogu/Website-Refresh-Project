import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/site/Layout";
import { useSeo } from "@/seo";

export default function NotFound() {
  useSeo({ title: "Page not found — Memory Academy", noindex: true });
  return (
    <SiteLayout>
      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-32 text-center md:px-8">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 font-display text-5xl font-bold text-ink">Page not found</h1>
        <p className="mt-4 text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="mt-8 inline-flex items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream hover:bg-ink/90">
          Go home
        </Link>
      </div>
    </SiteLayout>
  );
}
