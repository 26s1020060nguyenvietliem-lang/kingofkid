export type ProductCategory = 'Tất Cả' | 'Áo' | 'Áo Khoác' | 'Quần' | 'Đầm & Váy';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Tất Cả'>;
  price: number;
  image: string;
  imageAlt: string;
  tag?: string;
  material: string;
  gsm: string;
  description: string;
  fitNote: string;
  careNote: string;
  colors: ProductColor[];
  sizes: string[];
  measurements: {
    size: string;
    chest: string;
    length: string;
    shoulder: string;
  }[];
}

export const FREE_SHIPPING_THRESHOLD = 2000000;
export const STANDARD_SHIPPING_FEE = 35000;

export const CATEGORIES: ProductCategory[] = [
  'Tất Cả',
  'Áo',
  'Áo Khoác',
  'Quần',
  'Đầm & Váy',
];

export const HERO_IMAGE = '/src/assets/images/hero_minimalist_fashion_1796350948684.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'ao-so-mi-lanh-tu-nhien',
    name: 'Áo Sơ Mi Lanh Dáng Rộng',
    category: 'Áo',
    price: 1450000,
    image: '/src/assets/images/product_linen_shirt_1796350949107.jpg',
    imageAlt: 'Áo sơ mi lanh hữu cơ màu trắng ngà dáng rộng tối giản',
    tag: 'Bán chạy',
    material: '100% Vải Lanh Hữu Cơ',
    gsm: '175 GSM',
    description:
      'Cắt may trên nền vải lanh Bỉ dệt thưa thoáng khí, đường may cuốn sườn phẳng mịn và khuy vỏ trai tự nhiên mang lại cảm giác nhẹ bẫng suốt cả ngày.',
    fitNote: 'Phom dáng suông vừa (Relaxed Fit), vai hạ nhẹ tự nhiên.',
    careNote: 'Giặt tay nước lạnh hoặc giặt máy chế độ nhẹ, phơi trong bóng râm.',
    colors: [
      { name: 'Trắng Ngà', hex: '#F3EFE6' },
      { name: 'Cát Sáng', hex: '#D6CCB9' },
      { name: 'Than Đá', hex: '#2F2E2C' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    measurements: [
      { size: 'S', chest: '108 cm', length: '71 cm', shoulder: '46 cm' },
      { size: 'M', chest: '112 cm', length: '73 cm', shoulder: '48 cm' },
      { size: 'L', chest: '116 cm', length: '75 cm', shoulder: '50 cm' },
      { size: 'XL', chest: '122 cm', length: '77 cm', shoulder: '52 cm' },
    ],
  },
  {
    id: 'ao-blazer-len-merino',
    name: 'Áo Blazer Len Merino Dáng Suông',
    category: 'Áo Khoác',
    price: 3890000,
    image: '/src/assets/images/product_wool_blazer_1796350949929.jpg',
    imageAlt: 'Áo blazer một hàng khuy chất liệu len merino màu xám than',
    tag: 'Phiên bản giới hạn',
    material: '95% Len Merino, 5% Cashmere',
    gsm: '310 GSM',
    description:
      'Cấu trúc vai mềm không đệm dày kết hợp ve áo cắt sắc gọn tạo đường nét kiến trúc thanh thoát. Lớp lót lụa cupro thoáng mát giúp cử động linh hoạt.',
    fitNote: 'Phom dáng boxy hiện đại, chiều dài qua hông.',
    careNote: 'Chỉ giặt khô chuyên nghiệp, treo trên móc gỗ bản rộng.',
    colors: [
      { name: 'Xám Than', hex: '#3B3B3A' },
      { name: 'Nâu Tro', hex: '#635A50' },
      { name: 'Đen Tuyền', hex: '#181817' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    measurements: [
      { size: 'S', chest: '104 cm', length: '73 cm', shoulder: '45 cm' },
      { size: 'M', chest: '108 cm', length: '75 cm', shoulder: '47 cm' },
      { size: 'L', chest: '114 cm', length: '77 cm', shoulder: '49 cm' },
      { size: 'XL', chest: '118 cm', length: '79 cm', shoulder: '51 cm' },
    ],
  },
  {
    id: 'quan-tay-xep-ly-ong-rong',
    name: 'Quần Tây Xếp Ly Ống Rộng',
    category: 'Quần',
    price: 1850000,
    image: '/src/assets/images/product_pleated_trousers_1796350950246.jpg',
    imageAlt: 'Quần tây xếp ly đôi ống rộng vải cotton twill màu nâu đá',
    material: '100% Cotton Twill Chải Kỹ',
    gsm: '260 GSM',
    description:
      'Hai đường ly sâu phía trước tạo độ rủ thẳng đứng từ cạp cao xuống gấu quần. Vải twill dệt chéo dày dặn giữ phom tốt nhưng vẫn mềm mại khi di chuyển.',
    fitNote: 'Cạp vừa đến cao, ống rộng thẳng đứng.',
    careNote: 'Giặt máy 30°C mặt trái, ủi hơi nước ở nhiệt độ trung bình.',
    colors: [
      { name: 'Nâu Đá', hex: '#9A8C7A' },
      { name: 'Be Nhạt', hex: '#D8CFC2' },
      { name: 'Đen Mực', hex: '#1F1E1D' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    measurements: [
      { size: 'S', chest: '72 cm (Eo)', length: '101 cm', shoulder: '26 cm (Ống)' },
      { size: 'M', chest: '76 cm (Eo)', length: '103 cm', shoulder: '27 cm (Ống)' },
      { size: 'L', chest: '80 cm (Eo)', length: '105 cm', shoulder: '28 cm (Ống)' },
      { size: 'XL', chest: '86 cm (Eo)', length: '106 cm', shoulder: '29 cm (Ống)' },
    ],
  },
  {
    id: 'ao-mang-to-gabardine',
    name: 'Áo Măng Tô Gabardine Thắt Đai',
    category: 'Áo Khoác',
    price: 4490000,
    image: '/src/assets/images/product_cotton_trench_1796350949930.jpg',
    imageAlt: 'Áo măng tô cotton gabardine màu cát thắt đai eo tối giản',
    tag: 'Thiết kế biểu tượng',
    material: '100% Cotton Gabardine',
    gsm: '290 GSM',
    description:
      'Dệt mật độ cao có khả năng trượt nước nhẹ tự nhiên. Thiết kế tay raglan thoải mái khi mặc nhiều lớp cùng chi tiết đai eo và đai cổ tay tinh giản.',
    fitNote: 'Phom rộng tiêu chuẩn (Oversized Trench), dài qua gối.',
    careNote: 'Giặt khô nhẹ nhàng hoặc lau sạch vết bẩn bằng khăn ẩm.',
    colors: [
      { name: 'Be Cát', hex: '#CFC2AC' },
      { name: 'Ô Liu Trầm', hex: '#5D5D4E' },
    ],
    sizes: ['S', 'M', 'L'],
    measurements: [
      { size: 'S', chest: '114 cm', length: '114 cm', shoulder: 'Raglan' },
      { size: 'M', chest: '118 cm', length: '117 cm', shoulder: 'Raglan' },
      { size: 'L', chest: '124 cm', length: '120 cm', shoulder: 'Raglan' },
    ],
  },
  {
    id: 'dam-lua-tho-chu-a',
    name: 'Đầm Lụa Thô Dáng Chữ A',
    category: 'Đầm & Váy',
    price: 2650000,
    image: '/src/assets/images/product_silk_midi_dress_1796350951711.jpg',
    imageAlt: 'Đầm midi không tay dáng chữ A bằng lụa thô màu đen mờ',
    material: '100% Lụa Tơ Tằm Thô',
    gsm: '140 GSM',
    description:
      'Bề mặt lụa thô dệt xước nhẹ mang ánh mờ tinh tế thay vì độ bóng gắt. Đường cắt chữ A liền mảnh rủ tự nhiên theo chuyển động cơ thể, khóa kéo giấu kín sau lưng.',
    fitNote: 'Ôm nhẹ phần thân trên, xòe chữ A thanh lịch qua bắp chân.',
    careNote: 'Giặt tay nước mát với dung dịch dịu nhẹ, không vắt xoắn.',
    colors: [
      { name: 'Đen Mờ', hex: '#1C1C1B' },
      { name: 'Trắng Sứ', hex: '#ECE8DF' },
    ],
    sizes: ['S', 'M', 'L'],
    measurements: [
      { size: 'S', chest: '88 cm', length: '118 cm', shoulder: '35 cm' },
      { size: 'M', chest: '92 cm', length: '120 cm', shoulder: '36 cm' },
      { size: 'L', chest: '96 cm', length: '122 cm', shoulder: '37 cm' },
    ],
  },
  {
    id: 'bo-phoi-toi-gian-gallery',
    name: 'Bộ Phối Lanh & Len Kiến Trúc',
    category: 'Áo Khoác',
    price: 4950000,
    image: '/src/assets/images/hero_minimalist_fashion_1796350948684.jpg',
    imageAlt: 'Bộ phối áo khoác lanh dáng dài và quần âu len tối giản trong không gian bê tông',
    tag: 'Bộ sưu tập Thu Đông',
    material: 'Vải Lanh Dày & Len Pha',
    gsm: '280 GSM',
    description:
      'Set trang phục đồng bộ gồm áo khoác dáng dài vải lanh dày dặn và quần âu ống đứng sắc nét, cân bằng hoàn hảo giữa sự thoải mái và tính chỉnh chu.',
    fitNote: 'Phom unisex cân đối, dễ phối tách lẻ từng món.',
    careNote: 'Giặt khô hoặc giặt hấp nhẹ để giữ nếp ly và độ đứng phom.',
    colors: [
      { name: 'Lanh Tự Nhiên', hex: '#C8BEAD' },
      { name: 'Xám Đá', hex: '#4B4B49' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    measurements: [
      { size: 'S', chest: '108 cm', length: '108 cm', shoulder: '46 cm' },
      { size: 'M', chest: '112 cm', length: '111 cm', shoulder: '48 cm' },
      { size: 'L', chest: '116 cm', length: '114 cm', shoulder: '50 cm' },
      { size: 'XL', chest: '120 cm', length: '116 cm', shoulder: '52 cm' },
    ],
  },
];

export const MATERIAL_PILLARS = [
  {
    index: '01',
    title: 'Vải Lanh Hữu Cơ Sợi Dài',
    spec: '175 GSM · Thấm hút & thoáng khí tự nhiên',
    detail:
      'Thu hoạch từ vùng đất canh tác không hóa chất, sợi lanh được xử lý làm mềm bằng enzyme sinh học để giữ nguyên độ xốp mộc mạc mà không gây thô ráp.',
  },
  {
    index: '02',
    title: 'Len Merino Siêu Mảnh',
    spec: '310 GSM · Điều hòa thân nhiệt 4 mùa',
    detail:
      'Sợi len đường kính 18.5 micron kết hợp 5% cashmere giúp bề mặt vải mịn màng, chống nhăn tự nhiên và giữ phom dáng kiến trúc qua nhiều năm sử dụng.',
  },
  {
    index: '03',
    title: 'Lụa Tơ Tằm & Cotton Twill',
    spec: '140–260 GSM · Nhuộm sắc tố khoáng tự nhiên',
    detail:
      'Màu sắc được nhuộm từ bảng màu khoáng chất trung tính không phai, dễ dàng kết hợp mọi món đồ trong tủ quần áo tối giản mà không chạy theo xu hướng ngắn hạn.',
  },
];

export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}
