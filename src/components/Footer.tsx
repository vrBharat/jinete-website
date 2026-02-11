import Link from "next/link";
import { Car, Instagram, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/50 backdrop-blur-xl mt-20">
      <div className="section-padding py-12">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="relative w-10 h-10 overflow-hidden rounded-lg">
                <Image
                  src="/jinetelogo.jpg"
                  alt="Jinete Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-2xl font-bold font-heading">Jinete</span>
            </Link>
            <p className="text-white/60 max-w-sm mb-6">
              Revolutionizing college commutes with secure, verified, and
              affordable ride-sharing.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://www.instagram.com/jineteride?igsh=MTNjNm9mbmRoaXU2Zg=="
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              >
                <Instagram className="w-5 h-5 text-pink-400" />
              </Link>
              <Link
                href="https://x.com/vrBharatb?s=20"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-current text-white/90"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>
              <Link
                href="https://www.linkedin.com/company/vrbharat/about/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              >
                <Linkedin className="w-5 h-5 text-blue-600" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Product</h4>
            <ul className="space-y-4 text-white/60">
              <li>
                <Link
                  href="#features"
                  className="hover:text-primary transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="#safety"
                  className="hover:text-primary transition-colors"
                >
                  Safety
                </Link>
              </li>
              <li>
                <Link
                  href="#how-it-works"
                  className="hover:text-primary transition-colors"
                >
                  How it Works
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Driver Guidelines
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Contact</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a
                  href="mailto:contact@vrbharat.tech"
                  className="hover:text-primary transition-colors"
                >
                  contact@vrbharat.tech
                </a>
              </li>
              <li>Lucknow, Uttar Pradesh, India</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-white/40 text-sm">
          <p>&copy; {new Date().getFullYear()} Jinete. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
