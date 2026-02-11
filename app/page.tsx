import { HiddenPage } from "./components/HiddenPage";
import { Header } from "./components/Header";
import { About } from "./components/about";
import { Footer } from "./components/footer";

export default function Home() {
  return (
    <div className="min-h-screen page-reveal mx-auto max-w-[640px] px-6 py-12 sm:px-8 sm:py-16 space-y-14">
      <HiddenPage />
      <Header />
      <About />
      <Footer />
    </div>
  );
}
