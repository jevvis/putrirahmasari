'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-emerald-600', 'bg-blue-600', 'bg-teal-600', 'bg-indigo-600', 'bg-cyan-700', 'bg-purple-600', 'bg-amber-600', 'bg-teal-700']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: "01",
    title: { id: "Asuhan Dasar Profesi, Maternitas & Patologi", en: "Professional Fundamentals, Maternity & Pathology" },
    description: { id: "Keselamatan pasien, asuhan maternitas, dan deteksi dini kegawatdaruratan.", en: "Patient safety, maternity care, and early emergency detection." },
    framework: "RSUP HAJI ADAM MALIK 2026",
    techStack: ["Maternity", "Emergency"],
  },
  {
    number: "02",
    title: { id: "Komplikasi & Gawat Darurat", en: "Complications & Emergency" },
    description: { id: "Pengkajian, pemantauan maternal, dan penanganan awal komplikasi.", en: "Assessment, maternal monitoring, and initial handling of complications." },
    framework: "RSU SYLVANY BINJAI 2026",
    techStack: ["Maternal", "Emergency"],
  },
  {
    number: "03",
    title: { id: "Kebidanan Komunitas & Keluarga", en: "Community & Family Midwifery" },
    description: { id: "Pengkajian keluarga dan masyarakat serta edukasi promotif dan preventif.", en: "Family and community assessment with promotive and preventive education." },
    framework: "PUSKESMAS GUNUNG TINGGI 2026",
    techStack: ["Community", "Family"],
  },
  {
    number: "04",
    title: { id: "Keluarga Berencana & Manajemen Pelayanan", en: "Family Planning & Service Management" },
    description: { id: "Konseling kontrasepsi dan manajemen pelayanan kebidanan serta KIA.", en: "Contraceptive counselling and midwifery and MCH service management." },
    framework: "PUSKESMAS LABUHAN DELI 2026",
    techStack: ["Family Planning", "MCH"],
  },
  {
    number: "05",
    title: { id: "Asuhan Maternitas", en: "Maternity Care" },
    description: { id: "Pemeriksaan kehamilan, pemantauan ibu dan janin, dan edukasi maternal.", en: "Antenatal examination, mother and fetal monitoring, and maternal education." },
    framework: "KLINIK PRATAMA TUTUN SEHATI 2025",
    techStack: ["Antenatal", "Education"],
  },
  {
    number: "06",
    title: { id: "Kesehatan Perempuan & Prakonsepsi", en: "Women's Health & Preconception" },
    description: { id: "Pengkajian kesehatan perempuan serta konseling reproduksi dan prakonsepsi.", en: "Women's health assessment with reproductive and preconception counselling." },
    framework: "PUSKESMAS DENAI 2025",
    techStack: ["Reproductive", "Counselling"],
  },
  {
    number: "07",
    title: { id: "Wakil Ketua UKM Pendidikan Kepenulisan", en: "Vice Chair, Writing Education Student Unit" },
    description: { id: "Koordinasi program kerja dan anggota organisasi.", en: "Coordinating work programmes and members." },
    framework: "UNIT KEGIATAN MAHASISWA 2023 — 2024",
    techStack: ["Leadership", "Teamwork"],
  },
  {
    number: "08",
    title: { id: "Delegasi NHVSC 2024", en: "NHVSC 2024 Delegate" },
    description: { id: "Delegasi mahasiswa kebidanan Poltekkes Kemenkes Medan.", en: "Midwifery student delegate of Poltekkes Kemenkes Medan." },
    framework: "TASIKMALAYA 2024",
    techStack: ["Competition", "Midwifery"],
  },
  {
    number: "09",
    title: { id: "Penulis Terpilih Nasional 2025", en: "National Selected Writer 2025" },
    description: { id: "Lomba Menulis Cerpen dan Puisi Tingkat Nasional.", en: "National short story and poetry writing contest." },
    framework: "PENULIS PUSTAKA 2025",
    techStack: ["Writing", "National"],
  },
  {
    number: "10",
    title: { id: "Public Speaking, NHPEO", en: "Public Speaking, NHPEO" },
    description: { id: "Peserta kategori Novice pada kompetisi public speaking.", en: "Novice category public speaking competitor." },
    framework: "HEALTH POLYTECHNIC OF PADANG 2022",
    techStack: ["Public Speaking", "English"],
  },
  {
    number: "11",
    title: { id: "Pengembangan Media Promosi Kesehatan", en: "Health Promotion Media Development" },
    description: { id: "Pengembangan media edukasi yang komunikatif, kreatif, dan interaktif.", en: "Communicative, creative, and interactive education media development." },
    framework: "SDM KESEHATAN MEDAN 2026",
    techStack: ["Training", "Promotion"],
  },
  {
    number: "12",
    title: { id: "Peak Performance Training Public Speaking", en: "Peak Performance Public Speaking Training" },
    description: { id: "Keterampilan komunikasi publik dan presentasi.", en: "Public communication and presentation skills." },
    framework: "WIRAUSAHA MUDA NUSANTARA 2025",
    techStack: ["Training", "Public Speaking"],
  },
  {
    number: "13",
    title: { id: "Konseling & Pemberian Tablet Tambah Darah", en: "Counselling & Iron Tablet Distribution" },
    description: { id: "Konseling dan pemberian tablet tambah darah kepada ibu hamil.", en: "Counselling and iron supplement tablets for pregnant women." },
    framework: "KECAMATAN SUNGGAL 2026",
    techStack: ["Counselling", "Maternal"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'MIDWIFERY PORTFOLIO' : 'PORTOFOLIO KEBIDANAN'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Clinical Practice, Organisation & Competitions' : 'Praktik Klinik, Organisasi & Kompetisi'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'Midwifery practice at six health facilities, organisational work, competitions, and training.'
            : 'Praktik kebidanan di enam fasilitas kesehatan, pengalaman organisasi, kompetisi, dan pelatihan.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
