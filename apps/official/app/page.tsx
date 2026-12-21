import {
  ArrowUpRight,
  Building2,
  Compass,
  GraduationCap,
  Hexagon,
  Layers,
  Mountain,
  Network,
  Orbit,
  Shapes,
  Sparkles,
  Triangle,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import markDark from "../../web/public/brand/mark-dark.svg";
import wordmarkDark from "../../web/public/brand/wordmark-dark.svg";
import heroArtwork from "./hero-cv.webp";
import styles from "./landing.module.css";

const appUrl = new URL(process.env.APP_ORIGIN ?? "http://localhost:3000");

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
      </main>
    </div>
  );
}
