// App.tsx

import { useState, type ReactNode } from "react";
import "./styles.css";
import { icons } from "./icon";

const data = [
  {
    id: 1,
    name: "node_modules",
    children: [
      {
        id: 2,
        name: "storybook",
        children: [
          {
            id: 3,
            name: "index.js",
          },
          {
            id: 4,
            name: "package.json",
          },
          {
            id: 5,
            name: "README.md",
          },
        ],
      },
    ],
  },
  {
    id: 6,
    name: "public",
    children: [
      {
        id: 7,
        name: "index.html",
      },
    ],
  },
  {
    id: 8,
    name: "src",
    children: [
      {
        id: 9,
        name: "App.tsx",
      },
      {
        id: 10,
        name: "index.tsx",
      },
    ],
  },
  {
    id: 11,
    name: "package.json",
  },
  {
    id: 12,
    name: "README.md",
  },
  {
    id: 13,
    name: "tsconfig.json",
  },
];

interface ITreeProps {
  id: number;
  name: string;
  children?: ITreeProps[];
  open?: boolean;
}

export const Tree = ({ id, name, children, open }: ITreeProps) => {
  const [isFolded, setIsFolded] = useState(open !== undefined ? !open : true);

  const onFileSelect = (file: Element) => {
    clearSelection();
    file.classList.contains("selected")
      ? file.classList.remove("selected")
      : file.classList.add("selected");
  };

  const clearSelection = () => {
    const selectedFile = document.getElementsByClassName("selected");
    if (selectedFile.length > 0) selectedFile[0].classList.remove("selected");
  };

  const onExpand = () => {
    setIsFolded((prev) => !prev);
  };

  const checkIconType = (
    name: string,
    isFolded: boolean,
    children?: ITreeProps[]
  ) => {
    if (isFolder(children)) {
      return isFolded ? icons["folder-close"] : icons["folder-open"];
    }
    const ext = name.split(".").pop();
    switch (ext) {
      case "tsx":
        return icons.tsx;
      case "js":
        return icons.js;
      default:
        return icons.file;
    }
  };

  const isFolder = (children?: ITreeProps[]) => {
    return Array.isArray(children) && children.length > 0;
  };

  return (
    <div className="tree" title={name}>
      <div
        className={`${isFolded ? "title folded" : "title"}`}
        onClick={(e) => {
          if (isFolder(children)) {
            onExpand();
          } else {
            onFileSelect(e.currentTarget);
          }
        }}
      >
        {checkIconType(name, isFolded, children)}
        {name}
      </div>
      {isFolder(children) && !isFolded && (
        <div className="next-level">
          {children?.map((item) => (
            <Tree
              key={item.id}
              id={item.id}
              name={item.name}
              children={item.children}
              open={false}
            ></Tree>
          ))}
        </div>
      )}
    </div>
  );
};

export default function Task8() {
  return data.map((item) => (
    <Tree
      key={item.id}
      id={item.id}
      name={item.name}
      children={item.children}
      open={false}
    />
  ));
}
