export interface StoryChapter {
  id: string;
  year: string;
  title: string;
  location: string;
  description: string;
  image: string;
  imageFocus?: string;
}

export interface TimelineItem {
  id: string;
  dayLabel: string;
  time: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'sun' | 'camera' | 'rings' | 'utensils' | 'music';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  aspect: 'wide' | 'portrait' | 'square';
  objectPosition?: string;
}

export interface BankGiftInfo {
  id: string;
  sideLabel: string;
  holderName: string;
  bankName: string;
  bankCode: string;
  accountNumber: string;
  branch: string;
  note: string;
  qrCodeUrl: string;
}

export interface GuestbookEntry {
  id: string;
  author: string;
  relation: string;
  message: string;
  aiAssisted?: boolean;
  createdAt: string;
}

export interface CeremonyVenueInfo {
  id: 'bride' | 'groom';
  ceremonyTitle: string;
  sideTitle: string;
  dateLabel: string;
  lunarDate: string;
  timeLabel: string;
  isoStart: string;
  isoEnd: string;
  address: string;
  note: string;
  mapsUrl: string;
  coordinatesLabel: string;
}

export const WEDDING_IMAGES = {
  hero: '/src/assets/images/wedding_hero_couple_1796437810082.webp',
  groom: '/src/assets/images/portrait_groom_1796437810395.webp',
  bride: '/src/assets/images/portrait_bride_1796437810308.webp',
  proposal: '/src/assets/images/story_proposal_1796437812770.webp',
  ceremony: '/src/assets/images/gallery_ceremony_1796437812501.webp',
  thankYou: '/src/assets/images/thank_you_evening_1796437811929.webp',
  memory1: '/src/assets/images/memory_1.webp',
  memory2: '/src/assets/images/memory_2.webp',
  memory3: '/src/assets/images/memory_3.webp',
  memory4: '/src/assets/images/memory_4.webp',
  memory5: '/src/assets/images/memory_5.webp',
  memory6: '/src/assets/images/memory_6.webp',
  memory7: '/src/assets/images/memory_7.webp',
  memory8: '/src/assets/images/memory_8.webp',
  memory9: '/src/assets/images/memory_9.webp',
  memory10: '/src/assets/images/memory_10.webp',
  memory11: '/src/assets/images/memory_11.webp',
  memory12: '/src/assets/images/memory_12.webp',
  memory13: '/src/assets/images/memory_13.webp',
  memory14: '/src/assets/images/memory_14.webp',
  memory15: '/src/assets/images/memory_15.webp',
  memory16: '/src/assets/images/memory_16.webp',
  memory17: '/src/assets/images/memory_17.webp',
  memory18: '/src/assets/images/memory_18.webp',
  memory19: '/src/assets/images/memory_19.webp',
  memory20: '/src/assets/images/memory_20.webp',
  memory21: '/src/assets/images/memory_21.webp',
  memory22: '/src/assets/images/memory_22.webp',
  memory23: '/src/assets/images/memory_23.webp',
  memory24: '/src/assets/images/memory_24.webp',
  memory25: '/src/assets/images/memory_25.webp',
  memory26: '/src/assets/images/memory_26.webp',
  memory27: '/src/assets/images/memory_27.webp',

} as const;

export const COUPLE_INFO = {
  bride: {
    shortName: 'Kim Thư',
    fullName: 'Võ Nguyễn Kim Thư',
    title: 'Cô Dâu',
    roleDesc:
      'Dịu dàng, tinh tế và luôn mang nắng ấm đến mọi không gian bằng tình yêu hoa cỏ và nghệ thuật.',
    parents: {
      father: 'Ông Võ Thanh Phong',
      mother: 'Bà Nguyễn Kim Soa',
      address: 'Ấp Long Thạnh A, xã Long Khánh, tỉnh Đồng Tháp',
      weddingDate: 'Thứ Bảy, 19 . 12 . 2026',
    },
    portrait: WEDDING_IMAGES.bride,
  },
  groom: {
    shortName: 'Đờ Dư',
    fullName: 'Đặng Đờ Dư',
    title: 'Chú Rể',
    roleDesc:
      'Chân thành, điềm tĩnh và luôn dành trọn vẹn sự trân quý cho gia đình nhỏ cùng những lời hứa lâu bền.',
    parents: {
      father: 'Ông Đặng Đờ Guôl',
      mother: 'Bà Nguyễn Thị Tuốt',
      address: 'Ấp Long Tả, xã Long Khánh, tỉnh Đồng Tháp',
      weddingDate: 'Chủ Nhật, 20 . 12 . 2026',
    },
    portrait: WEDDING_IMAGES.groom,
  },
  monogram: 'D&T',
  brideWeddingDateIso: '2026-12-19T10:30:00+07:00',
  brideWeddingEndIso: '2026-12-19T14:30:00+07:00',
  groomWeddingDateIso: '2026-12-20T11:00:00+07:00',
  groomWeddingEndIso: '2026-12-20T15:00:00+07:00',
  displayDateRange: '19 – 20 . 12 . 2026',
  lunarDateRange: '11 – 12 Tháng 11 Năm Bính Ngọ',
  hashtag: '#DoDu&KimThu',
};

export const CEREMONY_VENUES: CeremonyVenueInfo[] = [
  {
    id: 'bride',
    ceremonyTitle: 'Lễ Vu Quy · Nhà Gái',
    sideTitle: 'Tư Gia Nhà Gái',
    dateLabel: 'Thứ Bảy, 19 . 12 . 2026',
    lunarDate: 'Ngày 11 Tháng 11 Năm Bính Ngọ',
    timeLabel: 'Bắt đầu từ 10 giờ',
    isoStart: COUPLE_INFO.brideWeddingDateIso,
    isoEnd: COUPLE_INFO.brideWeddingEndIso,
    address: 'Ấp Long Thạnh A, xã Long Khánh, tỉnh Đồng Tháp',
    note: 'Tổ chức thân mật tại Tư gia Nhà Gái với không gian hoa tươi và đón tiếp chu đáo.',
    mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=10.804315%2C105.290197",
    coordinatesLabel: "10.804315, 105.290197",

  },
  {
    id: 'groom',
    ceremonyTitle: 'Lễ Tân Hôn · Nhà Trai',
    sideTitle: 'Tư Gia Nhà Trai',
    dateLabel: 'Chủ Nhật, 20 . 12 . 2026',
    lunarDate: 'Ngày 12 Tháng 11 Năm Bính Ngọ',
    timeLabel: 'Bắt đầu từ 10 giờ',
    isoStart: COUPLE_INFO.groomWeddingDateIso,
    isoEnd: COUPLE_INFO.groomWeddingEndIso,
    address: 'Ấp Long Tả, xã Long Khánh, tỉnh Đồng Tháp',
    note: 'Tổ chức ấm cúng tại Tư gia Nhà Trai, có khu vực đỗ xe rộng rãi ngay trước cổng.',
    mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=10.814029%2C105.307656",
    coordinatesLabel: "10.814029, 105.307656",
  },
];

export const WEDDING_TIMELINE: TimelineItem[] = [
  {
    id: 'vu-quy-sang',
    dayLabel: 'Thứ Bảy · 19/12/2026',
    time: '08:30',
    title: 'Nghi Lễ Gia Tiên Nhà Gái',
    subtitle: 'Tư gia Nhà Gái · Quận 1, TP.HCM',
    description:
      'Dâng hương tổ tiên, trao sính lễ và lắng nghe lời chúc phúc ấm áp từ bậc trưởng bối hai bên.',
    icon: 'sun',
  },
  {
    id: 'vu-quy-tiec',
    dayLabel: 'Thứ Bảy · 19/12/2026',
    time: '11:30',
    title: 'Tiệc Mừng Lễ Vu Quy',
    subtitle: 'Tư gia Nhà Gái · Quận 1, TP.HCM',
    description:
      'Đón tiếp họ hàng, bạn bè thân thiết bên bàn tiệc ấm cúng và lưu giữ những khung hình kỷ niệm.',
    icon: 'camera',
  },
  {
    id: 'ruoc-dau',
    dayLabel: 'Chủ Nhật · 20/12/2026',
    time: '09:00',
    title: 'Lễ Rước Dâu & Thành Hôn',
    subtitle: 'Tư gia Nhà Trai · Long Xuyên',
    description:
      'Khoảnh khắc thiêng liêng đón cô dâu Kim Thư về nhà mới, trao nhẫn cưới và lời thề nguyện.',
    icon: 'rings',
  },
  {
    id: 'tan-hon-tiec',
    dayLabel: 'Chủ Nhật · 20/12/2026',
    time: '12:00',
    title: 'Khai Tiệc Lễ Tân Hôn',
    subtitle: 'Tư gia Nhà Trai · Long Xuyên',
    description:
      'Cùng nâng ly chung vui trong tiếng nhạc du dương và sự chúc phúc của gia đình, bạn bè.',
    icon: 'utensils',
  },
  {
    id: 'first-dance',
    dayLabel: 'Chủ Nhật · 20/12/2026',
    time: '14:00',
    title: 'Chụp Ảnh & Tung Hoa Cưới',
    subtitle: 'Khép lại hai ngày hạnh phúc trọn vẹn',
    description:
      'Khoảnh khắc tung hoa gửi trao may mắn và lời cảm ơn sâu sắc tới từng vị khách quý.',
    icon: 'music',
  },
];

export const LOVE_STORY: StoryChapter[] = [
  {
    id: 'first-met',
    year: 'Thu 2021',
    title: 'Lần Đầu Gặp Gỡ Dưới Mái Hiên Mưa',
    location: 'Một buổi chiều mưa Sài Gòn',
    description:
      'Cuộc gặp gỡ tình cờ dưới mái hiên quán nhỏ khi cơn mưa rào bất chợt ghé qua, mở đầu bằng nụ cười hiền và câu chuyện kéo dài không dứt.',
    image: WEDDING_IMAGES.ceremony,
    imageFocus: 'object-left',
  },
  {
    id: 'first-trip',
    year: 'Xuân 2023',
    title: 'Chuyến Đi Đầu Tiên Lên Cao Nguyên',
    location: 'Hồ Tuyền Lâm, Đà Lạt',
    description:
      'Những buổi sáng sương giăng mặt hồ, đi bộ dưới hàng thông già và nhận ra chỉ cần có nhau thì mọi hành trình đều trở thành nhà.',
    image: WEDDING_IMAGES.proposal,
    imageFocus: 'object-center',
  },
  {
    id: 'proposal',
    year: 'Đông 2025',
    title: 'Lời Cầu Hôn Giữa Ánh Hoàng Hôn',
    location: 'Cầu gỗ ven hồ lúc chạng vạng',
    description:
      'Khi mặt trời dần khuất sau rặng thông, Đặng Đờ Dư quỳ gối trao chiếc nhẫn nhỏ — và Kim Thư gật đầu trong giọt nước mắt hạnh phúc.',
    image: WEDDING_IMAGES.hero,
    imageFocus: 'object-center',
  },
  {
    id: 'forever',
    year: '19 – 20 . 12 . 2026',
    title: 'Chương Mới Mang Tên Gia Đình',
    location: 'Tư gia hai họ',
    description:
      'Tháng 12 này, hai bên gia đình chính thức kết thông gia, chứng giám cho hành trình trăm năm của Võ Nguyễn Kim Thư và Đặng Đờ Dư.',
    image: WEDDING_IMAGES.thankYou,
    imageFocus: 'object-center',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  

  {
    id: 'g-1',
    src: WEDDING_IMAGES.memory27,
    title: 'Kỷ Niệm 1',
    caption: 'Khoảnh khắc đáng nhớ trong hành trình yêu thương.',
    aspect: 'square',
    objectPosition: 'center',
  },
  {
    id: 'g-2',
    src: WEDDING_IMAGES.memory18,
    title: 'Kỷ Niệm 2',
    caption: 'Những nụ cười và ánh mắt trao nhau.',
    aspect: 'square',
    objectPosition: 'center',
  },
  {
    id: 'g-3',
    src: WEDDING_IMAGES.memory19,
    title: 'Kỷ Niệm 3',
    caption: 'Những khoảnh khắc giản dị nhưng đầy ý nghĩa.',
    aspect: 'square',
    objectPosition: 'center',
  },
  {
    id: "g-4",
    src: WEDDING_IMAGES.memory20,
    title: "Ánh Mắt Trao Lời Yêu",
    caption: "Một ánh nhìn dịu dàng, thay cho ngàn lời muốn nói.",
    aspect: "portrait",
    objectPosition: "center",
  },


  {
    id: "g-5",
    src: WEDDING_IMAGES.memory21,
    title: "Cùng Nhau Qua Tháng Năm",
    caption: "Mong rằng những khoảnh khắc đẹp sẽ còn tiếp nối trên chặng đường dài.",
    aspect: "portrait",
    objectPosition: "center",
  },

  {
    id: "g-6",
    src: WEDDING_IMAGES.memory8,
    title: "Nụ Cười Ngày Hạnh Phúc",
    caption: "Niềm vui được nhân đôi khi có những người thân yêu cùng sẻ chia.",
    aspect: "portrait",
    objectPosition: "center",
  },


  {
    id: "g-7",
    src: WEDDING_IMAGES.memory10,
    title: "Mãi Là Ngày Đặc Biệt",
    caption: "Một kỷ niệm đẹp sẽ luôn ở lại trong trái tim của hai chúng mình.",
    aspect: "portrait",
    objectPosition: "center",
  },
  {
    id: "g-8",
    src: WEDDING_IMAGES.memory11,
    title: "Khoảnh Khắc Bên Nhau",
    caption: "Những giây phút giản dị nhưng đầy ắp yêu thương.",
    aspect: "portrait",
    objectPosition: "center",
  },
  {
    id: "g-9",
    src: WEDDING_IMAGES.memory13,
    title: "Bên Nhau Mãi Mãi",  
  caption: "Hạnh phúc là khi được nắm tay nhau đi qua mọi mùa nắng mưa.",
    aspect: "portrait",
    objectPosition: "center",
  },
  {
    id: "g-10",
    src: WEDDING_IMAGES.memory3,
    title: "Hạnh Phúc Bên Nhau",
    caption: "Mỗi khoảnh khắc bên nhau đều là một kỷ niệm đáng nhớ.",
    aspect: "portrait",
    objectPosition: "center",
  },
  {
    id: "g-11",
    src: WEDDING_IMAGES.memory6,
    title: "Tình Yêu Vĩnh Cửu",
    caption: "Một tình yêu bền chặt, vượt qua mọi thử thách và thời gian.",
    aspect: "portrait",
    objectPosition: "center",
  },
  {
    id: "g-12", 
    src: WEDDING_IMAGES.memory16,
    title: "Khoảnh Khắc Đáng Nhớ",
    caption: "Những khoảnh khắc giản dị nhưng đầy ắp yêu thương.",
    aspect: "portrait",
    objectPosition: "center",
  }
];

export const GALLERY_PHOTOS_2: GalleryPhoto[] = [
  

  {
    id: 'g-1',
    src: WEDDING_IMAGES.memory26,
    title: 'Kỷ Niệm 1',
    caption: 'Khoảnh khắc đáng nhớ trong hành trình yêu thương.',
    aspect: 'square',
    objectPosition: 'center',
  },
  {
    id: 'g-2',
    src: WEDDING_IMAGES.memory3,
    title: 'Kỷ Niệm 2',
    caption: 'Những nụ cười và ánh mắt trao nhau.',
    aspect: 'square',
    objectPosition: 'center',
  },
  {
    id: 'g-3',
    src: WEDDING_IMAGES.memory8,
    title: 'Kỷ Niệm 3',
    caption: 'Những khoảnh khắc giản dị nhưng đầy ý nghĩa.',
    aspect: 'square',
    objectPosition: 'center',
  },
  {
    id: "g-4",
    src: WEDDING_IMAGES.memory5,
    title: "Ánh Mắt Trao Lời Yêu",
    caption: "Một ánh nhìn dịu dàng, thay cho ngàn lời muốn nói.",
    aspect: "portrait",
    objectPosition: "center",
  },


  {
    id: "g-5",
    src: WEDDING_IMAGES.memory15,
    title: "Cùng Nhau Qua Tháng Năm",
    caption: "Mong rằng những khoảnh khắc đẹp sẽ còn tiếp nối trên chặng đường dài.",
    aspect: "portrait",
    objectPosition: "center",
  },

  {
    id: "g-6",
    src: WEDDING_IMAGES.memory8,
    title: "Nụ Cười Ngày Hạnh Phúc",
    caption: "Niềm vui được nhân đôi khi có những người thân yêu cùng sẻ chia.",
    aspect: "portrait",
    objectPosition: "center",
  },


  {
    id: "g-7",
    src: WEDDING_IMAGES.memory14,
    title: "Mãi Là Ngày Đặc Biệt",
    caption: "Một kỷ niệm đẹp sẽ luôn ở lại trong trái tim của hai chúng mình.",
    aspect: "portrait",
    objectPosition: "center",
  },
  {
    id: "g-8",
    src: WEDDING_IMAGES.memory11,
    title: "Khoảnh Khắc Bên Nhau",
    caption: "Những giây phút giản dị nhưng đầy ắp yêu thương.",
    aspect: "portrait",
    objectPosition: "center",
  },
  {
    id: "g-9",
    src: WEDDING_IMAGES.memory13,
    title: "Bên Nhau Mãi Mãi",  
  caption: "Hạnh phúc là khi được nắm tay nhau đi qua mọi mùa nắng mưa.",
    aspect: "portrait",
    objectPosition: "center",
  },
  {
    id: "g-10",
    src: WEDDING_IMAGES.memory16,
    title: "Hạnh Phúc Bên Nhau",
    caption: "Mỗi khoảnh khắc bên nhau đều là một kỷ niệm đáng nhớ.",
    aspect: "portrait",
    objectPosition: "center",
  },
  {
    id: "g-11",
    src: WEDDING_IMAGES.memory12,
    title: "Tình Yêu Vĩnh Cửu",
    caption: "Một tình yêu bền chặt, vượt qua mọi thử thách và thời gian.",
    aspect: "portrait",
    objectPosition: "center",
  },
  {
    id: "g-12",
    src: WEDDING_IMAGES.memory17,
    title: "Khoảnh Khắc Đáng Nhớ",
    caption: "Những khoảnh khắc giản dị nhưng đầy ắp yêu thương.",
    aspect: "portrait",
    objectPosition: "center",
  }
  
];

export const DRESS_CODE = [
  {
    name: 'Champagne Gold',
    hex: '#D6B88D',
    note: 'Thanh lịch & ấm áp',
  },
  {
    name: 'Warm Ivory',
    hex: '#F2ECE1',
    note: 'Nhẹ nhàng, trang nhã',
  },
  {
    name: 'Espresso Brown',
    hex: '#3A2E25',
    note: 'Sang trọng cổ điển',
  },
  {
    name: 'Sage Olive',
    hex: '#7E8774',
    note: 'Tự nhiên & hài hòa',
  },
];

export const BANK_GIFTS: BankGiftInfo[] = [
  {
    id: 'bride-bank',
    sideLabel: 'Mừng Cưới Nhà Gái',
    holderName: 'VO NGUYEN KIM THU',
    bankName: 'Vietcombank',
    bankCode: 'vcb',
    accountNumber: '0601000538887',
    branch: 'Đồng Tháp',
    note: 'Nội dung: Tên bạn + Chúc mừng Kim Thư & Đặng Đờ Dư',
    qrCodeUrl: '/src/assets/images/qrcodau.png',
  },
  {
    id: 'groom-bank',
    sideLabel: 'Mừng Cưới Nhà Trai',
    holderName: 'DANG DO DU',
    bankName: 'MB Bank',
    bankCode: 'mb',
    accountNumber: '7110127955283',
    branch: 'Đồng Tháp',
    note: 'Nội dung: Tên bạn + Chúc mừng Đặng Đờ Dư & Kim Thư',
    qrCodeUrl: '/src/assets/images/qrchure.png',
  },
];

export const INITIAL_GUESTBOOK: GuestbookEntry[] = [
  // {
  //   id: 'gb-seed-1',
  //   author: 'Phúc',
  //   relation: 'Người thân Nhà Gái',
  //   message:
  //     'Chúc hai em Kim Thư và Đặng Đờ Dư trăm năm hạnh phúc, luôn yêu thương, thấu hiểu và đồng hành cùng nhau trên mọi nẻo đường.',
  //   createdAt: '2026-12-01T09:15:00Z',
  // },
  // {
  //   id: 'gb-seed-2',
  //   author: 'Phan Hoàng Phúc',
  //   relation: 'Bạn thân của Chú Rể',
  //   message:
  //     'Ngưỡng mộ hành trình của Đặng Đờ Dư và Kim Thư từ những ngày đầu tới hôm nay. Chúc hai bạn có hai ngày lễ cưới thật rộn ràng niềm vui!',
  //   createdAt: '2026-12-02T14:40:00Z',
  // },
  {
    id: 'gb-seed-3',
    author: 'Phan Hoàng Phúc',
    relation: 'Bạn của chú rể',
    message:
      'Chúc cô dâu Kim Thư xinh đẹp luôn rạng rỡ, bình an và mãi giữ nụ cười hạnh phúc bên chú rể Đặng Đờ Dư.',
    createdAt: '2026-12-03T18:20:00Z',
  },
];


export const PRESET_WISHES = [
  {
    id: "warm",
    category: "ẤM ÁP",
    title: "Mãi mãi đồng hành",
    description: "Một lời chúc chân thành dành cho hành trình mới.",
    message:
      "Chúc Kim Thư và Đờ Dư trăm năm hạnh phúc, luôn yêu thương, thấu hiểu và đồng hành cùng nhau trên mọi chặng đường. Mong rằng mỗi ngày bên nhau đều là một ngày ngập tràn niềm vui và bình yên!",
  },
  {
    id: "elegant",
    category: "TRANG TRỌNG",
    title: "Trăm năm viên mãn",
    description: "Tinh tế, lịch thiệp và đầy ý nghĩa.",
    message:
      "Xin gửi đến Kim Thư và Đờ Dư những lời chúc phúc tốt đẹp nhất. Chúc hai bạn xây dựng một mái ấm tràn đầy yêu thương, luôn thuận hòa, hạnh phúc và cùng nhau tận hưởng một cuộc sống viên mãn!",
  },
  {
    id: "friend",
    category: "BẠN BÈ",
    title: "Hạnh phúc nhé!",
    description: "Tự nhiên, gần gũi dành cho những người bạn.",
    message:
      "Cuối cùng ngày đặc biệt cũng đến rồi! Chúc hai bạn luôn hạnh phúc, lúc nào cũng vui vẻ và mãi dành cho nhau những điều tốt đẹp nhất. Mong rằng ngôi nhà nhỏ của hai bạn sẽ luôn tràn ngập tiếng cười!",
  },
  {
    id: "cheerful",
    category: "VUI TƯƠI",
    title: "Nhà luôn đầy ắp tiếng cười",
    description: "Tươi vui, trẻ trung và đầy năng lượng.",
    message:
      "Chúc mừng ngày trọng đại của Kim Thư và Đờ Dư! Chúc hai bạn yêu nhau thật lâu, cười với nhau thật nhiều, cùng nhau khám phá những điều thú vị và biến mỗi ngày bình thường thành một ngày đáng nhớ!",
  },
  {
    id: "short",
    category: "NGẮN GỌN",
    title: "Một đời bình yên",
    description: "Ít lời nhưng chứa đựng nhiều tình cảm.",
    message:
      "Chúc Kim Thư và Đờ Dư một đời thương nhau, một nhà bình yên, vạn ngày hạnh phúc. Chúc mừng hạnh phúc hai bạn!",
  },
  {
    id: "poetic",
    category: "LÃNG MẠN",
    title: "Cùng nhau viết tiếp câu chuyện",
    description: "Một lời chúc nhẹ nhàng và sâu lắng.",
    message:
      "Từ hôm nay, hai trái tim cùng chung một nhịp đập, hai hành trình cùng viết nên một câu chuyện. Chúc Kim Thư và Đờ Dư luôn nắm chặt tay nhau, cùng đi qua những mùa vui buồn và gìn giữ tình yêu theo năm tháng!",
  },
] as const;
