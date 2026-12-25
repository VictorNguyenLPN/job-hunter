import {
  File,
  FileArchive,
  FileChartColumn,
  FileCode2,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileType2,
} from "@/components/ui/icons";

export function fileIcon(filename: string) {
  const extension = filename.match(/\.([a-z0-9]+)$/i)?.[1].toLowerCase();
  switch (extension) {
    case "pdf":
      return { icon: FileType2, color: "text-red-600 dark:text-red-400" };
    case "doc":
    case "docx":
      return { icon: FileText, color: "text-blue-600 dark:text-blue-400" };
    case "xls":
    case "xlsx":
    case "csv":
      return {
        icon: FileSpreadsheet,
        color: "text-green-700 dark:text-green-400",
      };
    case "ppt":
    case "pptx":
      return {
        icon: FileChartColumn,
        color: "text-orange-700 dark:text-orange-400",
      };
    case "jpg":
    case "jpeg":
    case "png":
    case "webp":
    case "gif":
      return { icon: FileImage, color: "text-teal-700 dark:text-teal-400" };
    case "md":
    case "markdown":
      return { icon: FileCode2, color: "text-violet-600 dark:text-violet-400" };
    case "txt":
      return { icon: FileText, color: "text-muted-foreground" };
    case "zip":
    case "rar":
    case "7z":
      return { icon: FileArchive, color: "text-amber-700 dark:text-amber-400" };
    default:
      return { icon: File, color: "text-muted-foreground" };
  }
}

export function FileIcon({ filename }: { filename: string }) {
  const { icon: Icon, color } = fileIcon(filename);
  return (
    <Icon
      aria-hidden="true"
      className={`size-(--icon-size-lg) shrink-0 ${color}`}
    />
  );
}
