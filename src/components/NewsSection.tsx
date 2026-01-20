import { Clock, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const news = [
  {
    id: 1,
    title: "Pengumuman: Jadwal Rapat Rutin Bulan Februari",
    category: "Pengumuman",
    date: "18 Januari 2024",
    excerpt: "Rapat rutin bulanan akan dilaksanakan pada hari Minggu, 4 Februari 2024 pukul 19.00 WIB di Balai RW 09. Seluruh anggota diharapkan hadir tepat waktu.",
    isNew: true,
  },
  {
    id: 2,
    title: "Pembangunan Pos Kamling Tahap II Dimulai",
    category: "Pembangunan",
    date: "15 Januari 2024",
    excerpt: "Alhamdulillah, pembangunan pos kamling tahap II sudah dimulai. Terima kasih kepada seluruh donatur yang telah berkontribusi.",
    isNew: true,
  },
  {
    id: 3,
    title: "Rekrutmen Anggota Baru GADING 09",
    category: "Info",
    date: "10 Januari 2024",
    excerpt: "Kami membuka kesempatan bagi pemuda-pemudi RW 09 yang ingin bergabung menjadi anggota aktif GADING 09. Usia 17-35 tahun.",
    isNew: false,
  },
  {
    id: 4,
    title: "Laporan Keuangan Semester II 2023",
    category: "Keuangan",
    date: "5 Januari 2024",
    excerpt: "Transparansi keuangan organisasi. Laporan lengkap dapat dilihat di sekretariat atau diminta melalui pengurus.",
    isNew: false,
  },
];

const NewsSection = () => {
  return (
    <section id="berita" className="section-padding bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Berita & Informasi
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Kabar Terbaru RW
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Informasi terkini seputar kegiatan, pengumuman, dan perkembangan 
            di lingkungan RW 09 Grabagan.
          </p>
        </div>

        {/* News Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {news.map((item, index) => (
            <Card 
              key={item.id} 
              className={`border-0 shadow-sm hover:shadow-md transition-shadow ${
                index === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <CardContent className={`p-6 ${index === 0 ? 'lg:p-8' : ''}`}>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge variant="secondary">{item.category}</Badge>
                  {item.isNew && (
                    <Badge className="bg-primary text-primary-foreground">Baru</Badge>
                  )}
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{item.date}</span>
                  </div>
                </div>

                <h3 className={`font-bold mb-3 ${index === 0 ? 'text-xl lg:text-2xl' : 'text-lg'}`}>
                  {item.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  {item.excerpt}
                </p>

                <button className="inline-flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all">
                  Baca Selengkapnya
                  <ArrowRight className="w-4 h-4" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
