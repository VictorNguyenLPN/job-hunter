import type { AgentPreferences } from "./agent-preferences";
import type { Job } from "./demo-data";
import { searchText } from "./demo-workflow";

export const arrangements = ["Tất cả", "Tại văn phòng", "Từ xa", "Kết hợp"];
export const levels = [
  "Tất cả",
  "Thực tập",
  "Mới tốt nghiệp",
  "Junior",
  "Senior",
];

type DemoServiceState = "enabled" | "paused" | "disconnected";

export const initialSettings = {
  role: "React",
  location: "Hà Nội",
  arrangement: "Tất cả",
  level: "Thực tập",
  exclusions: "",
  paused: false,
  connected: true,
  sending: true,
  tracking: true,
  linkedIn: "enabled" as DemoServiceState,
  drive: "enabled" as DemoServiceState,
  github: "disconnected" as DemoServiceState,
  calendar: "disconnected" as DemoServiceState,
};

export type AutomationSettings = typeof initialSettings;

export function gmailConnection(
  settings: AutomationSettings,
  connected: boolean,
) {
  return { ...settings, connected, sending: false, tracking: false };
}

function serviceState(
  value: unknown,
  fallback: DemoServiceState,
): DemoServiceState {
  return value === "enabled" || value === "paused" || value === "disconnected"
    ? value
    : fallback;
}

export function loadAutomationSettings(key: string): AutomationSettings {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) ?? "null");
    if (!saved) return initialSettings;
    const connected = saved.connected === true;
    return {
      role:
        typeof saved.role === "string" && saved.role.trim()
          ? saved.role
          : initialSettings.role,
      location:
        typeof saved.location === "string"
          ? saved.location
          : initialSettings.location,
      arrangement: arrangements.includes(saved.arrangement)
        ? saved.arrangement
        : initialSettings.arrangement,
      level: levels.includes(saved.level) ? saved.level : initialSettings.level,
      exclusions: typeof saved.exclusions === "string" ? saved.exclusions : "",
      paused: saved.paused === true,
      connected,
      sending: connected && saved.sending === true,
      tracking: connected && saved.tracking === true,
      linkedIn: serviceState(saved.linkedIn, initialSettings.linkedIn),
      drive: serviceState(saved.drive, initialSettings.drive),
      github: serviceState(saved.github, initialSettings.github),
      calendar: serviceState(saved.calendar, initialSettings.calendar),
    };
  } catch {
    return initialSettings;
  }
}

export function matchesDiscovery(
  job: Job,
  settings: AutomationSettings,
  search: AgentPreferences["search"],
) {
  if (settings.paused || (job.search && job.search !== search)) return false;
  if (settings.level !== "Tất cả" && settings.level !== job.level) return false;
  if (
    settings.arrangement !== "Tất cả" &&
    settings.arrangement !== job.arrangement
  )
    return false;

  if (!searchText(job.title).includes(searchText(settings.role))) return false;
  if (!searchText(job.location).includes(searchText(settings.location)))
    return false;
  const listing = searchText(
    [job.title, job.company, job.description].join(" "),
  );
  return !settings.exclusions
    .split(",")
    .some((term) => term.trim() && listing.includes(searchText(term)));
}
