"use client";

import { useState } from "react";
import { Plus, Trash2, ChevronUp, ChevronDown, Link as LinkIcon } from "lucide-react";

export type BlockType = "h1" | "h2" | "h3" | "paragraph" | "link" | "divider";

export interface TextBlock {
  id: string;
  type: "h1" | "h2" | "h3" | "paragraph";
  text: string;
}
export interface LinkBlock {
  id: string;
  type: "link";
  text: string;
  url: string;
}
export interface DividerBlock {
  id: string;
  type: "divider";
}
export type ContentBlock = TextBlock | LinkBlock | DividerBlock;

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

const TYPE_LABELS: Record<BlockType, string> = {
  h1: "Heading 1",
  h2: "Heading 2",
  h3: "Heading 3",
  paragraph: "Paragraph",
  link: "Link",
  divider: "Divider",
};

const TYPE_COLORS: Record<BlockType, string> = {
  h1: "bg-purple-100 text-purple-700",
  h2: "bg-blue-100 text-blue-700",
  h3: "bg-cyan-100 text-cyan-700",
  paragraph: "bg-gray-100 text-gray-600",
  link: "bg-green-100 text-green-700",
  divider: "bg-orange-100 text-orange-700",
};

interface BlockEditorProps {
  name: string;
  initialBlocks?: ContentBlock[];
}

export default function BlockEditor({ name, initialBlocks = [] }: BlockEditorProps) {
  const [blocks, setBlocks] = useState<ContentBlock[]>(initialBlocks);
  const [showAddMenu, setShowAddMenu] = useState(false);

  const addBlock = (type: BlockType) => {
    const id = uid();
    let block: ContentBlock;
    if (type === "divider") {
      block = { id, type: "divider" };
    } else if (type === "link") {
      block = { id, type: "link", text: "", url: "" };
    } else {
      block = { id, type, text: "" };
    }
    setBlocks((prev) => [...prev, block]);
    setShowAddMenu(false);
  };

  const remove = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    setBlocks((prev) => {
      const arr = [...prev];
      [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
      return arr;
    });
  };

  const moveDown = (index: number) => {
    setBlocks((prev) => {
      if (index === prev.length - 1) return prev;
      const arr = [...prev];
      [arr[index], arr[index + 1]] = [arr[index + 1], arr[index]];
      return arr;
    });
  };

  const updateText = (id: string, text: string) => {
    setBlocks((prev) =>
      prev.map((b) =>
        b.id === id && b.type !== "divider" ? { ...b, text } : b
      )
    );
  };

  const updateUrl = (id: string, url: string) => {
    setBlocks((prev) =>
      prev.map((b) => (b.id === id && b.type === "link" ? { ...b, url } : b))
    );
  };

  const inputClass = (multiline = false) =>
    `w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-shadow ${
      multiline ? "min-h-[100px]" : ""
    }`;

  return (
    <div className="space-y-2">
      {/* Hidden serialised value submitted with the form */}
      <input type="hidden" name={name} value={JSON.stringify(blocks)} />

      {blocks.length === 0 && (
        <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 text-sm">
          No blocks yet — add one below
        </div>
      )}

      {blocks.map((block, index) => (
        <div
          key={block.id}
          className="border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm"
        >
          {/* Block header */}
          <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-200">
            <span
              className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${TYPE_COLORS[block.type]}`}
            >
              {TYPE_LABELS[block.type]}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => moveUp(index)}
                disabled={index === 0}
                className="p-1 rounded text-gray-400 hover:text-gray-700 disabled:opacity-30 transition-colors"
                title="Move up"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => moveDown(index)}
                disabled={index === blocks.length - 1}
                className="p-1 rounded text-gray-400 hover:text-gray-700 disabled:opacity-30 transition-colors"
                title="Move down"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => remove(block.id)}
                className="p-1 rounded text-red-400 hover:text-red-600 transition-colors"
                title="Delete block"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Block body */}
          <div className="p-4">
            {block.type === "divider" ? (
              <div className="flex items-center gap-3 text-gray-400 text-xs">
                <div className="flex-1 h-px bg-gray-300" />
                <span>Horizontal Divider</span>
                <div className="flex-1 h-px bg-gray-300" />
              </div>
            ) : block.type === "link" ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={block.text}
                  onChange={(e) => updateText(block.id, e.target.value)}
                  placeholder="Link text (e.g. Visit Website)"
                  className={inputClass()}
                />
                <div className="flex items-center gap-2">
                  <LinkIcon className="w-4 h-4 text-gray-400 shrink-0" />
                  <input
                    type="url"
                    value={block.url}
                    onChange={(e) => updateUrl(block.id, e.target.value)}
                    placeholder="https://example.com"
                    className={inputClass()}
                  />
                </div>
              </div>
            ) : (
              <textarea
                value={block.text}
                onChange={(e) => updateText(block.id, e.target.value)}
                placeholder={
                  block.type === "paragraph"
                    ? "Write your paragraph here..."
                    : `${TYPE_LABELS[block.type]} text`
                }
                className={inputClass(block.type === "paragraph")}
                rows={block.type === "paragraph" ? 4 : 2}
              />
            )}
          </div>
        </div>
      ))}

      {/* Add block menu */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowAddMenu((v) => !v)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors w-full justify-center"
        >
          <Plus className="w-4 h-4" />
          Add Block
        </button>

        {showAddMenu && (
          <div className="absolute bottom-full mb-2 left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg p-3 z-10">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">
              Choose block type
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(TYPE_LABELS) as BlockType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => addBlock(type)}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors text-left ${TYPE_COLORS[type]} hover:opacity-80`}
                >
                  {TYPE_LABELS[type]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
