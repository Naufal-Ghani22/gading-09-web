import { Calendar, MapPin, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const activities = [
  {
    id: 1,
    title: "Kerja Bakti Bersama",
    category: "Sosial",
    date: "15 Januari 2024",
    location: "Lingkungan RW 09",
    participants: "45 Peserta",
    description: "Kegiatan bersih-bersih lingkungan dan penataan taman RW bersama seluruh warga.",
    image: null,
  },
  {
    id: 2,
    title: "Turnamen Futsal Antar RT",
    category: "Olahraga",
    date: "20-22 Januari 2024",
    location: "Lapangan Futsal Grabagan",
    participants: "8 Tim",
    description: "Kompetisi futsal tahunan untuk mempererat tali silaturahmi antar RT.",
    image: null,
  },
  {
    id: 3,
    title: "Pelatihan UMKM Digital",
    category: "Edukasi",
    date: "5 Februari 2024",
    location: "Balai RW 09",
    participants: "30 Peserta",
    description: "Workshop pemasaran digital untuk pelaku UMKM warga RW 09.",
    image: null,
  },
  {
    id: 4,
    title: "Santunan Anak Yatim",
    category: "Sosial",
    date: "10 Februari 2024",
    location: "Masjid Al-Ikhlas",
    participants: "25 Anak",
    description: "Pemberian santunan dan bingkisan untuk anak yatim di lingkungan RW.",
    image: null,
  },
  {
    id: 5,
    title: "Festival Seni & Budaya",
    category: "Kesenian",
    date: "17 Agustus 2024",
    location: "Lapangan RW 09",
    participants: "200+ Warga",
    description: "Perayaan HUT RI dengan berbagai penampilan seni dan budaya tradisional.",
    image: null,
  },
  {
    id: 6,
    title: "Posyandu Lansia",
    category: "Kesehatan",
    date: "Setiap Bulan",
    location: "Balai RW 09",
    participants: "50+ Lansia",
    description: "Pemeriksaan kesehatan rutin untuk para lansia di lingkungan RW 09.",
    image: null,
  },
];

const categoryColors: Record<string, string> = {
  Sosial: "bg-primary/10 text-primary hover:bg-primary/20",
  Olahraga: "bg-primary/10 text-primary hover:bg-primary/20",
  Edukasi: "bg-primary/10 text-primary hover:bg-primary/20",
  Kesenian: "bg-primary/10 text-primary hover:bg-primary/20",
  Kesehatan: "bg-primary/10 text-primary hover:bg-primary/20",
};

const ActivitiesSection = () => {
  return (
    <section id="kegiatan" className="section-padding">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Kegiatan Kami
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Galeri Kegiatan
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Dokumentasi berbagai kegiatan yang telah kami selenggarakan untuk 
            membangun dan memajukan masyarakat RW 09 Grabagan.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity) => (
            <Card key={activity.id} className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300">
              {/* Image Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-muted to-accent relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Calendar className="w-8 h-8 text-primary" />
                    </div>
                    <p className="text-sm text-muted-foreground">Foto Kegiatan</p>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <Badge className={categoryColors[activity.category]}>
                    {activity.category}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {activity.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {activity.description}
                </p>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{activity.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{activity.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{activity.participants}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Dan masih banyak kegiatan lainnya yang telah kami laksanakan...
          </p>
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
