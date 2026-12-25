import type { ComponentPropsWithoutRef } from "react";
import * as Lucide from "lucide-react";
import * as OpenAI from "@openai/apps-sdk-ui/components/Icon";
import {
  BotPromptIcon,
  ThinkIcon,
  ProviderIcon,
  ShapesUploadIcon,
  SkillsIcon,
  TreeDownRightIcon,
  TreeUpDownRightIcon,
} from "./lobe-icons";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowCounterClockwise";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { ArrowLineLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLineLeft";
import { ArrowLineRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowLineRight";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUUpLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowUUpLeft";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowsClockwise";
import { BookOpenIcon } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { BrainIcon } from "@phosphor-icons/react/dist/ssr/Brain";
import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr/Briefcase";
import { BrowsersIcon } from "@phosphor-icons/react/dist/ssr/Browsers";
import { CalculatorIcon } from "@phosphor-icons/react/dist/ssr/Calculator";
import { CalendarDotsIcon } from "@phosphor-icons/react/dist/ssr/CalendarDots";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CaretLeftIcon } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { ChartBarIcon } from "@phosphor-icons/react/dist/ssr/ChartBar";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { CirclesThreeIcon } from "@phosphor-icons/react/dist/ssr/CirclesThree";
import { ClipboardIcon } from "@phosphor-icons/react/dist/ssr/Clipboard";
import { ClipboardTextIcon } from "@phosphor-icons/react/dist/ssr/ClipboardText";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { ClockCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ClockCounterClockwise";
import { CloudCheckIcon } from "@phosphor-icons/react/dist/ssr/CloudCheck";
import { CodeIcon } from "@phosphor-icons/react/dist/ssr/Code";
import { CreditCardIcon } from "@phosphor-icons/react/dist/ssr/CreditCard";
import { DesktopIcon } from "@phosphor-icons/react/dist/ssr/Desktop";
import { DeviceMobileIcon } from "@phosphor-icons/react/dist/ssr/DeviceMobile";
import { DownloadIcon } from "@phosphor-icons/react/dist/ssr/Download";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { EyeIcon } from "@phosphor-icons/react/dist/ssr/Eye";
import { EyeSlashIcon } from "@phosphor-icons/react/dist/ssr/EyeSlash";
import { FileIcon } from "@phosphor-icons/react/dist/ssr/File";
import { FileArchiveIcon } from "@phosphor-icons/react/dist/ssr/FileArchive";
import { FileCodeIcon } from "@phosphor-icons/react/dist/ssr/FileCode";
import { FileImageIcon } from "@phosphor-icons/react/dist/ssr/FileImage";
import { FilePdfIcon } from "@phosphor-icons/react/dist/ssr/FilePdf";
import { FilePptIcon } from "@phosphor-icons/react/dist/ssr/FilePpt";
import { FileTextIcon } from "@phosphor-icons/react/dist/ssr/FileText";
import { FileXlsIcon } from "@phosphor-icons/react/dist/ssr/FileXls";
import { FloppyDiskIcon } from "@phosphor-icons/react/dist/ssr/FloppyDisk";
import { FlowArrowIcon } from "@phosphor-icons/react/dist/ssr/FlowArrow";
import { GearIcon } from "@phosphor-icons/react/dist/ssr/Gear";
import { GitDiffIcon } from "@phosphor-icons/react/dist/ssr/GitDiff";
import { GlobeIcon } from "@phosphor-icons/react/dist/ssr/Globe";
import { GraduationCapIcon } from "@phosphor-icons/react/dist/ssr/GraduationCap";
import { HandshakeIcon } from "@phosphor-icons/react/dist/ssr/Handshake";
import { HardDrivesIcon } from "@phosphor-icons/react/dist/ssr/HardDrives";
import { HeadsetIcon } from "@phosphor-icons/react/dist/ssr/Headset";
import { ImageSquareIcon } from "@phosphor-icons/react/dist/ssr/ImageSquare";
import { LinkSimpleIcon } from "@phosphor-icons/react/dist/ssr/LinkSimple";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { ListBulletsIcon } from "@phosphor-icons/react/dist/ssr/ListBullets";
import { ListChecksIcon } from "@phosphor-icons/react/dist/ssr/ListChecks";
import { ListDashesIcon } from "@phosphor-icons/react/dist/ssr/ListDashes";
import { LockKeyIcon } from "@phosphor-icons/react/dist/ssr/LockKey";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { MegaphoneIcon } from "@phosphor-icons/react/dist/ssr/Megaphone";
import { MoonIcon } from "@phosphor-icons/react/dist/ssr/Moon";
import { NoteIcon } from "@phosphor-icons/react/dist/ssr/Note";
import { PaintBrushIcon } from "@phosphor-icons/react/dist/ssr/PaintBrush";
import { PaletteIcon } from "@phosphor-icons/react/dist/ssr/Palette";
import { PaperclipIcon } from "@phosphor-icons/react/dist/ssr/Paperclip";
import { PauseIcon } from "@phosphor-icons/react/dist/ssr/Pause";
import { PenNibIcon } from "@phosphor-icons/react/dist/ssr/PenNib";
import { PencilIcon } from "@phosphor-icons/react/dist/ssr/Pencil";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";
import { PlugsIcon } from "@phosphor-icons/react/dist/ssr/Plugs";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { ProhibitIcon } from "@phosphor-icons/react/dist/ssr/Prohibit";
import { PulseIcon } from "@phosphor-icons/react/dist/ssr/Pulse";
import { QuestionIcon } from "@phosphor-icons/react/dist/ssr/Question";
import { RobotIcon } from "@phosphor-icons/react/dist/ssr/Robot";
import { RowsIcon } from "@phosphor-icons/react/dist/ssr/Rows";
import { ShieldIcon } from "@phosphor-icons/react/dist/ssr/Shield";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { SignOutIcon } from "@phosphor-icons/react/dist/ssr/SignOut";
import { SlidersIcon } from "@phosphor-icons/react/dist/ssr/Sliders";
import { SlidersHorizontalIcon } from "@phosphor-icons/react/dist/ssr/SlidersHorizontal";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/ssr/SquaresFour";
import { StackIcon } from "@phosphor-icons/react/dist/ssr/Stack";
import { StethoscopeIcon } from "@phosphor-icons/react/dist/ssr/Stethoscope";
import { SunIcon } from "@phosphor-icons/react/dist/ssr/Sun";
import { TrashIcon } from "@phosphor-icons/react/dist/ssr/Trash";
import { TruckIcon } from "@phosphor-icons/react/dist/ssr/Truck";
import { UploadIcon } from "@phosphor-icons/react/dist/ssr/Upload";
import { UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import { UsersIcon } from "@phosphor-icons/react/dist/ssr/Users";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import { WavesIcon } from "@phosphor-icons/react/dist/ssr/Waves";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";

// Keep shared glyphs in a single SVG so saved packs can switch before hydration.
function icon(
  LucideGlyph: Lucide.LucideIcon,
  PhosphorGlyph: typeof ArrowLeftIcon,
  OpenAIGlyph?: typeof OpenAI.Search,
  LobeGlyph?: Lucide.LucideIcon,
) {
  // Lobe UI builds on Lucide. Use Lucide for roles with no matching OpenAI glyph, too.
  const sharedPacks = ["lucide"];
  if (!LobeGlyph) sharedPacks.push("lobehub");
  if (!OpenAIGlyph) sharedPacks.push("openai");

  function Icon(props: ComponentPropsWithoutRef<"svg">) {
    return (
      <>
        <LucideGlyph {...props} data-icon-pack={sharedPacks.join(" ")} />
        <PhosphorGlyph {...props} data-icon-pack="phosphor" weight="light" />
        {OpenAIGlyph && <OpenAIGlyph {...props} data-icon-pack="openai" />}
        {LobeGlyph && <LobeGlyph {...props} data-icon-pack="lobehub" />}
      </>
    );
  }
  Icon.displayName = LucideGlyph.displayName;
  return Icon;
}

export type AppIcon = ReturnType<typeof icon>;

export const Activity = icon(Lucide.Activity, PulseIcon, OpenAI.Pulse);
export const ArrowLeft = icon(
  Lucide.ArrowLeft,
  ArrowLeftIcon,
  OpenAI.ArrowLeft,
);
export const ArrowLeftFromLine = icon(
  Lucide.ArrowLeftFromLine,
  ArrowLineLeftIcon,
  OpenAI.SidebarCollapseLeft,
);
export const ArrowRight = icon(
  Lucide.ArrowRight,
  ArrowRightIcon,
  OpenAI.ArrowRight,
);
export const ArrowRightFromLine = icon(
  Lucide.ArrowRightFromLine,
  ArrowLineRightIcon,
  OpenAI.SidebarOpenLeft,
);
export const ArrowUpRight = icon(
  Lucide.ArrowUpRight,
  ArrowUpRightIcon,
  OpenAI.ArrowUpRight,
);
export const Blend = icon(Lucide.Blend, CirclesThreeIcon, OpenAI.Blend);
export const BookOpen = icon(Lucide.BookOpen, BookOpenIcon, OpenAI.BookOpen);
export const Bot = icon(Lucide.Bot, RobotIcon, OpenAI.RobotHead, BotPromptIcon);
export const BrainCircuit = icon(
  Lucide.BrainCircuit,
  BrainIcon,
  OpenAI.Brain,
  ThinkIcon,
);
export const BriefcaseBusiness = icon(
  Lucide.BriefcaseBusiness,
  BriefcaseIcon,
  OpenAI.SuitcaseWorkBusiness,
);
export const Calculator = icon(Lucide.Calculator, CalculatorIcon);
export const CalendarDays = icon(
  Lucide.CalendarDays,
  CalendarDotsIcon,
  OpenAI.Calendar,
);
export const ChartColumn = icon(
  Lucide.ChartColumn,
  ChartBarIcon,
  OpenAI.BarChart,
);
export const Check = icon(Lucide.Check, CheckIcon, OpenAI.Check);
export const ChevronDown = icon(
  Lucide.ChevronDown,
  CaretDownIcon,
  OpenAI.ChevronDown,
);
export const ChevronLeft = icon(
  Lucide.ChevronLeft,
  CaretLeftIcon,
  OpenAI.ChevronLeft,
);
export const ChevronRight = icon(
  Lucide.ChevronRight,
  CaretRightIcon,
  OpenAI.ChevronRight,
);
export const CircleAlert = icon(
  Lucide.CircleAlert,
  WarningCircleIcon,
  OpenAI.ExclamationMarkCircle,
);
export const CircleHelp = icon(
  Lucide.CircleHelp,
  QuestionIcon,
  OpenAI.CircleQuestion,
);
export const CircleOff = icon(Lucide.CircleOff, ProhibitIcon, OpenAI.ClockOff);
export const ClipboardCheck = icon(
  Lucide.ClipboardCheck,
  ClipboardTextIcon,
  OpenAI.NotebookCheck,
);
export const ClipboardPaste = icon(
  Lucide.ClipboardPaste,
  ClipboardIcon,
  OpenAI.Clipboard,
);
export const Clock3 = icon(Lucide.Clock3, ClockIcon, OpenAI.Clock);
export const CloudCog = icon(
  Lucide.CloudCog,
  CloudCheckIcon,
  OpenAI.ConnectApps,
  ProviderIcon,
);
export const CodeXml = icon(Lucide.CodeXml, CodeIcon, OpenAI.Code);
export const CreditCard = icon(
  Lucide.CreditCard,
  CreditCardIcon,
  OpenAI.CreditCard,
);
export const Download = icon(Lucide.Download, DownloadIcon, OpenAI.Download);
export const Eye = icon(Lucide.Eye, EyeIcon, OpenAI.Eye);
export const EyeOff = icon(Lucide.EyeOff, EyeSlashIcon, OpenAI.EyeOff);
export const File = icon(Lucide.File, FileIcon, OpenAI.File);
export const FileArchive = icon(
  Lucide.FileArchive,
  FileArchiveIcon,
  OpenAI.FileZip,
);
export const FileChartColumn = icon(
  Lucide.FileChartColumn,
  FilePptIcon,
  OpenAI.FilePresentation,
);
export const FileCode2 = icon(Lucide.FileCode2, FileCodeIcon, OpenAI.FileCode);
export const FileImage = icon(
  Lucide.FileImage,
  FileImageIcon,
  OpenAI.FileImage,
);
export const FileSpreadsheet = icon(
  Lucide.FileSpreadsheet,
  FileXlsIcon,
  OpenAI.FileSpreadsheet,
);
export const FileText = icon(
  Lucide.FileText,
  FileTextIcon,
  OpenAI.FileDocument,
);
export const FileType2 = icon(Lucide.FileType2, FilePdfIcon, OpenAI.Document);
export const GitCompare = icon(
  Lucide.GitCompare,
  GitDiffIcon,
  OpenAI.Compare,
  TreeUpDownRightIcon,
);
export const Globe = icon(Lucide.Globe, GlobeIcon, OpenAI.Globe);
export const GraduationCap = icon(
  Lucide.GraduationCap,
  GraduationCapIcon,
  OpenAI.Graduate,
);
export const Handshake = icon(Lucide.Handshake, HandshakeIcon);
export const Headset = icon(Lucide.Headset, HeadsetIcon, OpenAI.Headphones);
export const History = icon(
  Lucide.History,
  ClockCounterClockwiseIcon,
  OpenAI.History,
);
export const ImagePlus = icon(
  Lucide.ImagePlus,
  ImageSquareIcon,
  OpenAI.ImageSquare,
  ShapesUploadIcon,
);
export const Layers = icon(Lucide.Layers, StackIcon, OpenAI.Stack, SkillsIcon);
export const LayoutGrid = icon(Lucide.LayoutGrid, SquaresFourIcon, OpenAI.Grid);
export const Link2 = icon(Lucide.Link2, LinkSimpleIcon, OpenAI.Link);
export const ListChecks = icon(Lucide.ListChecks, ListChecksIcon, OpenAI.Tasks);
export const LockKeyhole = icon(
  Lucide.LockKeyhole,
  LockKeyIcon,
  OpenAI.LockKeyHole,
);
export const LogOut = icon(Lucide.LogOut, SignOutIcon, OpenAI.Logout);
export const Mail = icon(Lucide.Mail, EnvelopeSimpleIcon, OpenAI.Mail);
export const MapPin = icon(Lucide.MapPin, MapPinIcon, OpenAI.MapPin);
export const Megaphone = icon(Lucide.Megaphone, MegaphoneIcon);
export const Menu = icon(Lucide.Menu, ListIcon, OpenAI.Menu);
export const Monitor = icon(Lucide.Monitor, DesktopIcon, OpenAI.Desktop);
export const Moon = icon(Lucide.Moon, MoonIcon, OpenAI.Moon);
export const Paintbrush = icon(
  Lucide.Paintbrush,
  PaintBrushIcon,
  OpenAI.ColorTheme,
);
export const Palette = icon(Lucide.Palette, PaletteIcon, OpenAI.ColorTheme);
export const PanelsTopLeft = icon(
  Lucide.PanelsTopLeft,
  BrowsersIcon,
  OpenAI.MenuSidebar,
);
export const Paperclip = icon(
  Lucide.Paperclip,
  PaperclipIcon,
  OpenAI.Paperclip,
);
export const Pause = icon(Lucide.Pause, PauseIcon, OpenAI.Pause);
export const PenTool = icon(Lucide.PenTool, PenNibIcon, OpenAI.Pens);
export const Pencil = icon(Lucide.Pencil, PencilIcon, OpenAI.Pencil);
export const Play = icon(Lucide.Play, PlayIcon, OpenAI.Play);
export const Plus = icon(Lucide.Plus, PlusIcon, OpenAI.Plus);
export const RefreshCw = icon(
  Lucide.RefreshCw,
  ArrowsClockwiseIcon,
  OpenAI.Reload,
);
export const RotateCcw = icon(
  Lucide.RotateCcw,
  ArrowCounterClockwiseIcon,
  OpenAI.ArrowRotateCcw,
);
export const Rows2 = icon(Lucide.Rows2, RowsIcon, OpenAI.TableRowFilled);
export const Rows3 = icon(Lucide.Rows3, ListDashesIcon, OpenAI.Tasks);
export const Rows4 = icon(Lucide.Rows4, ListBulletsIcon, OpenAI.TableFilled);
export const Save = icon(Lucide.Save, FloppyDiskIcon);
export const Search = icon(Lucide.Search, MagnifyingGlassIcon, OpenAI.Search);
export const Server = icon(Lucide.Server, HardDrivesIcon, OpenAI.Storage);
export const Settings = icon(Lucide.Settings, GearIcon, OpenAI.Settings);
export const Settings2 = icon(
  Lucide.Settings2,
  SlidersIcon,
  OpenAI.SettingsSlider,
);
export const Shield = icon(Lucide.Shield, ShieldIcon);
export const ShieldCheck = icon(
  Lucide.ShieldCheck,
  ShieldCheckIcon,
  OpenAI.ShieldCheck,
);
export const SlidersHorizontal = icon(
  Lucide.SlidersHorizontal,
  SlidersHorizontalIcon,
  OpenAI.DataControls,
);
export const Smartphone = icon(
  Lucide.Smartphone,
  DeviceMobileIcon,
  OpenAI.Mobile,
);
export const Stethoscope = icon(
  Lucide.Stethoscope,
  StethoscopeIcon,
  OpenAI.Health,
);
export const StickyNote = icon(Lucide.StickyNote, NoteIcon, OpenAI.Notepad);
export const Sun = icon(Lucide.Sun, SunIcon, OpenAI.Sun);
export const Trash2 = icon(Lucide.Trash2, TrashIcon, OpenAI.Trash);
export const Truck = icon(Lucide.Truck, TruckIcon);
export const Undo2 = icon(Lucide.Undo2, ArrowUUpLeftIcon, OpenAI.Undo);
export const Unplug = icon(Lucide.Unplug, PlugsIcon, OpenAI.LinkDisabledBold);
export const Upload = icon(Lucide.Upload, UploadIcon, OpenAI.FileUpload);
export const UserRound = icon(Lucide.UserRound, UserIcon, OpenAI.User);
export const UsersRound = icon(Lucide.UsersRound, UsersIcon, OpenAI.Users);
export const Waves = icon(Lucide.Waves, WavesIcon, OpenAI.Wave);
export const Workflow = icon(
  Lucide.Workflow,
  FlowArrowIcon,
  OpenAI.Branch,
  TreeDownRightIcon,
);
export const X = icon(Lucide.X, XIcon, OpenAI.X);
