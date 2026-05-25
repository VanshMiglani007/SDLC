"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";

export default function UploadPanel({
  projectId,
  onUploaded,
}: {
  projectId: string;
  onUploaded: () => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) {
      return;
    }

    setUploading(true);
    setMessage(null);

    const uploads = Array.from(files).map(async (file) => {
      const path = `${projectId}/${Date.now()}-${file.name}`;
      const { error } = await supabase.storage
        .from("project-files")
        .upload(path, file, { upsert: false });

      if (error) {
        throw error;
      }

      await supabase.from("project_files").insert({
        project_id: projectId,
        name: file.name,
        path,
        size: file.size,
        type: file.type,
      });
    });

    try {
      await Promise.all(uploads);
      setMessage("Files uploaded successfully.");
      onUploaded();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Upload failed";
      setMessage(errorMessage);
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  return (
    <div className="glass rounded-3xl p-6">
      <h3 className="text-lg font-semibold text-white">Upload assets</h3>
      <p className="mt-2 text-sm text-slate-400">
        Add requirements, specs, screenshots, source code, or API docs.
      </p>
      <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/70 bg-slate-900/40 px-6 py-8 text-sm text-slate-300">
        <input
          className="hidden"
          type="file"
          multiple
          onChange={handleUpload}
          disabled={uploading}
        />
        <span>{uploading ? "Uploading..." : "Click to upload files"}</span>
      </label>
      {message && <p className="mt-3 text-xs text-teal-300">{message}</p>}
    </div>
  );
}
