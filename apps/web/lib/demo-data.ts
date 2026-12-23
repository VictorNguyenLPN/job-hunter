export const demoCandidate = {
  id: "demo-candidate",
  name: "Minh Anh",
  email: "demo@example.com",
  subscription: { plan: "free" as const, remainingCredits: 7, creditLimit: 10 },
};

export const demoFacts = [
  {
    id: "taskboard",
    title: "Xây dựng giao diện Taskboard bằng React",
    source: "README.md",
    excerpt:
      "Minh Anh phụ trách giao diện bảng công việc và bộ lọc theo trạng thái, sử dụng React và TypeScript.",
    confirmed: true,
  },
  {
    id: "study",
    title: "Sinh viên ngành Công nghệ thông tin",
    source: "Ghi chú hồ sơ.txt",
    excerpt:
      "Mình đang học năm cuối ngành Công nghệ thông tin và muốn ứng tuyển vị trí thực tập frontend.",
    confirmed: true,
  },
  {
    id: "team-role",
    title: "Điều phối tiến độ cho nhóm dự án",
    source: "Ghi chú hồ sơ.txt",
    excerpt: "Nhóm chia đầu việc và họp ngắn hằng tuần để theo dõi tiến độ.",
    confirmed: false,
  },
];

export const demoJobs = [
  {
    id: "frontend-intern",
    title: "Thực tập sinh Frontend",
    company: "Mạch Studio",
    location: "Hà Nội",
    type: "Thực tập",
    description:
      "Xây dựng giao diện bằng React và TypeScript. Ưu tiên ứng viên từng làm dự án nhóm và có thể giải thích phần việc mình phụ trách.",
  },
  {
    id: "web-intern",
    title: "Thực tập sinh phát triển web",
    company: "Nếp Digital",
    location: "TP. Hồ Chí Minh",
    type: "Thực tập",
    description:
      "Hỗ trợ triển khai giao diện responsive, kiểm tra biểu mẫu và phối hợp với nhóm thiết kế.",
  },
  {
    id: "junior-ui",
    title: "Lập trình viên giao diện Junior",
    company: "Tán Lab",
    location: "Đà Nẵng",
    type: "Toàn thời gian",
    description:
      "Phát triển và bảo trì component React, kiểm tra khả năng truy cập và tối ưu trải nghiệm trên điện thoại.",
  },
];

export const demoCv = { revision: 1, job: demoJobs[0], evidence: demoFacts[0] };
