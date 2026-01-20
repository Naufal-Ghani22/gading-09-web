import { MapPin, Phone, Mail, Instagram, Facebook, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer id="kontak" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary-foreground rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-xl">G</span>
              </div>
              <div>
                <h3 className="font-bold text-xl">GADING 09</h3>
                <p className="text-sm opacity-80">Gerakan Muda Mudi Grabagan 09</p>
              </div>
            </div>
            <p className="opacity-80 leading-relaxed max-w-md mb-6">
              Organisasi kepemudaan yang berkomitmen untuk membangun dan 
              memajukan masyarakat RW 09 Grabagan melalui berbagai program 
              pemberdayaan dan kegiatan sosial.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Tautan Cepat</h4>
            <ul className="space-y-3">
              <li>
                <a href="#beranda" className="opacity-80 hover:opacity-100 transition-opacity">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tentang" className="opacity-80 hover:opacity-100 transition-opacity">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#kegiatan" className="opacity-80 hover:opacity-100 transition-opacity">
                  Kegiatan
                </a>
              </li>
              <li>
                <a href="#berita" className="opacity-80 hover:opacity-100 transition-opacity">
                  Berita
                </a>
              </li>
              <li>
                <a href="#donasi" className="opacity-80 hover:opacity-100 transition-opacity">
                  Donasi
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 opacity-80" />
                <span className="opacity-80">
                  RW 09 Grabagan, Kelurahan Grabagan, Kecamatan XYZ, Kota ABC
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 opacity-80" />
                <a href="tel:+6281234567890" className="opacity-80 hover:opacity-100 transition-opacity">
                  +62 812-3456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 opacity-80" />
                <a href="mailto:gading09@email.com" className="opacity-80 hover:opacity-100 transition-opacity">
                  gading09@email.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-80">
            <p>&copy; 2024 GADING 09. Hak Cipta Dilindungi.</p>
            <p>Dibuat dengan ❤️ untuk RW 09 Grabagan</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
