export interface ServiceGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  suitableFor: string;
  included: string[];
  excluded: string[];
}

export interface ServicePackage {
  id: string;
  name: string;
  priceLabel: string;
  priceUnit: string;
  turnaround: string;
  bestFor: string;
  features: string[];
  highlight?: boolean;
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'tu-van-du-toan',
    index: '01',
    title: 'Tư vấn & khảo sát hiện trạng',
    summary: 'Khảo sát nhu cầu sử dụng, đánh giá kỹ thuật mặt bằng, sắp xếp công năng và cân đối ngân sách trước khi xuống tiền.',
    deliverables: [
      'Biên bản đánh giá hiện trạng điện, nước, thấm dột và giới hạn cải tạo',
      'Sơ đồ phân khu công năng phù hợp cho nhà phố, biệt thự hoặc công trình dịch vụ',
      'Định hướng tổng mức đầu tư an toàn theo quy mô thực tế',
    ],
    suitableFor: 'Chủ đầu tư đang chuẩn bị xây mới, cải tạo hoặc cân nhắc mặt bằng triển khai.',
    included: ['Đo đạc thực tế bằng thước laser', 'Kiểm tra danh mục hiện hữu giữ lại', 'Báo cáo rủi ro kỹ thuật ẩn'],
    excluded: ['Phí xin phép xây dựng đặc thù ngoài phạm vi gói cơ bản', 'Chi phí thuê mặt bằng'],
  },
  {
    id: 'thiet-ke-kien-truc',
    index: '02',
    title: 'Thiết kế kiến trúc công trình',
    summary: 'Thiết kế phối cảnh 3D mặt tiền, mặt bằng công năng 2D tối ưu thông thoáng và bộ hồ sơ kỹ thuật kiến trúc – kết cấu – MEP.',
    deliverables: [
      'Mặt bằng bố trí 2D tối ưu công năng, thông gió và chiếu sáng tự nhiên',
      'Phối cảnh 3D mặt tiền & nội thất dùng vật liệu thật dễ tìm mua',
      'Hồ sơ kỹ thuật Revit/BIM: kiến trúc, kết cấu, điện và cấp thoát nước',
    ],
    suitableFor: 'Công trình cần hồ sơ xin phép xây dựng và bản vẽ chi tiết chuẩn xác để thi công.',
    included: ['Chỉnh sửa phương án 2D & 3D theo thống nhất', 'Chỉ định mã vật liệu cụ thể', 'Hồ sơ bản vẽ in & file PDF'],
    excluded: ['Thiết kế bộ nhận diện thương hiệu (Logo/bao bì)'],
  },
  {
    id: 'thi-cong-cong-trinh',
    index: '03',
    title: 'Thi công kiến trúc & hoàn thiện',
    summary: 'Quản lý thi công phần thô, hệ thống điện nước (MEP), trần sàn, sơn bả và mặt tiền đúng tiến độ cam kết theo hợp đồng.',
    deliverables: [
      'Bảng tiến độ chi tiết từng giai đoạn (cập nhật trực tiếp qua Zalo)',
      'Nghiệm thu từng khâu (điện nước âm tường, chống thấm, hoàn thiện)',
      'Bảo hành kết cấu và hệ thống điện nước 12 tháng bằng văn bản',
    ],
    suitableFor: 'Công trình nhà phố, biệt thự hoặc mặt bằng dịch vụ cần thi công trọn vẹn hoặc cải tạo.',
    included: ['Nhân công & vật tư hoàn thiện theo hợp đồng', 'Che chắn, dọn dẹp & vệ sinh bàn giao', 'Giám sát kỹ thuật tại công trình'],
    excluded: ['Thiết bị điện tử, máy móc vận hành chuyên dụng'],
  },
  {
    id: 'noi-that-cong-trinh',
    index: '04',
    title: 'Thiết kế & thi công nội thất',
    summary: 'Sản xuất trực tiếp tại xưởng các hạng mục tủ bếp, giường tủ, quầy pha chế, kệ trưng bày và nội thất may đo theo kích thước.',
    deliverables: [
      'Hệ tủ kệ sản xuất chính xác theo kích thước thực tế sau hoàn thiện thô',
      'Lựa chọn cốt gỗ (MDF lõi xanh chống ẩm, Plywood, thép sơn tĩnh điện) đúng ngân sách',
      'Hoàn thiện sắc nét cạnh dán chỉ và phụ kiện bản lề giảm chấn bền bỉ',
    ],
    suitableFor: 'Công trình đã xong phần thô/xây dựng, cần hoàn thiện nội thất đồng bộ công năng.',
    included: ['Đo kích thước thực tế tại công trình', 'Vận chuyển & lắp đặt hoàn chỉnh', 'Bảo hành kết cấu gỗ 12 tháng'],
    excluded: ['Đồ trang trí rời nhỏ không nằm trong danh mục đặt đóng'],
  },
  {
    id: 'tron-goi-chia-khoa-trao-tay',
    index: '05',
    title: 'Thiết kế – Thi công trọn gói',
    summary: 'Phối hợp xuyên suốt một đầu mối từ khảo sát – thiết kế – xin phép – sản xuất xưởng – thi công hoàn thiện đến ngày bàn giao.',
    deliverables: [
      'Một đầu mối KTS & kỹ sư chịu trách nhiệm đồng bộ từ bản vẽ đến công trình thật',
      'Chính sách ưu đãi phí thiết kế khi ký tiếp hợp đồng thi công trọn gói',
      'Checklist kiểm tra kỹ thuật và bàn giao vận hành hoàn chỉnh',
    ],
    suitableFor: 'Chủ đầu tư cần một đơn vị chịu trách nhiệm xuyên suốt cho nhà phố, biệt thự hoặc công trình dịch vụ.',
    included: ['Trọn bộ hồ sơ thiết kế + thi công hoàn thiện + lắp đặt nội thất theo hợp đồng'],
    excluded: ['Thiết bị rời và giấy phép kinh doanh chuyên ngành'],
  },
];

export interface ArchitecturePackage {
  id: string;
  name: string;
  pricePerSqm: string;
  unitLabel: string;
  includedItems: string[];
  excludedItems?: string[];
  pricingRules: {
    label: string;
    value: string;
  }[];
  featured?: boolean;
}

export const ARCHITECTURE_PACKAGES: ArchitecturePackage[] = [
  {
    id: 'goi-co-ban',
    name: 'Gói Cơ Bản',
    pricePerSqm: '150.000',
    unitLabel: 'đ/m²',
    includedItems: [
      'Phối cảnh 3D mặt tiền',
      'Bản vẽ mặt bằng công năng',
      'Bản vẽ mặt đứng công trình',
    ],
    pricingRules: [],
  },
  {
    id: 'goi-tieu-chuan',
    name: 'Gói Tiêu Chuẩn',
    pricePerSqm: '190.000',
    unitLabel: 'đ/m²',
    includedItems: [
      'Hồ sơ xin phép xây dựng',
      'Phối cảnh 3D mặt tiền',
      'Bản vẽ chi tiết Kiến trúc',
      'Bản vẽ chi tiết Kết cấu',
      'Bản vẽ chi tiết hệ thống điện',
      'Bản vẽ chi tiết cấp thoát nước',
      'Giám sát tác giả trực tuyến',
    ],
    excludedItems: [
      'Phối cảnh 3D Nội thất',
      'Dự toán chi tiết xây dựng',
    ],
    pricingRules: [
      { label: 'Diện tích thiết kế dưới 150m²', value: '26 triệu/gói' },
      { label: 'Diện tích thiết kế từ 350m² trở lên', value: '140.000 đồng/m²' },
    ],
    featured: true,
  },
  {
    id: 'goi-vip',
    name: 'Gói VIP',
    pricePerSqm: '350.000',
    unitLabel: 'đ/m²',
    includedItems: [
      'Hồ sơ xin phép xây dựng',
      'Phối cảnh 3D mặt tiền',
      'Bản vẽ chi tiết Kiến trúc',
      'Bản vẽ chi tiết Kết cấu',
      'Bản vẽ chi tiết hệ thống điện',
      'Bản vẽ chi tiết cấp thoát nước',
      'Phối cảnh 3D Nội thất',
      'Dự toán chi tiết xây dựng',
      'Giám sát tác giả trực tiếp tại công trình',
    ],
    pricingRules: [
      { label: 'Diện tích thiết kế dưới 150m²', value: '50 triệu/gói' },
      { label: 'Diện tích thiết kế từ 350m² trở lên', value: '290.000 đồng/m²' },
    ],
  },
];

