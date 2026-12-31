"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";

const IMGBB_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
const MAX_SIZE = 5 * 1024 * 1024;

// An image URL input that can also be filled by uploading a file to ImgBB.
export default function ImageField({ label = "Image", defaultValue = "", required = false }) {
  const urlInput = useRef(null);
  const [uploading, setUploading] = useState(false);

  async function upload(event) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > MAX_SIZE) {
      input.value = "";
      toast.error("Choose an image smaller than 5 MB.");
      return;
    }
    setUploading(true);
    try {
      const body = new FormData();
      body.append("image", file);
      const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, { method: "POST", body });
      const result = await response.json();
      if (!response.ok || !result.data?.display_url) throw new Error("Upload failed");
      urlInput.current.value = result.data.display_url;
      toast.success("Image uploaded. Save the form to keep it.");
    } catch {
      toast.error("The image could not be uploaded. Try again or paste an image URL.");
    } finally {
      input.value = "";
      setUploading(false);
    }
  }

  return (
    <div className="full-field image-field">
      <label><span>{label} URL</span><input ref={urlInput} name="image" type="url" defaultValue={defaultValue} required={required} placeholder="https://..." /></label>
      {IMGBB_KEY && <label><span>{uploading ? "Uploading…" : "Or upload an image"}</span><input type="file" accept="image/*" onChange={upload} disabled={uploading} /></label>}
    </div>
  );
}
