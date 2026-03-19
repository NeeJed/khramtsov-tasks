import type { JSX } from "react";
import FolderClose from "./icons/FolderClose";
import FolderOpen from "./icons/FolderOpen";
import File from "./icons/File";
import JS from "./icons/JS";
import TSX from "./icons/TSX";

export type IconName = "file" | "folder-close" | "folder-open" | "js" | "tsx";

export type IconSize = "sm" | "md";

export const icons: Record<IconName, JSX.Element> = {
  file: <File />,
  "folder-open": <FolderOpen />,
  "folder-close": <FolderClose />,
  js: <JS />,
  tsx: <TSX />,
};
