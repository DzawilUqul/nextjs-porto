import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSite } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = await getSite();

  return (
    <div className="flex min-h-screen flex-col">
      <Header socials={site?.socials ?? []} />
      <main className="flex-1">{children}</main>
      <Footer socials={site?.socials ?? []} />
    </div>
  );
}