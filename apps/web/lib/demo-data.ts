import type { AgentPreferences } from "./agent-preferences";
import type { JobCategory } from "./job-categories";

export const demoCandidate = {
  id: "demo-candidate",
  name: "Minh Anh",
  email: "demo@example.com",
  subscription: { plan: "free" as const, remainingCredits: 7, creditLimit: 10 },
};

export type Fact = {
  id: string;
  title: string;
  source: string;
  location: string;
  excerpt: string;
  confirmed: boolean;
  question?: string;
};

export const demoFacts: Fact[] = [
  {
    id: "taskboard",
    title: "Xây dựng giao diện Taskboard bằng React",
    source: "README.md",
    location: "Mục Giao diện, dòng 12–15",
    excerpt:
      "Phụ trách giao diện bảng công việc và bộ lọc theo trạng thái, sử dụng React và TypeScript.",
    confirmed: true,
  },
  {
    id: "study",
    title: "Sinh viên ngành Công nghệ thông tin",
    source: "Ghi chú hồ sơ.txt",
    location: "Dòng 1–2",
    excerpt: "Đang học năm cuối ngành Công nghệ thông tin.",
    confirmed: true,
  },
  {
    id: "team-role",
    title: "Điều phối tiến độ cho nhóm dự án",
    source: "Ghi chú hồ sơ.txt",
    location: "Dòng 6–8",
    question: "Bạn phụ trách phần việc nào trong nhóm?",
    excerpt: "Nhóm chia đầu việc và họp ngắn hằng tuần để theo dõi tiến độ.",
    confirmed: false,
  },
];

export type Job = {
  id: string;
  category: JobCategory;
  title: string;
  company: string;
  location: string;
  type: string;
  arrangement?: string;
  level?: string;
  search?: AgentPreferences["search"];
  description: string;
  source: string;
  url: string;
  deadline: string;
  channel: string;
  destination: string;
  required: string;
  evidence: string[];
  preferred: string;
  question?: string;
};

export const demoJobs: Job[] = [
  {
    id: "frontend-intern",
    category: "frontend",
    arrangement: "Tại văn phòng",
    level: "Thực tập",
    title: "Thực tập sinh Frontend",
    company: "Mạch Studio",
    location: "Hà Nội",
    type: "Thực tập",
    source: "TopCV",
    url: "https://example.com/jobs/101",
    deadline: "15/01/2027",
    channel: "Gmail",
    destination: "jobs@mach.example.com",
    required: "React hoặc Vue",
    evidence: ["taskboard"],
    preferred: "Kinh nghiệm làm việc nhóm",
    description:
      "Xây dựng giao diện bằng React và TypeScript. Ưu tiên ứng viên từng làm dự án nhóm và có thể giải thích phần việc mình phụ trách.",
  },
  {
    id: "web-intern",
    category: "web",
    arrangement: "Kết hợp",
    level: "Thực tập",
    title: "Thực tập sinh phát triển web",
    company: "Nếp Digital",
    location: "TP. Hồ Chí Minh",
    type: "Thực tập",
    source: "VietnamWorks",
    url: "https://example.com/jobs/102",
    deadline: "20/01/2027",
    channel: "Google Forms",
    destination: "https://example.com/forms/nep",
    required: "Sinh viên năm cuối",
    evidence: ["study"],
    preferred: "Kinh nghiệm làm việc nhóm",
    question: "Bạn có thể bắt đầu thực tập khi nào?",
    description:
      "Hỗ trợ triển khai giao diện responsive, kiểm tra biểu mẫu và phối hợp với nhóm thiết kế.",
  },
  {
    id: "junior-ui",
    category: "frontend",
    arrangement: "Tại văn phòng",
    level: "Junior",
    title: "Lập trình viên giao diện Junior",
    company: "Tán Lab",
    location: "Đà Nẵng",
    type: "Toàn thời gian",
    source: "LinkedIn Jobs",
    url: "https://example.com/jobs/103",
    deadline: "28/01/2027",
    channel: "Gmail",
    destination: "hr@tan.example.com",
    required: "React và TypeScript",
    evidence: ["taskboard"],
    preferred: "Kiểm tra khả năng truy cập",
    description:
      "Phát triển và bảo trì component React, kiểm tra khả năng truy cập và tối ưu trải nghiệm trên điện thoại.",
  },
  {
    id: "react-intern",
    category: "frontend",
    arrangement: "Tại văn phòng",
    level: "Thực tập",
    title: "Thực tập sinh React",
    company: "Lúa Labs",
    location: "Hà Nội",
    type: "Thực tập",
    description:
      "Phát triển giao diện quản lý đơn hàng bằng React. Gửi CV qua email.",
    source: "Trang tuyển dụng",
    url: "https://example.com/jobs/104",
    deadline: "31/01/2027",
    channel: "Gmail",
    destination: "jobs@lua.example.com",
    required: "React",
    evidence: ["taskboard"],
    preferred: "TypeScript",
  },
  {
    id: "ui-engineer",
    category: "frontend",
    arrangement: "Từ xa",
    level: "Senior",
    title: "Kỹ sư giao diện",
    company: "Sông Studio",
    location: "Huế",
    type: "Toàn thời gian",
    source: "Indeed",
    url: "https://example.com/jobs/106",
    deadline: "12/01/2027",
    channel: "Gmail",
    destination: "jobs@song.example.com",
    required: "TypeScript",
    evidence: ["taskboard"],
    preferred: "React",
    description: "Xây dựng giao diện theo dõi đơn hàng với TypeScript.",
  },
  {
    id: "web-developer",
    category: "web",
    arrangement: "Kết hợp",
    level: "Junior",
    title: "Lập trình viên web",
    company: "An Nhiên",
    location: "Hà Nội",
    type: "Toàn thời gian",
    source: "TopCV",
    url: "https://example.com/jobs/107",
    deadline: "10/01/2027",
    channel: "Gmail",
    destination: "jobs@an.example.com",
    required: "React",
    evidence: ["taskboard"],
    preferred: "Làm việc nhóm",
    description: "Thiết kế giao diện quản lý lịch làm việc bằng React.",
  },
  {
    id: "react-remote",
    category: "frontend",
    title: "Thực tập sinh React từ xa",
    company: "Mây Studio",
    location: "Hà Nội",
    type: "Thực tập",
    arrangement: "Từ xa",
    level: "Thực tập",
    source: "Trang tuyển dụng",
    search: "brave",
    url: "https://example.com/jobs/108",
    deadline: "12/01/2027",
    channel: "Gmail",
    destination: "jobs@may.example.com",
    required: "React",
    evidence: ["taskboard"],
    preferred: "TypeScript",
    description: "Phát triển giao diện React từ xa cho nhóm ở Hà Nội.",
  },
  {
    id: "react-hybrid",
    category: "frontend",
    title: "Thực tập sinh React",
    company: "Nắng Lab",
    location: "Hà Nội",
    type: "Thực tập",
    arrangement: "Kết hợp",
    level: "Thực tập",
    source: "Trang tuyển dụng",
    search: "tavily",
    url: "https://example.com/jobs/109",
    deadline: "15/01/2027",
    channel: "Gmail",
    destination: "jobs@nang.example.com",
    required: "React",
    evidence: ["taskboard"],
    preferred: "TypeScript",
    description: "Làm việc kết hợp tại Hà Nội, phát triển giao diện React.",
  },
  {
    id: "frontend-graduate",
    category: "frontend",
    title: "Lập trình viên Frontend",
    company: "Hoa Digital",
    location: "Đà Nẵng",
    type: "Toàn thời gian",
    arrangement: "Kết hợp",
    level: "Mới tốt nghiệp",
    source: "VietnamWorks",
    url: "https://example.com/jobs/110",
    deadline: "20/01/2027",
    channel: "Gmail",
    destination: "jobs@hoa.example.com",
    required: "React",
    evidence: ["taskboard"],
    preferred: "TypeScript",
    description: "Phát triển giao diện React cho ứng dụng quản lý công việc.",
  },
];
