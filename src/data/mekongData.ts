export type Language = 'vi' | 'en';
export type PageRoute = 'home' | 'capabilities' | 'varieties' | 'packaging' | 'contact';
export type VarietyId = 'st25' | 'jasmine' | 'japonica' | 'whiterice';

export const STITCH_IMAGES = {
  heroGoldenPaddy: '/src/assets/images/hero_golden_paddy_hd_1796777956256.jpg',
  riceSt25Editorial: '/src/assets/images/st25_rice_editorial_hd_1796777956793.jpg',
  packagingRetailOem: '/src/assets/images/packaging_oem_editorial_hd_1796777958169.jpg',
  riceVarietiesTrio: '/src/assets/images/rice_varieties_trio_hd_1796777958884.jpg',
  millingFacility: '/src/assets/images/milling_facility_hd_1796777958568.jpg',
  strategicMaritimeMap: '/src/assets/images/strategic_maritime_map_hd_1796778269718.jpg',
};

export interface RiceVarietySpec {
  id: VarietyId;
  tabLabel: Record<Language, string>;
  badge: string;
  origin: Record<Language, string>;
  originShort: string;
  title: Record<Language, string>;
  shortName: Record<Language, string>;
  description: Record<Language, string>;
  brokenRate: string;
  brokenNote: Record<Language, string>;
  moisture: string;
  moistureNote: Record<Language, string>;
  grainLength: string;
  grainLengthNote: Record<Language, string>;
  purity: string;
  purityNote: Record<Language, string>;
  moq: string;
  formOptionValue: string;
}

export const RICE_VARIETIES: RiceVarietySpec[] = [
  {
    id: 'st25',
    tabLabel: { vi: 'Gạo ST25', en: 'ST25 Rice' },
    badge: 'Premium Fragrant',
    origin: { vi: 'Sóc Trăng Origin', en: 'Soc Trang Origin' },
    originShort: 'Sóc Trăng • Double Silky',
    title: { vi: 'Gạo Thơm ST25 Thượng Hạng', en: 'Premium ST25 Fragrant Rice' },
    shortName: { vi: 'Gạo Thơm ST25', en: 'ST25 Fragrant' },
    description: {
      vi: 'Hạt gạo thon dài, trắng trong không bạc bụng, mang hương thơm lá dứa tự nhiên hòa quyện cốm non. Khi nấu cho cơm dẻo mềm, vị ngọt thanh và giữ độ tơi ngay cả khi để nguội.',
      en: 'Slender, translucent grains free of chalkiness with natural pandan and young rice aroma. Cooks to a tender, naturally sweet texture that stays soft even after cooling.',
    },
    brokenRate: '≤ 5.0%',
    brokenNote: { vi: 'Tiêu chuẩn Grade A', en: 'Grade A Export Standard' },
    moisture: '14.0%',
    moistureNote: { vi: 'Bảo quản container lạnh/thường', en: 'Reefer & dry container ready' },
    grainLength: '7.2 mm',
    grainLengthNote: { vi: 'Hạt dài đồng nhất', en: 'Uniform extra-long grain' },
    purity: '98.5%',
    purityNote: { vi: 'Double Silky Sortex', en: 'Double Silky Sortex' },
    moq: '1 x 20ft FCL',
    formOptionValue: 'ST25',
  },
  {
    id: 'jasmine',
    tabLabel: { vi: 'Jasmine 85', en: 'Jasmine 85' },
    badge: 'Aromatic Long Grain',
    origin: { vi: 'An Giang Origin', en: 'An Giang Origin' },
    originShort: 'An Giang • Silky Polished',
    title: { vi: 'Gạo Thơm Jasmine 85 Xuất Khẩu', en: 'Export Jasmine 85 Fragrant Rice' },
    shortName: { vi: 'Jasmine 85', en: 'Jasmine 85' },
    description: {
      vi: 'Dòng gạo thơm phổ biến hàng đầu tại thị trường Hoa Kỳ, Philippines và Tây Phi. Hạt dài, trắng bóng, hương hoa nhài dịu nhẹ và độ dẻo cân bằng cho ẩm thực Á – Âu.',
      en: 'Top-performing aromatic variety across the US, Philippines, and West Africa. Long, glossy white grains with mild jasmine fragrance and balanced fluffiness.',
    },
    brokenRate: '5.0%',
    brokenNote: { vi: 'Tùy chọn 5% hoặc 100% nguyên hạt', en: '5% broken or 100% whole grain' },
    moisture: '14.5%',
    moistureNote: { vi: 'Kiểm định SGS tại cảng xếp', en: 'SGS inspected at loading port' },
    grainLength: '6.8 mm',
    grainLengthNote: { vi: 'Hạt thon đều', en: 'Uniform slender grain' },
    purity: '95.0%',
    purityNote: { vi: 'Silky Polished', en: 'Silky Polished' },
    moq: '1 x 20ft FCL',
    formOptionValue: 'Jasmine 85',
  },
  {
    id: 'japonica',
    tabLabel: { vi: 'Japonica', en: 'Japonica' },
    badge: 'Short-Grain Sushi',
    origin: { vi: 'Đồng Tháp Origin', en: 'Dong Thap Origin' },
    originShort: 'Đồng Tháp • Water-Polished',
    title: { vi: 'Gạo Nhật Japonica Hạt Tròn', en: 'Japanese-Style Japonica Short Grain' },
    shortName: { vi: 'Japonica', en: 'Japonica' },
    description: {
      vi: 'Giống gạo hạt tròn mẩy, hàm lượng amylopectin cao tạo độ kết dính lý tưởng cho sushi, bento và chuỗi nhà hàng Nhật Bản tại Châu Âu và Trung Đông.',
      en: 'Plump short grains with high amylopectin content delivering ideal stickiness for sushi, bento, and Japanese dining chains across Europe and the Middle East.',
    },
    brokenRate: '≤ 3.0%',
    brokenNote: { vi: 'Tách màu 3 lần', en: 'Triple optical Sortex' },
    moisture: '14.0%',
    moistureNote: { vi: 'Chuẩn đóng túi chân không', en: 'Vacuum-pack moisture spec' },
    grainLength: '5.1 mm',
    grainLengthNote: { vi: 'Hạt tròn ngắn', en: 'Plump short grain' },
    purity: '99.0%',
    purityNote: { vi: 'Water-Polished', en: 'Water-Polished' },
    moq: '1 x 20ft FCL',
    formOptionValue: 'Japonica',
  },
  {
    id: 'whiterice',
    tabLabel: { vi: 'Gạo trắng', en: 'White Rice' },
    badge: 'Commercial Volume',
    origin: { vi: 'Mekong Delta Blend', en: 'Mekong Delta Blend' },
    originShort: 'Mekong Delta • Well-Milled',
    title: { vi: 'Gạo Trắng Hạt Dài 5% Tấm', en: 'Long-Grain White Rice 5% Broken' },
    shortName: { vi: 'Gạo trắng 5% tấm', en: 'White Rice 5% Broken' },
    description: {
      vi: 'Nguồn cung số lượng lớn cho đối tác phân phối quốc gia, bếp ăn công nghiệp và kênh bán buôn với tỷ lệ tấm linh hoạt (5%, 10%, 15%) và giá FOB cạnh tranh.',
      en: 'High-volume supply for national distributors, institutional catering, and wholesale channels with flexible broken ratios (5%, 10%, 15%) and competitive FOB pricing.',
    },
    brokenRate: '5% / 15%',
    brokenNote: { vi: 'Tùy chỉnh theo hợp đồng', en: 'Contract-customizable ratio' },
    moisture: '14.5%',
    moistureNote: { vi: 'Sấy tuần hoàn chuẩn xuất khẩu', en: 'Circulating-dried export spec' },
    grainLength: '6.4 mm',
    grainLengthNote: { vi: 'Hạt dài trắng đều', en: 'Even white long grain' },
    purity: '92.0%',
    purityNote: { vi: 'Well-milled Sortex', en: 'Well-milled Sortex' },
    moq: '2 x 20ft FCL',
    formOptionValue: 'Gạo trắng 5% tấm',
  },
];

export interface MaritimePort {
  id: string;
  label: string;
  cx: number;
  cy: number;
  labelX: number;
  labelY: number;
  transitDays: Record<Language, string>;
  routeNote: Record<Language, string>;
}

export const MARITIME_PORTS: MaritimePort[] = [
  {
    id: 'rotterdam',
    label: 'Rotterdam',
    cx: 395,
    cy: 70,
    labelX: 355,
    labelY: 60,
    transitDays: { vi: '26 – 29 ngày', en: '26 – 29 days' },
    routeNote: { vi: 'Tuyến EU chủ lực (EVFTA)', en: 'Primary EU Corridor (EVFTA)' },
  },
  {
    id: 'dubai',
    label: 'Dubai',
    cx: 495,
    cy: 125,
    labelX: 485,
    labelY: 114,
    transitDays: { vi: '14 – 16 ngày', en: '14 – 16 days' },
    routeNote: { vi: 'Cảng Jebel Ali • Trung Đông', en: 'Jebel Ali Port • Middle East' },
  },
  {
    id: 'west-africa',
    label: 'West Africa',
    cx: 380,
    cy: 155,
    labelX: 330,
    labelY: 172,
    transitDays: { vi: '32 – 36 ngày', en: '32 – 36 days' },
    routeNote: { vi: 'Dakar / Tema • Lô lớn', en: 'Dakar / Tema • Bulk FCL' },
  },
  {
    id: 'tokyo',
    label: 'Tokyo',
    cx: 675,
    cy: 95,
    labelX: 645,
    labelY: 84,
    transitDays: { vi: '7 – 9 ngày', en: '7 – 9 days' },
    routeNote: { vi: 'Tuyến Đông Á • Japonica', en: 'East Asia Express • Japonica' },
  },
  {
    id: 'los-angeles',
    label: 'Los Angeles',
    cx: 110,
    cy: 98,
    labelX: 72,
    labelY: 86,
    transitDays: { vi: '18 – 22 ngày', en: '18 – 22 days' },
    routeNote: { vi: 'Bờ Tây Hoa Kỳ • FDA', en: 'US West Coast • FDA Cleared' },
  },
];

export const COPY = {
  vi: {
    brandSub: 'Vietnam Rice Export',
    navCap: 'Năng lực',
    navVar: 'Giống gạo',
    navPack: 'Đóng gói',
    navContact: 'Liên hệ',
    ctaSample: 'Nhận mẫu thử',
    heroBadge: 'Đồng bằng sông Cửu Long • Tiêu chuẩn Xuất khẩu',
    heroTitle: 'Tinh hoa hạt gạo Việt vươn tầm chuỗi cung ứng toàn cầu',
    heroDesc:
      'Cung ứng trực tiếp từ vùng nguyên liệu liên kết chuẩn ISO 22000 với quy trình xay xát khép kín và vận chuyển quốc tế đúng hạn.',
    searchPlaceholder: 'Tìm nhanh giống gạo (ST25, Jasmine, Japonica...)',
    chipWhite: 'Gạo trắng',
    capEyebrow: 'Năng lực xuất khẩu',
    capTitle: 'Quy mô công nghiệp chuẩn hóa cho đối tác toàn cầu',
    capSub:
      'Hệ thống nhà máy tại Cần Thơ và Long An đảm bảo nguồn cung ổn định quanh năm với truy xuất nguồn gốc từng lô hàng.',
    bento1Label: 'Sản lượng xuất khẩu',
    bento1Val: 'Hơn 50.000',
    bento1Unit: 'tấn/năm',
    bento1Desc: 'Công suất xay xát, tách màu quang học và đóng gói tự động liên tục 24/7.',
    bento2Label: 'Mạng lưới thương mại',
    bento2Val: '40+',
    bento2Unit: 'quốc gia đối tác',
    bento2Desc: 'Xuất khẩu đều đặn sang EU, Hoa Kỳ, Nhật Bản, Trung Đông và Tây Phi.',
    bento3Val: 'Chứng nhận ISO 22000',
    bento3Desc: 'Đạt chuẩn HACCP, BRCGS, FDA Hoa Kỳ và kiểm nghiệm dư lượng EU MRLs.',
    bento4Label: 'Logistics hàng hải',
    bento4Title: 'Tuyến vận chuyển toàn cầu từ Cảng Cát Lái & Cái Mép',
    bento5Label: 'Vùng nguyên liệu',
    bento5Title: 'Canh tác lúa tôm & kiểm soát dư lượng từ đồng ruộng',
    bento5Desc:
      'Liên kết trực tiếp với hợp tác xã tại Sóc Trăng, An Giang và Đồng Tháp, đảm bảo độ thuần chủng hạt giống trên 98%.',
    prodEyebrow: 'Danh mục sản phẩm',
    prodTitle: 'Thông số kỹ thuật các giống gạo xuất khẩu chủ lực',
    downloadSpec: 'Tải xuống bảng thông số kỹ thuật (PDF)',
    specBroken: 'Tỷ lệ gạo tấm',
    specMoisture: 'Độ ẩm tối đa',
    specLength: 'Chiều dài hạt',
    specPurity: 'Độ thuần & Đánh bóng',
    packEyebrow: 'Giải pháp đóng gói',
    packTitle: 'Linh hoạt từ túi bán lẻ siêu thị đến bao container xuất khẩu',
    packSub:
      'Dây chuyền đóng gói tự động đáp ứng đa dạng quy cách từ 1kg đến 50kg và dịch vụ gia công thương hiệu riêng (Private Label OEM) trọn gói.',
    pack1Title: 'Túi bán lẻ 1kg',
    pack1Desc: 'Túi PA/PE hút chân không hoặc túi đứng có khóa zip, sẵn sàng lên kệ siêu thị quốc tế.',
    pack2Title: 'Bao PP 25kg',
    pack2Desc: 'Bao dệt PP cao cấp hoặc BOPP cán màng chống ẩm, tối ưu xếp dỡ container 20ft/40ft.',
    pack3Title: 'Bao Jumbo 50kg',
    pack3Desc: 'Bao tải trọng lớn chuyên dụng cho nhà nhập khẩu bán buôn, chế biến thực phẩm và dự trữ.',
    pack4Title: 'Private Label OEM',
    pack4Desc: 'Gia công đóng gói theo thương hiệu riêng, hỗ trợ thiết kế nhãn mác đa ngôn ngữ và mã vạch GS1.',
    footerDesc:
      'Đối tác xuất khẩu lúa gạo chiến lược từ Đồng bằng sông Cửu Long, cam kết chất lượng đồng nhất và giao hàng đúng lịch tàu.',
    officeTitle: 'Văn phòng đại diện',
    portTitle: 'Khoảng cách đến cảng biển',
    formTitle: 'Yêu cầu mẫu thử & Báo giá xuất khẩu',
    formSub: 'Nhận mẫu gạo 1kg miễn phí qua DHL/FedEx và bảng giá FOB/CIF mới nhất.',
    fieldCompany: 'Tên công ty',
    fieldEmail: 'Email doanh nghiệp',
    fieldVariety: 'Giống gạo quan tâm',
    fieldPort: 'Cảng đến (Port of Destination)',
    formSubmit: 'Gửi yêu cầu mẫu thử',
    formSuccess: 'Đã ghi nhận yêu cầu. Đội ngũ xuất khẩu sẽ liên hệ trong 24 giờ.',
    // Capabilities page
    capPageEyebrow: 'Năng lực sản xuất & Chất lượng',
    capPageTitle: 'Chuỗi giá trị khép kín từ cánh đồng phù sa đến cảng biển quốc tế',
    capPageDesc:
      'Hai tổ hợp nhà máy tại Cần Thơ và Long An vận hành dây chuyền tách màu quang học Bühler, đảm bảo công suất 50.000+ tấn/năm và tuân thủ nghiêm ngặt tiêu chuẩn dư lượng EU MRLs.',
    processEyebrow: 'Quy trình kiểm soát',
    processTitle: '4 bước chuẩn hóa chất lượng cho từng lô hàng xuất khẩu',
    stepPrefix: 'Bước',
    certEyebrow: 'Chứng nhận quốc tế',
    certTitle: 'Đáp ứng hàng rào kỹ thuật tại hơn 40 quốc gia',
    capFooterCtaTitle: 'Tải hồ sơ năng lực & Chứng nhận',
    capFooterCtaDesc:
      'Cần bản sao chứng chỉ ISO 22000, BRCGS hoặc đặt lịch kiểm tra nhà máy trực tuyến? Đội ngũ xuất khẩu sẵn sàng hỗ trợ trong 24 giờ.',
    capFooterCtaBtn: 'Yêu cầu hồ sơ & mẫu thử',
    // Varieties page
    varPageEyebrow: 'Danh mục giống gạo xuất khẩu',
    varPageTitle: 'Bảng đối chiếu thông số kỹ thuật chuẩn xuất khẩu',
    varPageDesc:
      'So sánh trực quan tỷ lệ gạo tấm, độ ẩm, chiều dài hạt và tiêu chuẩn đánh bóng của 4 dòng gạo chủ lực để lựa chọn đúng phân khúc thị trường nhập khẩu.',
    matrixTitle: 'Thông số phòng thí nghiệm (Lab Spec Matrix)',
    downloadAllSpec: 'Tải trọn bộ Spec Sheet (PDF)',
    thVariety: 'Giống gạo',
    thBroken: 'Tỷ lệ tấm',
    thMoisture: 'Độ ẩm tối đa',
    thLength: 'Chiều dài hạt',
    thPurity: 'Độ thuần',
    thMoq: 'MOQ',
    varFooterCtaTitle: 'Đặt mẫu gạo đối chứng 1kg',
    varFooterCtaDesc:
      'Chọn tối đa 3 giống gạo để nhận bộ mẫu thử kiểm định trực tiếp qua DHL/FedEx cùng bảng báo giá FOB/CIF.',
    varFooterCtaBtn: 'Đăng ký nhận mẫu thử',
    // Packaging page
    packPageEyebrow: 'Đóng gói & Gia công OEM',
    packPageTitle: 'Bao bì chuẩn xuất khẩu & Dịch vụ Private Label trọn gói',
    packPageDesc:
      'Đáp ứng đầy đủ quy cách từ túi bán lẻ 1kg hút chân không đến bao PP 25kg, bao jumbo 50kg và gia công thương hiệu riêng cho chuỗi siêu thị quốc tế.',
    loadingEyebrow: 'Định mức xếp container',
    loadingTitle: 'Tối ưu tải trọng 20ft FCL & 40ft FCL',
    packFooterCtaTitle: 'Tư vấn gia công thương hiệu riêng',
    packFooterCtaDesc:
      'Gửi quy cách bao bì mong muốn để nhận mockup thiết kế và báo giá OEM chi tiết trong 24 giờ.',
    packFooterCtaBtn: 'Yêu cầu báo giá OEM',
    // Request Sample page
    rfqPageEyebrow: 'Kết nối giao thương B2B',
    rfqPageTitle: 'Đăng ký nhận bộ mẫu gạo 1kg & Báo giá xuất khẩu',
    rfqPageDesc:
      'Gửi thông tin lô hàng dự kiến để nhận báo giá FOB Cảng Cát Lái / Cái Mép hoặc CIF đến cảng đích kèm bộ mẫu đối chứng qua chuyển phát nhanh quốc tế.',
    rfqFormTitle: 'Thông tin yêu cầu báo giá (RFQ)',
    rfqFormSub: 'Phản hồi chính thức trong vòng 24 giờ làm việc.',
    rfqCompany: 'Tên công ty nhập khẩu',
    rfqEmail: 'Email công việc',
    rfqVariety: 'Giống gạo chính',
    rfqIncoterm: 'Điều kiện giao hàng (Incoterms)',
    rfqPackaging: 'Quy cách đóng gói',
    rfqPortVolume: 'Cảng đến & Sản lượng dự kiến',
    rfqSubmitBtn: 'Gửi yêu cầu báo giá',
    rfqSuccessPrefix: 'Đã tiếp nhận yêu cầu mẫu thử & báo giá. Mã hồ sơ:',
    docsBadge: 'Bộ chứng từ xuất khẩu',
    docsTitle: 'Hồ sơ thông quan đầy đủ cho mọi thị trường',
    recentRfqTitle: 'Hồ sơ RFQ đã gửi gần đây',
  },
  en: {
    brandSub: 'Vietnam Rice Export',
    navCap: 'Capabilities',
    navVar: 'Varieties',
    navPack: 'Packaging',
    navContact: 'Contact',
    ctaSample: 'Get Sample',
    heroBadge: 'Mekong Delta Origin • Export Grade',
    heroTitle: 'Refined Vietnamese Rice for Global Supply Chains',
    heroDesc:
      'Direct sourcing from ISO 22000 certified Mekong Delta farms with optical Sortex milling and punctual maritime logistics.',
    searchPlaceholder: 'Quick search varieties (ST25, Jasmine, Japonica...)',
    chipWhite: 'White Rice',
    capEyebrow: 'Export Capabilities',
    capTitle: 'Industrial scale built for international buyers',
    capSub:
      'Milling complexes in Can Tho and Long An guarantee year-round supply stability and lot-level traceability.',
    bento1Label: 'Annual Capacity',
    bento1Val: '50,000+',
    bento1Unit: 'metric tons/year',
    bento1Desc: 'Continuous 24/7 milling, optical color sorting, and automated packing lines.',
    bento2Label: 'Global Reach',
    bento2Val: '40+',
    bento2Unit: 'export countries',
    bento2Desc: 'Regular container shipments to the EU, USA, Japan, Middle East, and West Africa.',
    bento3Val: 'ISO 22000 Certified',
    bento3Desc: 'Compliant with HACCP, BRCGS, US FDA registration, and EU MRLs residue testing.',
    bento4Label: 'Maritime Logistics',
    bento4Title: 'Global Shipping Routes from Cat Lai & Cai Mep Ports',
    bento5Label: 'Raw Material Region',
    bento5Title: 'Rice-shrimp rotation & field-level residue control',
    bento5Desc:
      'Direct contract farming with cooperatives in Soc Trang, An Giang, and Dong Thap ensuring >98% varietal purity.',
    prodEyebrow: 'Product Catalog',
    prodTitle: 'Technical specifications for core export varieties',
    downloadSpec: 'Download Spec Sheet (PDF)',
    specBroken: 'Broken Rate',
    specMoisture: 'Max Moisture',
    specLength: 'Grain Length',
    specPurity: 'Purity & Polish',
    packEyebrow: 'Packaging Options',
    packTitle: 'Flexible formats from retail shelves to bulk containers',
    packSub:
      'Automated packing lines supporting 1kg retail pouches to 50kg jumbo bags, plus turnkey Private Label OEM manufacturing.',
    pack1Title: '1kg Retail Pouch',
    pack1Desc: 'Vacuum-sealed PA/PE pouches or stand-up zipper bags ready for international supermarkets.',
    pack2Title: '25kg PP Woven Bag',
    pack2Desc: 'Heavy-duty PP woven or moisture-barrier laminated BOPP bags optimized for 20ft/40ft FCL.',
    pack3Title: '50kg Jumbo Bag',
    pack3Desc: 'High-capacity sacks built for national wholesale importers, food processors, and reserves.',
    pack4Title: 'Private Label OEM',
    pack4Desc: 'Custom brand packaging with multilingual regulatory labeling and GS1 barcode support.',
    footerDesc:
      'Strategic Mekong Delta rice export partner committed to consistent grading and on-schedule vessel loading.',
    officeTitle: 'Representative Offices',
    portTitle: 'Distance to Seaports',
    formTitle: 'Request Sample & Export Quote',
    formSub: 'Receive free 1kg counter-samples via DHL/FedEx and latest FOB/CIF pricing.',
    fieldCompany: 'Company Name',
    fieldEmail: 'Business Email',
    fieldVariety: 'Rice Variety',
    fieldPort: 'Port of Destination',
    formSubmit: 'Request Free Sample',
    formSuccess: 'Request logged. Our export desk will respond within 24 hours.',
    // Capabilities page
    capPageEyebrow: 'Production & Quality Assurance',
    capPageTitle: 'Closed-loop supply chain from alluvial paddies to international seaports',
    capPageDesc:
      'Two integrated milling complexes in Can Tho and Long An operate Bühler optical sorting lines with 50,000+ MT annual capacity and strict EU MRLs compliance.',
    processEyebrow: 'Quality Control Process',
    processTitle: '4 standardized quality checkpoints for every export lot',
    stepPrefix: 'Step',
    certEyebrow: 'International Certifications',
    certTitle: 'Meeting technical import barriers across 40+ countries',
    capFooterCtaTitle: 'Download Capability Profile & Certificates',
    capFooterCtaDesc:
      'Need copies of ISO 22000, BRCGS certificates or a live virtual mill audit? Our export team responds within 24 hours.',
    capFooterCtaBtn: 'Request Profile & Samples',
    // Varieties page
    varPageEyebrow: 'Export Rice Catalog',
    varPageTitle: 'Export-grade technical specification comparison matrix',
    varPageDesc:
      'Compare broken rate, max moisture, grain length, and polishing standards across our 4 flagship varieties to match your target import segment.',
    matrixTitle: 'Laboratory Specification Matrix',
    downloadAllSpec: 'Download Full Spec Sheet (PDF)',
    thVariety: 'Variety',
    thBroken: 'Broken Rate',
    thMoisture: 'Max Moisture',
    thLength: 'Grain Length',
    thPurity: 'Purity',
    thMoq: 'MOQ',
    varFooterCtaTitle: 'Order 1kg Counter-Sample Kit',
    varFooterCtaDesc:
      'Select up to 3 rice varieties for courier dispatch via DHL/FedEx alongside tailored FOB/CIF quotations.',
    varFooterCtaBtn: 'Request Sample Kit',
    // Packaging page
    packPageEyebrow: 'Packaging & OEM Services',
    packPageTitle: 'Export-standard packaging & turnkey Private Label OEM',
    packPageDesc:
      'Full format coverage from 1kg vacuum retail pouches to 25kg PP woven bags, 50kg jumbo sacks, and custom private label production for global grocers.',
    loadingEyebrow: 'Container Loading Specs',
    loadingTitle: 'Optimized payload for 20ft FCL & 40ft FCL',
    packFooterCtaTitle: 'Private Label OEM Consultation',
    packFooterCtaDesc:
      'Share your target bag dimensions and artwork brief to receive a 3D mockup and OEM quote within 24 hours.',
    packFooterCtaBtn: 'Request OEM Quote',
    // Request Sample page
    rfqPageEyebrow: 'B2B Trade Desk',
    rfqPageTitle: 'Request 1kg Rice Samples & Export Quotation',
    rfqPageDesc:
      'Submit your shipment requirements to receive FOB Cat Lai / Cai Mep or CIF destination port pricing along with couriered counter-samples.',
    rfqFormTitle: 'Request for Quotation (RFQ)',
    rfqFormSub: 'Official commercial response within 24 business hours.',
    rfqCompany: 'Importer Company Name',
    rfqEmail: 'Work Email',
    rfqVariety: 'Primary Rice Variety',
    rfqIncoterm: 'Delivery Terms (Incoterms)',
    rfqPackaging: 'Packaging Specification',
    rfqPortVolume: 'Destination Port & Est. Volume',
    rfqSubmitBtn: 'Submit Quote Request',
    rfqSuccessPrefix: 'Sample & quote request received. Reference ID:',
    docsBadge: 'Export Documentation',
    docsTitle: 'Complete customs clearance dossier for every market',
    recentRfqTitle: 'Recently Submitted RFQs',
  },
} as const;

export const CAPABILITY_STEPS = [
  {
    step: 1,
    icon: 'agriculture',
    highlight: false,
    title: { vi: 'Vùng nguyên liệu 12.500 ha', en: '12,500 ha Contract Farming' },
    desc: {
      vi: 'Bao tiêu trực tiếp lúa tươi từ hợp tác xã đạt chuẩn VietGAP tại Sóc Trăng, An Giang và Đồng Tháp.',
      en: 'Direct paddy procurement from VietGAP-certified cooperatives across Soc Trang, An Giang, and Dong Thap.',
    },
  },
  {
    step: 2,
    icon: 'thermostat',
    highlight: false,
    title: { vi: 'Sấy tuần hoàn giữ hương', en: 'Aroma-Preserving Drying' },
    desc: {
      vi: 'Kiểm soát nhiệt độ thấp giúp ổn định độ ẩm ở mức 14.0% – 14.5%, giữ trọn hương thơm tự nhiên.',
      en: 'Low-temperature circulating drying stabilizes moisture at 14.0% – 14.5% while preserving natural aroma.',
    },
  },
  {
    step: 3,
    icon: 'precision_manufacturing',
    highlight: false,
    title: { vi: 'Tách màu quang học 3 lần', en: 'Triple Optical Color Sorting' },
    desc: {
      vi: 'Loại bỏ hạt vàng, hạt bạc bụng và tạp chất bằng cảm biến laser độ chính xác 99.9%.',
      en: 'Eliminates yellow, chalky grains and foreign matter using high-speed laser sensors at 99.9% accuracy.',
    },
  },
  {
    step: 4,
    icon: 'fact_check',
    highlight: true,
    title: { vi: 'Giám định SGS tại cảng', en: 'SGS Port Inspection' },
    desc: {
      vi: 'Mỗi lô hàng đều được cấp chứng thư trọng lượng, chất lượng và kiểm dịch thực vật độc lập.',
      en: 'Every shipment receives independent weight, quality, and phytosanitary certification before vessel departure.',
    },
  },
];

export const CERTIFICATIONS = [
  {
    tag: { vi: 'An toàn thực phẩm', en: 'Food Safety' },
    icon: 'verified',
    title: 'ISO 22000:2018 & HACCP',
    desc: {
      vi: 'Hệ thống quản lý an toàn thực phẩm toàn diện, đánh giá định kỳ hàng năm bởi tổ chức SGS Thụy Sĩ.',
      en: 'Comprehensive food safety management system audited annually by SGS Switzerland.',
    },
  },
  {
    tag: { vi: 'Thị trường EU & Hoa Kỳ', en: 'EU & US Markets' },
    icon: 'shield',
    title: 'BRCGS & US FDA',
    desc: {
      vi: 'Đủ điều kiện thông quan trực tiếp vào hệ thống siêu thị Châu Âu và Hoa Kỳ với mã số FDA hợp lệ.',
      en: 'Qualified for direct supermarket distribution across Europe and the United States with active FDA registration.',
    },
  },
  {
    tag: { vi: 'Nông nghiệp bền vững', en: 'Sustainable Sourcing' },
    icon: 'eco',
    title: 'VietGAP & Halal',
    desc: {
      vi: 'Kiểm soát dư lượng thuốc bảo vệ thực vật dưới ngưỡng EU MRLs và chứng nhận Halal cho Trung Đông.',
      en: 'Strict pesticide residue screening below EU MRLs limits plus Halal certification for Middle East markets.',
    },
  },
];

export const PACKAGING_LOADING = [
  {
    title: { vi: 'Túi bán lẻ 1kg', en: '1kg Retail Pouch' },
    tag: 'PA/PE',
    metric: '22 MT',
    note: {
      vi: 'Đóng thùng carton 10x1kg / container 20ft',
      en: '10x1kg master cartons / 20ft FCL',
    },
    highlight: false,
  },
  {
    title: { vi: 'Bao PP 25kg', en: '25kg PP Woven Bag' },
    tag: 'BOPP',
    metric: '25 MT',
    note: {
      vi: '1.000 bao / container 20ft chuẩn xếp tay',
      en: '1,000 bags / 20ft FCL hand-stowed',
    },
    highlight: false,
  },
  {
    title: { vi: 'Bao Jumbo 50kg', en: '50kg Jumbo Bag' },
    tag: 'PP Woven',
    metric: '26 MT',
    note: {
      vi: '520 bao / container 20ft hoặc 27 MT / 40ft',
      en: '520 bags / 20ft FCL or 27 MT / 40ft FCL',
    },
    highlight: false,
  },
  {
    title: { vi: 'Private Label OEM', en: 'Private Label OEM' },
    tag: 'Custom',
    metric: { vi: '14 ngày', en: '14 days' },
    note: {
      vi: 'Thời gian hoàn thiện in ấn & đóng gói lô đầu',
      en: 'First-lot plate printing & packing lead time',
    },
    highlight: true,
  },
];

export function downloadSpecSheet(variety?: RiceVarietySpec, lang: Language = 'vi') {
  const list = variety ? [variety] : RICE_VARIETIES;
  const title = variety
    ? `Mekong Grain — ${variety.shortName[lang]} Technical Specification`
    : 'Mekong Grain — Export Rice Laboratory Specification Matrix';

  const rowsHtml = list
    .map(
      (v) => `
      <tr>
        <td><strong>${v.shortName[lang]}</strong><br/><small>${v.originShort}</small></td>
        <td>${v.brokenRate}</td>
        <td>${v.moisture}</td>
        <td>${v.grainLength}</td>
        <td>${v.purity} (${v.purityNote[lang]})</td>
        <td>${v.moq}</td>
      </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Inter", sans-serif; color: #161D19; margin: 40px; line-height: 1.5; }
    .header { border-bottom: 3px solid #1B4332; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-end; }
    .brand { font-size: 22px; font-weight: 800; color: #1B4332; }
    .meta { font-size: 12px; color: #414844; }
    h1 { font-size: 20px; margin: 0 0 12px; color: #1B4332; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    th, td { border: 1px solid #DDE4DE; padding: 12px; text-align: left; font-size: 13px; }
    th { background: #F4F6F5; font-weight: 600; text-transform: uppercase; font-size: 11px; letter-spacing: 0.4px; }
    .footer { margin-top: 32px; font-size: 12px; color: #414844; border-top: 1px solid #DDE4DE; padding-top: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">MEKONG GRAIN — VIETNAM RICE EXPORT</div>
      <div class="meta">ISO 22000:2018 · HACCP · BRCGS · US FDA · VietGAP</div>
    </div>
    <div class="meta">Export Desk: Saigon Centre, HCMC · Can Tho Mill</div>
  </div>
  <h1>${title}</h1>
  <table>
    <thead>
      <tr>
        <th>${lang === 'vi' ? 'Giống gạo' : 'Variety'}</th>
        <th>${lang === 'vi' ? 'Tỷ lệ tấm' : 'Broken Rate'}</th>
        <th>${lang === 'vi' ? 'Độ ẩm tối đa' : 'Max Moisture'}</th>
        <th>${lang === 'vi' ? 'Chiều dài hạt' : 'Grain Length'}</th>
        <th>${lang === 'vi' ? 'Độ thuần & Đánh bóng' : 'Purity & Polish'}</th>
        <th>MOQ</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <div class="footer">
    ${lang === 'vi' ? 'Chứng từ đi kèm mỗi lô: B/L, Commercial Invoice, C/O (Form E, EUR.1, EVFTA), Phytosanitary, Fumigation, SGS Certificate.' : 'Included shipment dossier: B/L, Commercial Invoice, C/O (Form E, EUR.1, EVFTA), Phytosanitary, Fumigation, SGS Certificate.'}
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = variety
    ? `mekong-grain-${variety.id}-spec-sheet.html`
    : 'mekong-grain-export-spec-matrix.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
