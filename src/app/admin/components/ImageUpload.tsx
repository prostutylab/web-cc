"use client";

import { useRef, useState } from "react";
import { Upload, X, ImageIcon, Loader2 } from "lucide-react";

interface ImageUploadProps {
  /** The name of the hidden input that holds the final ImageKit URL */
  name: string;
  /** Pre-existing URL when editing a record */
  defaultValue?: string;
  /** ImageKit folder to upload into, e.g. "/cc-web/members" */
  folder?: string;
  /** Whether the URL is required (adds required attr to hidden input) */
  required?: boolean;
  /** Hint shown below the dropzone */
  hint?: string;
  /** Square crop mode for logos */
  aspectSquare?: boolean;
}

type UploadState = "idle" | "uploading" | "done" | "error";

export default function ImageUpload({
  name,
  defaultValue = "",
  folder = "/cc-web/uploads",
  required = false,
  hint,
  aspectSquare = false,
}: ImageUploadProps) {
  const [url, setUrl] = useState(defaultValue);
  const [state, setState] = useState<UploadState>(defaultValue ? "done" : "idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const uploadFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please select an image file.");
      setState("error");
      return;
    }

    setState("uploading");
    setErrorMsg("");

    const body = new FormData();
    body.append("file", file);
    body.append("folder", folder);

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Upload failed");
      setUrl(json.url);
      setState("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Upload failed");
      setState("error");
    }
  };

  const handleFiles = (files: FileList | null) => {
    if (files && files[0]) uploadFile(files[0]);
  };

  const clear = () => {
    setUrl("");
    setState("idle");
    setErrorMsg("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const zoneClass = [
    "relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200",
    aspectSquare ? "aspect-square max-w-[180px]" : "h-36 w-full",
    dragging
      ? "border-blue-400 bg-blue-50"
      : state === "error"
      ? "border-red-300 bg-red-50"
      : "border-gray-200 bg-gray-50 hover:border-blue-300 hover:bg-blue-50/40",
  ].join(" ");

  return (
    <div className="space-y-3">
      {/* Hidden input carries the URL into the form */}
      <input
        type="hidden"
        name={name}
        value={url}
        required={required}
      />

      {state === "done" && url ? (
        /* Preview */
        <div className={`relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50 ${aspectSquare ? "w-[180px] h-[180px]" : "h-36 w-full"}`}>
          <img
            src={url}
            alt="Uploaded"
            className={`w-full h-full ${aspectSquare ? "object-contain p-4" : "object-cover"}`}
          />
          <button
            type="button"
            onClick={clear}
            className="absolute top-2 right-2 p-1 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
            title="Remove and re-upload"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-black/40 px-2 py-1">
            <p className="text-white text-[10px] truncate">{url}</p>
          </div>
        </div>
      ) : (
        /* Dropzone */
        <div
          className={zoneClass}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
        >
          {state === "uploading" ? (
            <>
              <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
              <p className="text-sm text-blue-600 font-medium">
                Converting &amp; uploading…
              </p>
            </>
          ) : (
            <>
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                {state === "error" ? (
                  <ImageIcon className="w-5 h-5 text-red-400" />
                ) : (
                  <Upload className="w-5 h-5 text-gray-400" />
                )}
              </div>
              <div className="text-center px-4">
                {state === "error" ? (
                  <p className="text-sm text-red-500 font-medium">{errorMsg}</p>
                ) : (
                  <>
                    <p className="text-sm font-semibold text-gray-600">
                      Click to upload
                      <span className="font-normal text-gray-400"> or drag &amp; drop</span>
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      PNG, JPG, WEBP, AVIF — auto-converted to WebP
                    </p>
                  </>
                )}
              </div>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>
      )}

      {hint && (
        <p className="text-xs text-gray-400">{hint}</p>
      )}
    </div>
  );
}
