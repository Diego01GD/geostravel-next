import Link from "next/link";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-AzulOscuro w-full py-7 px-3 lg:px-6 text-Crema">
        <div className="flex items-center justify-around flex-col lg:flex-row gap-12">
          
          <div className="Derechos">
            <p>&copy; 2027 Geos Travel</p>
          </div>

          <nav>
            <ul className="flex lg:gap-12 gap-6">
              <li className="hover:underline">
                <Link href="/about-us">Sobre Nosotros</Link>
              </li>
              <li className="hover:underline">
                <Link href="/faq">FAQ&apos;s</Link>
              </li>
              <li className="hover:underline">
                <Link href="/terms&conditions">Terminos y Condiciones</Link>
              </li>
            </ul>
          </nav>

          <div className="rsociales flex items-center justify-center gap-6">
            <FaFacebook  className="size-6"/>
            <FaInstagram className="size-6"/>
            <FaXTwitter className="size-6"/>
          </div>

        </div>
    </footer>
  )
}

export default Footer