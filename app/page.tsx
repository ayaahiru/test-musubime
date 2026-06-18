import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Reasons from "@/components/Reasons";
import Flow from "@/components/Flow";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problems />
        <Reasons />
        <Flow />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
