export interface Bouquet {
  id: string;
  index: string;
  titleAr: string;
  titleEn: string;
  notes: string;
  price: string;
  size: string;
  image: string;
}

export const bouquets: Bouquet[] = [
  {
    id: "morning-linen",
    index: "01",
    titleAr: "باقة الصباح الهادئ",
    titleEn: "Morning Linen",
    notes: "ورد أبيض كريمي مع أوراق يوكاليبتوس ناعمة",
    price: "650 ج.م",
    size: "قياسي",
    image: "/images/bouquet-1.jpg",
  },
  {
    id: "damask-blush",
    index: "02",
    titleAr: "باقة الورد البلدي",
    titleEn: "Damask Blush",
    notes: "ورد بلدي وردي فاتح مع لمسات من الزهور البرية",
    price: "850 ج.م",
    size: "متوسط",
    image: "/images/bouquet-2.jpg",
  },
  {
    id: "olive-ivory",
    index: "03",
    titleAr: "باقة أوراق الزيتون",
    titleEn: "Olive & Ivory",
    notes: "أغصان زيتون خضراء مع زهور عاجية متناسقة",
    price: "720 ج.م",
    size: "قياسي",
    image: "/images/bouquet-3.jpg",
  },
  {
    id: "terracotta-dusk",
    index: "04",
    titleAr: "باقة غروب التراكوتا",
    titleEn: "Terracotta Dusk",
    notes: "درجات دافئة من المشمشي والطوبي والأوراق المجففة",
    price: "950 ج.م",
    size: "كبير",
    image: "/images/bouquet-4.jpg",
  },
];
