"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { ImageCropDialog } from "./ImageCropDialog";

type Props = {
  name: string;
  defaultValue?: string | null;
  aspect?: number;
};

const ACCEPTED = /^image\/(png|jpeg|webp|gif|svg\+xml)$/;

export function ImageUpload({ name, defaultValue, aspect = 16 / 7 }: Props) {
  const [url, setUrl] = useState<string>(defaultValue ?? "");
  const [status, setStatus] = useState<"idle" | "uploading" | "error">("idle");
  const [error, setError] = useState<string>("");
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dragCounter = useRef(0);

  useEffect(() => {
    return () => {
      if (cropSrc) URL.revokeObjectURL(cropSrc);
    };
  }, [cropSrc]);

  function handleFile(file: File) {
    setError("");
    if (!ACCEPTED.test(file.type)) {
      setError("Unsupported file type");
      setStatus("error");
      return;
    }
    if (file.type === "image/svg+xml") {
      void uploadBlob(file, file.name);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setCropSrc(objectUrl);
  }

  async function uploadBlob(blob: Blob, filename = "image.jpg") {
    setStatus("uploading");
    setError("");
    const fd = new FormData();
    fd.append("file", blob, filename);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (!res.ok) {
        const data = await res.json().catch(() => ({ error: "Upload failed" }));
        setError(data.error ?? "Upload failed");
        setStatus("error");
        return;
      }
      const data = (await res.json()) as { url: string };
      setUrl(data.url);
      setStatus("idle");
    } catch {
      setError("Upload failed");
      setStatus("error");
    }
  }

  function clear() {
    setUrl("");
    setStatus("idle");
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  }

  function onDragEnter(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    dragCounter.current++;
    if (e.dataTransfer?.types?.includes("Files")) setDragging(true);
  }
  function onDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
  }
  function onDragLeave(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    dragCounter.current = Math.max(0, dragCounter.current - 1);
    if (dragCounter.current === 0) setDragging(false);
  }
  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    dragCounter.current = 0;
    setDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  }

  const zoneBorder = dragging
    ? "border-[#01fefa] bg-[#01fefa]/5"
    : "border-zinc-700 bg-zinc-950";

  return (
    <div className="space-y-2">
      <input type="hidden" name={name} value={url} />
      <div
        onDragEnter={onDragEnter}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`relative flex cursor-pointer items-center gap-4 rounded-md border border-dashed p-4 transition ${zoneBorder}`}
      >
        <div className="flex h-24 w-36 shrink-0 items-center justify-center overflow-hidden rounded-md border border-zinc-800 bg-zinc-900 text-xs text-zinc-500">
          {url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="" className="h-full w-full object-cover" />
          ) : (
            <span>No image</span>
          )}
        </div>
        <div className="flex-1 space-y-1 text-sm">
          <p className="font-medium text-zinc-100">
            {dragging ? "Drop image to upload" : "Drag & drop an image here"}
          </p>
          <p className="text-xs text-zinc-400">
            or{" "}
            <span className="text-[#01fefa] underline-offset-2 hover:underline">
              click to browse
            </span>
          </p>
          <p className="pt-1 text-xs text-zinc-500">PNG, JPG, WebP, GIF, SVG — max 5MB</p>
          <div className="flex items-center gap-3 pt-1 text-xs">
            {status === "uploading" && <span className="text-zinc-400">Uploading…</span>}
            {status === "error" && <span className="text-red-400">{error}</span>}
            {url && status === "idle" && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  clear();
                }}
                className="text-red-400 underline-offset-2 hover:underline"
              >
                Remove image
              </button>
            )}
          </div>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
          onClick={(e) => e.stopPropagation()}
          className="hidden"
        />
      </div>
      {cropSrc && (
        <ImageCropDialog
          imageSrc={cropSrc}
          aspect={aspect}
          onCancel={() => {
            URL.revokeObjectURL(cropSrc);
            setCropSrc(null);
            if (inputRef.current) inputRef.current.value = "";
          }}
          onConfirm={async (blob) => {
            const local = cropSrc;
            setCropSrc(null);
            if (local) URL.revokeObjectURL(local);
            await uploadBlob(blob, "cropped.jpg");
            if (inputRef.current) inputRef.current.value = "";
          }}
        />
      )}
    </div>
  );
}
