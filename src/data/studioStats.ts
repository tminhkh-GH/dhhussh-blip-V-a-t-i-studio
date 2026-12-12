export interface StudioMetric {
  value: string;
  label: string;
  context: string;
  footnote?: string;
}

export interface ArchitectProfile {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  metrics: {
    value: string;
    label: string;
  }[];
  specialty: string;
  principle: string;
}

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: '184',
    label: 'Công trình đã bàn giao',
    context: 'Bao gồm nhà phố, biệt thự và công trình dịch vụ tại Quảng Ngãi, TP.HCM & lân cận (2019–2026)',
  },
  {
    value: '9.420 m²',
    label: 'Tổng diện tích công trình triển khai',
    context: 'Gồm nhà phố, biệt thự cùng các công trình dịch vụ F&B, nghỉ dưỡng và kinh doanh khác',
  },
  {
    value: '94,6%',
    label: 'Công trình bám sát dự toán (±5%)',
    context: 'Kiểm soát chặt chẽ vật tư và khối lượng theo hồ sơ thiết kế trước khi thi công',
  },
  {
    value: '17 ngày*',
    label: 'Thời gian thi công trung bình',
    context: 'Áp dụng quy trình gia công sẵn cấu kiện tại xưởng để rút ngắn tiến độ tại công trình',
    footnote: '* Tùy thuộc vào quy mô công trình',
  },
];

export const ARCHITECT_PROFILES: ArchitectProfile[] = [
  {
    id: 'kts-nguyen-hoang-nam',
    name: 'KTS. Nguyễn Hoàng Nam',
    role: 'Kiến trúc sư trưởng & Điều phối giải pháp',
    experienceYears: 12,
    metrics: [
      { value: '110+', label: 'Công trình nhà phố & dịch vụ trực tiếp chủ trì' },
      { value: '28%', label: 'Chi phí cải tạo trung bình tiết kiệm nhờ giữ hạng mục cũ' },
      { value: '100%', label: 'Công trình kiểm tra công năng luồng di chuyển trước khi vẽ 3D' },
    ],
    specialty: 'Tối ưu công năng nhà phố, biệt thự và công trình dịch vụ vừa túi tiền.',
    principle: 'Không vẽ chi tiết trang trí đắt tiền nếu công năng sử dụng và kết cấu chưa giải quyết xong.',
  },
  {
    id: 'kts-le-thanh-tu',
    name: 'KTS. Lê Thanh Tú',
    role: 'Trưởng bộ phận BIM / Revit & Hồ sơ kỹ thuật',
    experienceYears: 9,
    metrics: [
      { value: '184', label: 'Bộ hồ sơ kỹ thuật Revit đã triển khai' },
      { value: '±3,5%', label: 'Sai số vật tư thực tế so với bản vẽ kỹ thuật' },
      { value: '48 giờ', label: 'Thời gian hoàn thành phương án mặt bằng công năng sơ bộ' },
    ],
    specialty: 'Triển khai hồ sơ Revit chi tiết kiến trúc, kết cấu, điện nước và nội thất công trình.',
    principle: 'Mọi hạng mục thi công phải truy xuất được về kích thước thật trên bản vẽ kỹ thuật.',
  },
  {
    id: 'ks-pham-quoc-bao',
    name: 'KS. Phạm Quốc Bảo',
    role: 'Giám đốc xưởng sản xuất & Thi công công trình',
    experienceYears: 11,
    metrics: [
      { value: '96%', label: 'Công trình bàn giao đúng hoặc sớm hơn lịch hợp đồng' },
      { value: '1.200 m²', label: 'Diện tích xưởng mộc – cơ khí trực tiếp gia công' },
      { value: '12 tháng', label: 'Bảo hành kỹ thuật & hỗ trợ bảo trì tận nơi' },
    ],
    specialty: 'Thi công phần thô, hoàn thiện kiến trúc và sản xuất lắp đặt nội thất trọn gói.',
    principle: 'Thà tốn thêm 2 giờ đo đạc trước ở xưởng còn hơn đục sửa 2 ngày tại công trình của khách.',
  },
];

export const REFERENCE_STANDARDS = [
  {
    title: 'Chuẩn hóa hồ sơ kỹ thuật BIM / Revit',
    detail: 'Áp dụng quy trình dựng hình 3D gắn thông số vật tư giúp chủ đầu tư nhìn rõ từng đường điện, kết cấu và kiểm soát khối lượng minh bạch.',
  },
  {
    title: 'Tư duy thiết kế – thi công thực tế',
    detail: 'Đảm bảo kỷ luật về tỷ lệ kiến trúc, ánh sáng và vật liệu bền vững, tinh chỉnh theo đúng ngân sách vừa túi của từng công trình.',
  },
  {
    title: 'Không giữ thông tin mập mờ',
    detail: 'Bản vẽ, phạm vi công việc và danh mục bao gồm/không bao gồm được bàn giao rõ ràng để chủ đầu tư chủ động kế hoạch triển khai.',
  },
];
