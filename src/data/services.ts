import heroSpaImage from '../assets/images/hero_home_spa_1798331241141.jpg';
import bodyMassageImage from '../assets/images/service_body_massage_1798331241685.jpg';
import massageLulurImage from '../assets/images/service_massage_lulur_1798331241933.jpg';
import totokWajahImage from '../assets/images/service_totok_wajah_1798331243879.jpg';
import deepTissueImage from '../assets/images/service_deep_tissue_1798331241041.jpg';
import swedishMassageImage from '../assets/images/service_swedish_massage_1798331244042.jpg';

export interface SpaService {
  id: string;
  index: string;
  name: string;
  category: 'Relaksasi' | 'Perawatan Kulit' | 'Terapi Otot';
  shortSummary: string;
  description: string;
  benefits: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const HERO_MEDIA = {
  image: heroSpaImage,
  alt: 'Suasana kamar home spa Anaura dengan tempat tidur pijat berlapis linen putih bersih, handuk hijau zaitun, bunga kamboja, dan minyak aromaterapi hangat',
};

export const SPA_SERVICES: SpaService[] = [
  {
    id: 'body-massage',
    index: '01',
    name: 'Body Massage',
    category: 'Relaksasi',
    shortSummary: 'Pijat tradisional menyeluruh dengan minyak aromaterapi hangat untuk memulihkan tubuh lelah.',
    description:
      'Perawatan pijat seluruh tubuh dengan teknik usapan terukur dan minyak botani hangat yang membantu meredakan rasa pegal, menenangkan pikiran, dan mengembalikan kenyamanan istirahat di ruangan Anda sendiri.',
    benefits: [
      'Membantu meredakan pegal setelah aktivitas padat',
      'Meningkatkan kualitas relaksasi dan tidur',
      'Tersedia terapis pria dan wanita berpengalaman',
    ],
    image: bodyMassageImage,
    imageAlt: 'Terapis Anaura melakukan Body Massage relaksasi punggung dan bahu dengan minyak hangat',
    featured: true,
  },
  {
    id: 'massage-lulur',
    index: '02',
    name: 'Massage Lulur',
    category: 'Perawatan Kulit',
    shortSummary: 'Kombinasi pijat lembut dan lulur herbal alami untuk kulit terasa bersih, halus, dan segar.',
    description:
      'Ritual khas Nusantara yang memadukan pijatan relaksasi dengan olesan lulur berbahan alami untuk membantu mengangkat sel kulit mati serta memberikan kelembutan menyeluruh tanpa perlu keluar rumah.',
    benefits: [
      'Membantu mengangkat sel kulit mati secara lembut',
      'Menjadikan kulit terasa lebih halus dan harum alami',
      'Ideal untuk perawatan kebugaran dan kesegaran tubuh',
    ],
    image: massageLulurImage,
    imageAlt: 'Mangkuk keramik berisi lulur herbal tradisional alami bersama bunga kamboja dan handuk spa bersih',
  },
  {
    id: 'massage-totok-wajah',
    index: '03',
    name: 'Massage Totok Wajah',
    category: 'Perawatan Kulit',
    shortSummary: 'Pijat titik akupresur lembut di area wajah, pelipis, dan leher untuk mengurangi rasa tegang.',
    description:
      'Stimulasi halus pada titik-titik akupresur wajah yang membantu melancarkan peredaran darah area wajah, meredakan ketegangan di sekitar mata maupun pelipis, dan menghadirkan sensasi ringan serta segar.',
    benefits: [
      'Membantu mengurangi rasa tegang di wajah dan kepala',
      'Menunjang tampilan wajah yang lebih segar',
      'Cocok dipadukan bersama layanan Body Massage',
    ],
    image: totokWajahImage,
    imageAlt: 'Terapis melakukan pijat akupresur Massage Totok Wajah dengan lembut di ruangan tenang',
  },
  {
    id: 'deep-tissue-massage',
    index: '04',
    name: 'Deep Tissue Massage',
    category: 'Terapi Otot',
    shortSummary: 'Tekanan pijat terfokus untuk mengurai ketegangan otot bagian dalam dan bahu yang kaku.',
    description:
      'Terapi pijat dengan ritme lambat dan tekanan lebih mantap yang diarahkan langsung ke jaringan otot bagian dalam. Sangat cocok bagi Anda yang sering mengalami kaku punggung, leher, atau kelelahan pasca-olahraga.',
    benefits: [
      'Fokus mengurai simpul otot tegang di punggung dan bahu',
      'Intensitas tekanan disesuaikan dengan kenyamanan Anda',
      'Direkomendasikan setelah bekerja lama atau berolahraga',
    ],
    image: deepTissueImage,
    imageAlt: 'Terapis profesional melakukan Deep Tissue Massage terfokus pada otot punggung dan bahu',
  },
  {
    id: 'swedish-massage',
    index: '05',
    name: 'Swedish Massage',
    category: 'Relaksasi',
    shortSummary: 'Pijat relaksasi berirama lembut oleh terapis profesional untuk pria dan wanita, tersedia 24 jam.',
    description:
      'Teknik pijat klasik dengan gerakan panjang, mengalir, dan lembut untuk memberikan ketenangan mendalam bagi tubuh maupun pikiran. Dilayani oleh terapis profesional Anaura untuk pria dan wanita selama 24 jam penuh.',
    benefits: [
      'Gerakan halus mengalir untuk relaksasi maksimal',
      'Tersedia terapis profesional untuk pria dan wanita',
      'Layanan panggilan fleksibel kapan saja selama 24 jam',
    ],
    image: swedishMassageImage,
    imageAlt: 'Sesi Swedish Massage relaksasi menggunakan minyak esensial di kamar home spa yang tenang',
    featured: true,
  },
];

export const HIGHLIGHT_ITEMS = [
  {
    label: 'Jam Operasional',
    value: 'Buka 24 Jam Penuh',
    note: 'Melayani pagi hingga malam',
  },
  {
    label: 'Sistem Layanan',
    value: 'Khusus Panggilan',
    note: 'Rumah, hotel & apartemen',
  },
  {
    label: 'Tim Terapis',
    value: 'Pria & Wanita',
    note: 'Terlatih & profesional',
  },
  {
    label: 'Pemesanan Cepat',
    value: 'Langsung WhatsApp',
    note: '081401610376',
  },
];

export const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Pilih Layanan',
    description: 'Tentukan jenis pijat yang sesuai dengan kebutuhan tubuh Anda dari daftar lima layanan Anaura.',
  },
  {
    step: '02',
    title: 'Hubungi WhatsApp',
    description: 'Klik tombol WhatsApp untuk mengirim pesan otomatis beserta preferensi terapis pria atau wanita.',
  },
  {
    step: '03',
    title: 'Terapis Datang ke Lokasi',
    description: 'Setelah jadwal dikonfirmasi, terapis profesional kami langsung berangkat ke rumah, hotel, atau apartemen Anda.',
  },
];
