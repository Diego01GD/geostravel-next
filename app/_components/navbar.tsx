"use client"
import  Logo  from "@/public/GEO.svg"
import Image from "next/image"
import Link from "next/link"
import { CiMenuFries } from "react-icons/ci";
import { useState } from "react";


function Navbar() {

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="top-0 w-full bg-AzulOscuro py-5 px-3 border-t-Dorado border-t-18">
      <div className="flex items-center justify-around">
        <Link href="/" className="flex gap-4 items-center">
          <Image
            src={Logo}
            alt="GeosTravel"
            className="w-16"
            loading="eager"
          />
          <h2 className="text-Crema uppercase text-xl">Geos<br /><span className="text-Dorado">Travel</span></h2>
        </Link>

        <CiMenuFries className="text-Crema size-10 font-bold lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}/>

        <nav>
          <ul className="lg:flex items-center justify-center text-Crema gap-16 text-xl hidden font-sans">
            <li className="hover:text-Dorado hover:border-b-2 border-Dorado transition-all">
              <Link href="/">Inicio</Link>
            </li>
            <li className="hover:text-Dorado hover:border-b-2 border-Dorado transition-all">
              <Link href="/viajes">Viajes</Link>
            </li>
            <li className="hover:text-Dorado hover:border-b-2 border-Dorado transition-all">
              <Link href="/ofertas">Ofertas</Link>
            </li>
            <li className="hover:text-Dorado hover:border-b-2 border-Dorado transition-all">
              <Link href="/contacto">Contacto</Link>
            </li>
          </ul>
        </nav>

        <Link href="/login" className="px-7 py-2 bg-Dorado font-bold text-xl uppercase rounded-2xl border-4 border-Dorado hover:text-Dorado hover:bg-AzulOscuro transition-all">Login</Link>

        <div className={`absolute font-sans lg:hidden top-32 left-0 w-full bg-AzulOscuro text-Crema flex-col items-center gap-6 font-semibold text-lg py-4 transform transition-transform ${isMenuOpen ? "opacity-100 flex" : "opacity-0 hidden"}`} style={{transition: "transform 0.3s ease, opacity 0.3s ease"}}>
              <li className="list-none px-3 w-full text-center transition-all">
                <Link href="/" className="pb-2 border-b-2 inline-block w-full">Inicio</Link>
              </li>
              <li className="list-none px-3 w-full text-center transition-all">
                <Link href="/viajes" className="pb-2 border-b-2 inline-block w-full">Viajes</Link>
              </li>
              <li className="list-none px-3 w-full text-center transition-all">
                <Link href="/ofertas" className="pb-2 border-b-2 inline-block w-full">Ofertas</Link>
              </li>
              <li className="list-none w-full text-center transition-all">
                <Link href="/contacto" className="pb-2 inline-block w-full">Contacto</Link>
              </li>
        </div>
      </div>
    </header>
  )
}

export default Navbar