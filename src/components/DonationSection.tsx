import { Heart, Building, Lightbulb, TreePine } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const donationProjects = [
  {
    id: 1,
    title: "Pembangunan Pos Kamling",
    description: "Membangun pos keamanan lingkungan untuk meningkatkan keamanan warga RW 09.",
    icon: Building,
    target: 15000000,
    collected: 12500000,
    deadline: "28 Februari 2024",
  },
  {
    id: 2,
    title: "Penerangan Jalan Umum",
    description: "Pemasangan lampu penerangan jalan di gang-gang gelap untuk keamanan warga.",
    icon: Lightbulb,
    target: 8000000,
    collected: 3200000,
    deadline: "15 Maret 2024",
  },
  {
    id: 3,
    title: "Taman Baca Masyarakat",
    description: "Pembangunan pojok baca dan perpustakaan mini untuk anak-anak RW 09.",
    icon: TreePine,
    target: 10000000,
    collected: 1500000,
    deadline: "30 April 2024",
  },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const DonationSection = () => {
  return (
    <section id="donasi" className="section-padding">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Program Donasi
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Mari Berdonasi
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Bersama kita wujudkan pembangunan fasilitas umum yang lebih baik 
            untuk kenyamanan seluruh warga RW 09 Grabagan.
          </p>
        </div>

        {/* Donation Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {donationProjects.map((project) => {
            const percentage = Math.round((project.collected / project.target) * 100);
            
            return (
              <Card key={project.id} className="border-0 shadow-sm hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                    <project.icon className="w-7 h-7" />
                  </div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Progress */}
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{formatCurrency(project.collected)}</span>
                      <span className="text-muted-foreground">dari {formatCurrency(project.target)}</span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{percentage}% terkumpul</span>
                      <span>Target: {project.deadline}</span>
                    </div>
                  </div>

                  <Button className="w-full" variant="outline">
                    <Heart className="w-4 h-4 mr-2" />
                    Donasi Sekarang
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bank Info */}
        <Card className="max-w-2xl mx-auto border-0 shadow-sm bg-primary text-primary-foreground">
          <CardContent className="p-8 text-center">
            <Heart className="w-12 h-12 mx-auto mb-4 opacity-80" />
            <h3 className="text-xl font-bold mb-4">Informasi Rekening Donasi</h3>
            <div className="space-y-2 mb-6">
              <p className="text-lg font-medium">Bank BRI</p>
              <p className="text-2xl font-bold tracking-wider">1234-5678-9012-3456</p>
              <p>a.n. GADING 09 GRABAGAN</p>
            </div>
            <p className="text-sm opacity-80">
              Konfirmasi donasi dapat dilakukan melalui WhatsApp ke nomor pengurus 
              dengan menyertakan bukti transfer.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default DonationSection;
