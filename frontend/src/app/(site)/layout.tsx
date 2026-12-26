import { siteFontClass } from "@components/site/fonts";
import { ForgedScene } from "@components/site/forge";
import { Footer, Header } from "@components/site/layout";

/** The shared frame for every public page: header, page, and footer. */
const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className={`${siteFontClass} s-site flex min-h-screen flex-col overflow-x-clip bg-cream text-ink`}>
    <a
      href="#main"
      className="sr-only z-[60] rounded-full bg-ink px-5 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
    >
      Skip to content
    </a>
    <Header />
    {/* The space before the footer, so the last gap matches every gap between sections. */}
    <main id="main" className="flex-1 pb-16 sm:pb-20 lg:pb-32">
      {children}
    </main>
    <Footer />
    <ForgedScene />
  </div>
);

export default Layout;
