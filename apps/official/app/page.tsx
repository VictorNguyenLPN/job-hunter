import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Building2,
  ChevronDown,
  Compass,
  GraduationCap,
  Hexagon,
  Layers,
  Mountain,
  Network,
  Orbit,
  Plus,
  Shapes,
  Sparkles,
  Triangle,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import markDark from "../../web/public/brand/mark-dark.svg";
import wordmarkDark from "../../web/public/brand/wordmark-dark.svg";
import { footerSocialIcons } from "./footer-social-icons";
import heroArtwork from "./hero-cv.webp";
import { CvExample, WorkflowCarousel } from "./landing-interactions";
import styles from "./landing.module.css";
import { TechnologyStack } from "./technology-stack";

const appUrl = new URL(process.env.APP_ORIGIN ?? "http://localhost:3000");

const links = [
  { href: "#cach-hoat-dong", label: "Cách hoạt động" },
  { href: "#cau-hoi", label: "Câu hỏi thường gặp" },
];

const exampleOrganizations = [
  { name: "Mộc Labs", icon: Hexagon },
  { name: "Hải Vân Studio", icon: Shapes },
  { name: "Lam Việt Tech", icon: Layers },
  { name: "Sao Khuê Data", icon: Orbit },
  { name: "Viễn Sơn Digital", icon: Building2 },
  { name: "Nhịp Cầu", icon: GraduationCap },
  { name: "Hướng Bắc Research", icon: Compass },
  { name: "Đồi Xanh Studio", icon: Mountain },
  { name: "Mạch Nối", icon: Network },
  { name: "Tia Sáng Design", icon: Sparkles },
  { name: "Ba Đỉnh Tech", icon: Triangle },
  { name: "Cánh Buồm Works", icon: Workflow },
];

const exampleMetrics = [
  { value: "90%", label: "Người dùng tìm được việc qua Job Hunter" },
  {
    value: "41",
    label: "Trung bình số hồ sơ được nộp trong 1 ngày",
  },
  { value: "2x", label: "Nhanh hơn so với các nền tảng tương tự" },
  { value: "100+", label: "Nguồn tin tuyển dụng." },
];

const steps = [
  {
    iconPath:
      "M9 10h30a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4Z M11 18h3v9h5v3h-8Z M21 18h3v9h4v3h-7Z M30 18h2.5l2.5 5 2.5-5H40v12h-2.5v-6l-2.5 4-2.5-4v6H30Z M10 3h4v7h-4Z M22 3h4v7h-4Z M34 3h4v7h-4Z M10 38h4v7h-4Z M22 38h4v7h-4Z M34 38h4v7h-4Z",
    title: "Dựng hồ sơ với LLM",
    description:
      "Thêm liên kết bài báo, GitHub, dự án, ghi chú, giải thưởng hoặc bằng cấp. LLM soạn hồ sơ nháp để bạn chỉnh sửa và xác nhận.",
  },
  {
    iconPath:
      "M21 5a16 16 0 0 1 13 25l9 9a3 3 0 0 1-4 4l-9-9A16 16 0 1 1 21 5Z M21 11a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z",
    title: "Thu thập tin tuyển dụng",
    description:
      "Agent tự động quét các trang tuyển dụng và dùng công cụ tìm kiếm để cập nhật tin mới hằng ngày.",
  },
  {
    iconPath:
      "M12 8h6a6 6 0 0 1 12 0h6a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4Z M24 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z M13 20l5 5 7-8-2-2-5 6-3-3Z M27 19v3h7v-3Z M13 32l5 5 7-8-2-2-5 6-3-3Z M27 31v3h7v-3Z",
    title: "Chọn công việc phù hợp",
    description:
      "Lọc tin theo vị trí và địa điểm làm việc. Đọc yêu cầu trong tin gốc rồi chọn công việc bạn muốn ứng tuyển.",
  },
  {
    iconPath:
      "M12 4h16l11 11v25a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z M28 8v8h8Z M14 36l2-7 12-12 6 6-12 12Z",
    title: "Chỉnh CV theo từng tin",
    description:
      "LLM điều chỉnh CV theo yêu cầu tuyển dụng, dựa trên hồ sơ đã xác nhận. Bạn có thể tự sửa hoặc yêu cầu viết lại.",
  },
  {
    iconPath:
      "M4 20 43 5a1 1 0 0 1 1 1L34 43a1 1 0 0 1-2 0L21 30l-7 6v-9L4 22a1 1 0 0 1 0-2Z M16 24l5 3 16-15Z",
    title: "Duyệt và nộp hồ sơ",
    description:
      "Bạn kiểm tra và duyệt CV cùng nơi nhận. Agent tự động nộp đúng bản CV đã duyệt đến nơi bạn chọn.",
  },
  {
    iconPath:
      "M24 6c11 0 20 7 20 17S35 40 24 40c-2 0-5 0-7-1L6 43l3-9a15 15 0 0 1-5-11C4 13 13 6 24 6Z M15 20a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z M24 20a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z M33 20a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
    title: "Theo dõi phản hồi",
    description:
      "Xem lại CV đã gửi và nơi nhận để theo dõi phản hồi hoặc chuẩn bị cho buổi phỏng vấn.",
  },
];

const questions = [
  {
    question: "Job Hunter dành cho ai?",
    answer:
      "Job Hunter dành cho người đang tìm việc, từ sinh viên mới ra trường đến người muốn chuyển việc hoặc đổi nghề.",
  },
  {
    question: "Tôi có thể dùng những tài liệu nào?",
    answer:
      "Bạn có thể tải lên tệp TXT, Markdown hoặc PDF. Với PDF, hãy dùng bản có thể sao chép chữ. Bạn cũng có thể dán ghi chú hoặc nội dung tệp README.",
  },
  {
    question: "Nếu tôi sửa CV sau khi đã duyệt thì sao?",
    answer:
      "Nếu sửa CV hoặc đổi nơi nhận, bạn cần duyệt lại trước khi agent gửi hồ sơ.",
  },
];

export default function OfficialHomePage() {
  return (
    <div className={styles.landing} id="dau-trang">
      <a href="#noi-dung" className={styles.skipLink}>
        Chuyển đến nội dung chính
      </a>
      <header className={`${styles.container} ${styles.header}`}>
        <a href="#dau-trang" aria-label="Job Hunter" className={styles.brand}>
          <Image src={wordmarkDark} alt="" className={styles.wordmark} />
          <Image src={markDark} alt="" className={styles.mark} />
        </a>
        {/* <nav aria-label="Điều hướng chính" className={styles.nav}>
          <a href="#dau-trang" aria-current="page">
            Trang chủ
          </a>
          {links.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#cv-mau" className={`${styles.button} ${styles.headerCta}`}>
          Xem CV mẫu <ArrowDown size={16} aria-hidden="true" />
        </a> */}
      </header>

      <main
        id="noi-dung"
        tabIndex={-1}
        className={`${styles.container} ${styles.main}`}
      >
        <section
          id="gioi-thieu"
          aria-labelledby="hero-title"
          className={styles.hero}
        >
          <div className={styles.heroOpening}>
            <div className={styles.heroPanel}>
              <div className={styles.heroVisual}>
                <div className={styles.heroArtwork}>
                  <Image
                    src={heroArtwork}
                    alt=""
                    fill
                    preload
                    sizes="(max-width: 47.99rem) max(100vw, min(152svh, 68rem)), max(min(100vw, 96rem), min(148svh, 84rem))"
                  />
                </div>
              </div>
              <div className={styles.heroCopy}>
                <h1 id="hero-title">
                  <span>AI Agent</span> <span>tìm việc thay</span>{" "}
                  <span>cho bạn.</span>
                </h1>
                <div>
                  <p>
                    Tự động hóa quy trình ứng tuyền việc làm từ tìm kiếm thông tin, chuẩn bị hồ sơ, nộp hồ sơ với hệ thống tác tử thông minh
                  </p>
                  <div className={styles.heroActions}>
                    <a
                      href="#cv-mau"
                      className={`${styles.button} ${styles.primaryButton}`}
                    >
                      Trải nghiệm ngay <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                    <a
                      href="#cach-hoat-dong"
                      className={`${styles.button} ${styles.secondaryButton}`}
                    >
                      Cách hoạt động
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className={styles.heroTrust}>
              <p id="hero-trust">
                Được <strong>8.000+</strong> người dùng từ các tổ chức tin
                tưởng{" "}
              </p>
              <div className={styles.heroOrganizationViewport}>
                <div className={styles.heroOrganizationTrack}>
                  {[false, true].map((duplicate) => (
                    <ul
                      key={duplicate ? "duplicate" : "original"}
                      className={styles.heroOrganizations}
                      role="list"
                      aria-hidden={duplicate || undefined}
                      aria-labelledby={duplicate ? undefined : "hero-trust"}
                      aria-describedby={
                        duplicate ? undefined : "hero-trust-note"
                      }
                    >
                      {exampleOrganizations.map(({ name, icon: Icon }) => (
                        <li key={name}>
                          <Icon
                            size={24}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>{name}</span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>

            <section aria-labelledby="hero-proof-title">
              <div
                className={`${styles.sectionIntro} ${styles.heroProofIntro}`}
              >
                <h2 id="hero-proof-title">Job Hunter qua những con số</h2>
                <div>
                  <p>
                    Job Hunter sẽ cập nhật tin tuyển dụng hằng ngày và soạn CV
                    theo từng vị trí từ hồ sơ bạn đã xác nhận. Agent sẽ tự động
                    nộp sau khi bạn duyệt CV và nơi nhận.
                  </p>
                  <a href={appUrl.href} className={styles.button}>
                    Mở ứng dụng <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <dl
                className={styles.heroMetrics}
                aria-describedby="hero-metrics-note"
              >
                {exampleMetrics.map(({ value, label }) => (
                  <div key={value}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </section>

        <div>
          <section
            id="cach-hoat-dong"
            aria-labelledby="workflow-title"
            className={styles.section}
          >
            <WorkflowCarousel>
              {steps.map(({ iconPath, title, description }, index) => {
                const dotsId = `workflow-dots-${index + 1}`;
                return (
                  <li key={title}>
                    <span className={styles.stepNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className={styles.stepIcon} aria-hidden="true">
                      <svg viewBox="0 0 48 48" width="128" height="128">
                        <defs>
                          <pattern
                            id={dotsId}
                            width="1.6"
                            height="1.6"
                            patternUnits="userSpaceOnUse"
                          >
                            <rect
                              width="0.85"
                              height="0.85"
                              rx="0.18"
                              fill="currentColor"
                              opacity="0.7"
                            />
                          </pattern>
                        </defs>
                        <path
                          d={iconPath}
                          fill={`url(#${dotsId})`}
                          fillRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </li>
                );
              })}
            </WorkflowCarousel>
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <div className={styles.footerTop}>
            <div>
              <a
                href="#dau-trang"
                aria-label="Job Hunter"
                className={styles.footerBrand}
              >
                <Image src={markDark} alt="" />
              </a>
              <p className={styles.footerDescription}>
                Tự động hóa quy trình ứng tuyền việc làm từ tìm kiếm thông tin, chuẩn bị hồ sơ, nộp hồ sơ với hệ thống tác tử thông minh
              </p>
            </div>

            <nav
              aria-label="Điều hướng cuối trang"
              className={styles.footerNav}
            >
              <div className={styles.footerLinks}>
                <h2 className={styles.footerHeading}>Khám phá</h2>
                <a href="#gioi-thieu">Giới thiệu</a>
                <a href="#cach-hoat-dong">Cách hoạt động</a>
                <span role="link" aria-disabled="true">
                  CV mẫu
                </span>
              </div>
              <div className={styles.footerLinks}>
                <h2 className={styles.footerHeading}>Hỗ trợ</h2>
                <span role="link" aria-disabled="true">
                  Câu hỏi thường gặp
                </span>
                <span role="link" aria-disabled="true">
                  Liên hệ
                </span>
              </div>
              <div className={styles.footerLinks}>
                <h2 className={styles.footerHeading}>Chính sách</h2>
                <span role="link" aria-disabled="true">
                  Quyền riêng tư
                </span>
                <span role="link" aria-disabled="true">
                  Điều khoản
                </span>
              </div>
            </nav>

            <section
              className={styles.footerNewsletter}
              aria-labelledby="footer-newsletter"
            >
              <h2 id="footer-newsletter" className={styles.footerHeading}>
                Bản tin
              </h2>
              <p>Nhận tin về tính năng mới của Job Hunter.</p>
              <label htmlFor="footer-email">Email</label>
              <div className={styles.footerSignup}>
                <input id="footer-email" type="email" disabled />
                <button type="button" className={styles.button} disabled>
                  Đăng ký
                </button>
              </div>
            </section>
          </div>

          <div className={styles.footerBottom}>
            <div
              role="group"
              aria-label="Mạng xã hội"
              className={styles.footerSocials}
            >
              {footerSocialIcons.map(({ label, path }) => (
                <span
                  key={label}
                  role="link"
                  aria-label={label}
                  aria-disabled="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={path} />
                  </svg>
                </span>
              ))}
            </div>
            <small>© 2026 Job Hunter</small>
            <a href="#dau-trang" className={styles.backToTop}>
              Về đầu trang <ArrowUp aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
        {/* <details className={styles.stackDetails}>
          <summary>
            Công nghệ sử dụng <ChevronDown aria-hidden="true" size={16} />
          </summary>
          <TechnologyStack className="p-4 md:p-6" />
        </details> */}
      </footer>
    </div>
  );
}
