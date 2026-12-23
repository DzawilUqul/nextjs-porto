import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import { getSite } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:px-5"
      >
        Skip to content
      </a>
      <Header name={site.name} />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer name={site.name} socials={site.socials ?? []} />
    </div>
  );
}
