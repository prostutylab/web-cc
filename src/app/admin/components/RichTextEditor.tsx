"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import LinkExtension from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Editor } from "@tiptap/react";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Link as LinkIcon,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Code,
  Minus,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Highlighter,
  Undo,
  Redo,
  Unlink,
} from "lucide-react";

interface RichTextEditorProps {
  name: string;
  defaultValue?: string;
  placeholder?: string;
  minHeight?: number;
}

/* ── Toolbar button ── */
function Btn({
  onClick,
  active,
  disabled,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={[
        "flex items-center justify-center w-7 h-7 rounded-md transition-all",
        active
          ? "bg-blue-100 text-blue-700"
          : "text-gray-500 hover:bg-gray-100 hover:text-gray-800",
        disabled ? "opacity-30 pointer-events-none" : "",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

/* ── Divider ── */
function Divider() {
  return <div className="w-px h-5 bg-gray-200 mx-0.5 shrink-0" />;
}

/* ── Link input popover ── */
function LinkInput({
  onSet,
  onClose,
  initial,
}: {
  onSet: (url: string) => void;
  onClose: () => void;
  initial: string;
}) {
  const [val, setVal] = useState(initial);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    ref.current?.focus();
    ref.current?.select();
  }, []);

  const submit = () => {
    const t = val.trim();
    onSet(t ? (t.startsWith("http") ? t : `https://${t}`) : "");
  };

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50">
      <LinkIcon className="w-3.5 h-3.5 text-gray-400 shrink-0" />
      <input
        ref={ref}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") { e.preventDefault(); submit(); }
          if (e.key === "Escape") onClose();
        }}
        placeholder="https://example.com"
        className="text-sm outline-none w-52 text-gray-700"
      />
      <button type="button" onClick={submit} className="text-xs font-semibold text-primary hover:text-primary-hover whitespace-nowrap">Set</button>
      <button type="button" onClick={onClose} className="text-xs text-gray-400 hover:text-gray-600">Cancel</button>
    </div>
  );
}

/* ── Floating bubble toolbar ──
   Appears above the text selection. Uses ProseMirror coordsAtPos.
   ──────────────────────────────────────────────────────────────── */
function BubbleToolbar({ editor }: { editor: Editor }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const [showLink, setShowLink] = useState(false);

  useEffect(() => {
    const update = () => {
      const { from, to } = editor.state.selection;
      if (from === to || !ref.current) { setPos(null); return; }

      // Get bounding rect of the selection start in the editor DOM
      const view = editor.view;
      const start = view.coordsAtPos(from);
      const end = view.coordsAtPos(to);
      const editorRect = view.dom.closest(".rte-scroll-anchor")?.getBoundingClientRect()
        ?? view.dom.getBoundingClientRect();

      const midX = (start.left + end.left) / 2;
      const top = start.top - editorRect.top - 48; // 48px above selection
      const left = midX - editorRect.left;

      setPos({ top, left });
    };

    editor.on("selectionUpdate", update);
    editor.on("focus", update);
    editor.on("blur", () => setPos(null));

    return () => {
      editor.off("selectionUpdate", update);
      editor.off("focus", update);
      editor.off("blur", () => setPos(null));
    };
  }, [editor]);

  if (!pos) return null;

  const setLink = (url: string) => {
    if (!url) editor.chain().focus().unsetLink().run();
    else editor.chain().focus().setLink({ href: url }).run();
    setShowLink(false);
  };

  const currentLink = editor.getAttributes("link").href ?? "";

  const BubBtn = ({
    onClick,
    active,
    title: t,
    children: ch,
  }: {
    onClick: () => void;
    active?: boolean;
    title?: string;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      title={t}
      onMouseDown={(e) => { e.preventDefault(); onClick(); }}
      className={`w-7 h-7 flex items-center justify-center rounded text-[13px] transition-colors ${
        active ? "bg-white/20 text-white" : "text-white/70 hover:text-white hover:bg-white/10"
      }`}
    >
      {ch}
    </button>
  );

  return (
    <div
      ref={ref}
      style={{ position: "absolute", top: pos.top, left: pos.left, transform: "translateX(-50%)", zIndex: 50 }}
    >
      {showLink ? (
        <LinkInput initial={currentLink} onSet={setLink} onClose={() => setShowLink(false)} />
      ) : (
        <div className="flex items-center gap-0.5 px-2 py-1.5 bg-gray-900 rounded-xl shadow-2xl border border-white/10 whitespace-nowrap">
          <BubBtn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")} title="Bold">
            <Bold className="w-3.5 h-3.5" />
          </BubBtn>
          <BubBtn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")} title="Italic">
            <Italic className="w-3.5 h-3.5" />
          </BubBtn>
          <BubBtn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive("underline")} title="Underline">
            <UnderlineIcon className="w-3.5 h-3.5" />
          </BubBtn>
          <BubBtn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive("strike")} title="Strikethrough">
            <Strikethrough className="w-3.5 h-3.5" />
          </BubBtn>
          <BubBtn onClick={() => editor.chain().focus().toggleHighlight().run()} active={editor.isActive("highlight")} title="Highlight">
            <Highlighter className="w-3.5 h-3.5" />
          </BubBtn>
          <div className="w-px h-4 bg-white/20 mx-0.5" />
          <BubBtn onClick={() => setShowLink(true)} active={editor.isActive("link")} title="Link">
            <LinkIcon className="w-3.5 h-3.5" />
          </BubBtn>
          {editor.isActive("link") && (
            <BubBtn onClick={() => editor.chain().focus().unsetLink().run()} title="Remove link">
              <Unlink className="w-3.5 h-3.5" />
            </BubBtn>
          )}
          <div className="w-px h-4 bg-white/20 mx-0.5" />
          <BubBtn
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            active={editor.isActive("heading", { level: 2 })}
            title="Heading 2"
          >
            <span className="font-bold text-micro">H2</span>
          </BubBtn>
          <BubBtn
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            active={editor.isActive("heading", { level: 3 })}
            title="Heading 3"
          >
            <span className="font-bold text-micro">H3</span>
          </BubBtn>
        </div>
      )}
    </div>
  );
}

/* ── Main editor ── */
export default function RichTextEditor({
  name,
  defaultValue = "",
  placeholder = "Write your article here…",
  minHeight = 400,
}: RichTextEditorProps) {
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [html, setHtml] = useState(defaultValue);
  const [wordCount, setWordCount] = useState(0);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        codeBlock: { HTMLAttributes: { class: "rte-codeblock" } },
        blockquote: { HTMLAttributes: { class: "rte-blockquote" } },
      }),
      Underline,
      Highlight.configure({ multicolor: false }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      LinkExtension.configure({
        openOnClick: false,
        HTMLAttributes: { class: "rte-link", rel: "noopener noreferrer" },
      }),
      Placeholder.configure({
        placeholder,
        emptyEditorClass: "is-editor-empty",
      }),
    ],
    content: defaultValue,
    editorProps: {
      attributes: {
        class: "rte-body focus:outline-none",
        style: `min-height:${minHeight}px;`,
      },
    },
    onUpdate({ editor: ed }) {
      setHtml(ed.getHTML());
      setWordCount(countWords(ed.getText()));
    },
    immediatelyRender: false,
  });

  const setLink = useCallback(
    (url: string) => {
      if (!editor) return;
      if (!url) editor.chain().focus().unsetLink().run();
      else editor.chain().focus().setLink({ href: url }).run();
    },
    [editor]
  );

  const currentLink = editor?.getAttributes("link").href ?? "";

  if (!editor) return null;

  return (
    <div className="rte-wrapper border border-gray-200 rounded-xl overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-shadow">
      <input type="hidden" name={name} value={html} />

      {/* ── Sticky toolbar ── */}
      <div className="sticky top-0 z-20 flex flex-wrap items-center gap-0.5 px-3 py-2 bg-white border-b border-gray-100">
        <Btn onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} title="Undo (Ctrl+Z)">
          <Undo className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} title="Redo (Ctrl+Y)">
          <Redo className="w-4 h-4" />
        </Btn>
        <Divider />
        <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} active={editor.isActive("heading", { level: 1 })} title="Heading 1">
          <Heading1 className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive("heading", { level: 2 })} title="Heading 2">
          <Heading2 className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive("heading", { level: 3 })} title="Heading 3">
          <Heading3 className="w-4 h-4" />
        </Btn>
        <Divider />
        <Btn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")} title="Bold (Ctrl+B)">
          <Bold className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")} title="Italic (Ctrl+I)">
          <Italic className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive("underline")} title="Underline (Ctrl+U)">
          <UnderlineIcon className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive("strike")} title="Strikethrough">
          <Strikethrough className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleHighlight().run()} active={editor.isActive("highlight")} title="Highlight">
          <Highlighter className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleCode().run()} active={editor.isActive("code")} title="Inline code">
          <Code className="w-4 h-4" />
        </Btn>
        <Divider />
        {/* Link toolbar button */}
        <div className="relative">
          <Btn onClick={() => setShowLinkInput((v) => !v)} active={editor.isActive("link") || showLinkInput} title="Link">
            <LinkIcon className="w-4 h-4" />
          </Btn>
          {showLinkInput && (
            <div className="absolute top-full left-0 mt-2 z-30">
              <LinkInput
                initial={currentLink}
                onSet={(url) => { setLink(url); setShowLinkInput(false); }}
                onClose={() => setShowLinkInput(false)}
              />
            </div>
          )}
        </div>
        {editor.isActive("link") && (
          <Btn onClick={() => editor.chain().focus().unsetLink().run()} title="Remove link">
            <Unlink className="w-4 h-4" />
          </Btn>
        )}
        <Divider />
        <Btn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive("bulletList")} title="Bullet list">
          <List className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive("orderedList")} title="Numbered list">
          <ListOrdered className="w-4 h-4" />
        </Btn>
        <Divider />
        <Btn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive("blockquote")} title="Blockquote">
          <Quote className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={editor.isActive("codeBlock")} title="Code block">
          <span className="font-mono text-micro font-bold">{`</>`}</span>
        </Btn>
        <Btn onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Horizontal rule">
          <Minus className="w-4 h-4" />
        </Btn>
        <Divider />
        <Btn onClick={() => editor.chain().focus().setTextAlign("left").run()} active={editor.isActive({ textAlign: "left" })} title="Align left">
          <AlignLeft className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().setTextAlign("center").run()} active={editor.isActive({ textAlign: "center" })} title="Align center">
          <AlignCenter className="w-4 h-4" />
        </Btn>
        <Btn onClick={() => editor.chain().focus().setTextAlign("right").run()} active={editor.isActive({ textAlign: "right" })} title="Align right">
          <AlignRight className="w-4 h-4" />
        </Btn>
      </div>

      {/* ── Editor + bubble menu wrapper ── */}
      <div className="relative px-6 py-5 bg-white rte-scroll-anchor">
        <BubbleToolbar editor={editor} />
        <EditorContent editor={editor} />
      </div>

      {/* ── Footer: word / char count ── */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-4 text-micro text-gray-400">
        <span>{wordCount} words</span>
        <span>{html.replace(/<[^>]*>/g, "").length} characters</span>
      </div>
    </div>
  );
}

function countWords(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}
