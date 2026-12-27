// import Image from "next/image"
import Link from "next/link"

export default function Home() {
  return (
    <main className="w-full">
      <section className="bg-[url(/FondoHeroSombreado.png)] bg-cover bg-no-repeat w-full lg:h-[calc(100dvh-128px)] mb-5">
        <div className="flex flex-col items-center justify-center py-20 h-full">
          <h1 className="text-7xl uppercase text-Crema mb-7 font-serif">El mundo diseñado para ti.</h1>
          <Link href="/viajes" className="bg-Dorado px-6 py-3 text-2xl font-bold">Explora Nuestros Viajes de Autor</Link>
        </div>
      </section>

      <section className="bg-Crema">
        <h2>Valores de Marca</h2>
      </section>
    </main>    
  );
}
