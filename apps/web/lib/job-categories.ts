import { searchText } from "./demo-workflow";

// Match specific roles before broader terms such as "web" or "developer".
const categories = [
  ["design", /\b(design(er)?|thiet ke|ux|do hoa)\b/],
  ["fullstack", /\bfull[ -]?stack\b/],
  ["frontend", /\b(front[ -]?end|react|vue|angular|ui|giao dien)\b/],
  ["backend", /\b(back[ -]?end|server[ -]?side|node\.?js)\b/],
  ["mobile", /\b(mobile|android|ios|flutter|di dong)\b/],
  ["web", /\bweb\b/],
  ["ai", /\b(ai|machine learning|tri tue nhan tao|hoc may)\b/],
  ["data", /\b(data|du lieu|business intelligence|phan tich du lieu)\b/],
  ["security", /\b(cybersecurity|security|bao mat|an ninh mang)\b/],
  ["devops", /\b(devops|sre|cloud|ha tang)\b/],
  ["testing", /\b(qa|qc|test(er|ing)?|kiem thu)\b/],
  ["software", /\b(developer|programmer|software|lap trinh|phan mem)\b/],
  ["marketing", /\b(marketing|seo|content|truyen thong|quang cao)\b/],
  ["sales", /\b(sales|ban hang|kinh doanh)\b/],
  [
    "support",
    /\b(customer service|customer support|cham soc khach hang|cskh)\b/,
  ],
  [
    "finance",
    /\b(accountant|accounting|finance|banking|ke toan|tai chinh|ngan hang)\b/,
  ],
  ["hr", /\b(hr|human resources|recruiter|nhan su|tuyen dung)\b/],
  ["education", /\b(teacher|tutor|giao vien|giang vien|gia su)\b/],
  ["healthcare", /\b(doctor|nurse|bac si|dieu duong|y te)\b/],
  ["logistics", /\b(logistics|supply chain|van chuyen|kho van)\b/],
] as const;

export type JobCategory = (typeof categories)[number][0] | "other";

export function categoryForTitle(title: string): JobCategory {
  const role = searchText(title);
  return categories.find(([, pattern]) => pattern.test(role))?.[0] ?? "other";
}
