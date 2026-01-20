import { Target, Eye, Award, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Target,
    title: "Visi",
    description: "Menjadi organisasi kepemudaan terdepan yang berkontribusi nyata dalam pembangunan masyarakat RW 09 Grabagan yang mandiri, sejahtera, dan berbudaya.",
  },
  {
    icon: Eye,
    title: "Misi",
    description: "Mengembangkan potensi pemuda melalui kegiatan positif, membangun solidaritas antar warga, dan berpartisipasi aktif dalam pembangunan lingkungan.",
  },
  {
    icon: Award,
    title: "Nilai",
    description: "Gotong royong, kreativitas, integritas, dan kepedulian sosial menjadi fondasi setiap langkah dan keputusan yang kami ambil.",
  },
  {
    icon: Users,
    title: "Semangat",
    description: "Bersama kita bisa! Kolaborasi lintas generasi untuk membangun masa depan yang lebih baik bagi seluruh warga RW 09 Grabagan.",
  },
];

const AboutSection = () => {
  return (
    <section id="tentang" className="section-padding bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Tentang Kami
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Mengenal GADING 09
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            GADING 09 (Gerakan Muda Mudi Grabagan 09) adalah organisasi kepemudaan 
            yang berdiri sebagai wadah bagi generasi muda RW 09 untuk berkontribusi 
            dalam pembangunan lingkungan dan pemberdayaan masyarakat.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6">Sejarah Kami</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Berawal dari semangat gotong royong dan keinginan untuk memajukan 
                lingkungan, GADING 09 didirikan sebagai organisasi kepemudaan 
                yang menaungi seluruh pemuda-pemudi di wilayah RW 09 Grabagan.
              </p>
              <p>
                Seiring berjalannya waktu, GADING 09 telah menjelma menjadi motor 
                penggerak berbagai kegiatan positif, mulai dari kegiatan sosial, 
                olahraga, kesenian, hingga program pemberdayaan ekonomi masyarakat.
              </p>
              <p>
                Dengan dukungan seluruh warga dan pengurus RW, kami terus berkomitmen 
                untuk menjadi jembatan antara aspirasi pemuda dan kebutuhan masyarakat.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-muted to-accent rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground font-bold text-4xl">G</span>
                  </div>
                  <p className="text-lg font-medium">Logo GADING 09</p>
                  <p className="text-sm text-muted-foreground">Gerakan Muda Mudi Grabagan 09</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
