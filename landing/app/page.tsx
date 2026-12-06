import { Faq } from "@/components/faq";
import { Fitur } from "@/components/fitur";
import { Footer } from "@/components/footer";
import { Harga } from "@/components/harga";
import { Hero } from "@/components/hero";
import { Kenapa } from "@/components/kenapa";
import { Nav } from "@/components/nav";
import { Sehari } from "@/components/sehari";
import { Waitlist } from "@/components/waitlist";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Kenapa />
        <Sehari />
        <Fitur />
        <Harga />
        <Faq />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
