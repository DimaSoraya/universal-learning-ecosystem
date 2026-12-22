"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const STEM_SUBJECTS = [
  { slug: "mathematics", name: "Mathematics" },
  { slug: "physics", name: "Physics" },
  { slug: "chemistry", name: "Chemistry" },
  { slug: "biology", name: "Biology" },
  { slug: "computer-science", name: "Computer Science" },
  { slug: "engineering", name: "Engineering" },
  { slug: "earth-space-science", name: "Earth & Space Science" },
];

export default function UploadPage() {
  const [title, setTitle] = useState("");
  const [subjectSlug, setSubjectSlug] = useState("physics");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const supabase = createClient();

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title.trim()) return;

    setUploading(true);
    setMessage("");
    setFileUrl(null);

    const fileName = `${Date.now()}-${file.name}`;
    const { data, error: uploadError } = await supabase.storage
      .from("learning-assets")
      .upload(fileName, file);

    if (uploadError) {
      setMessage(`Gagal upload file: ${uploadError.message}`);
      setUploading(false);
      return;
    }

    const { data: publicUrlData } = supabase.storage
      .from("learning-assets")
      .getPublicUrl(data.path);

    const uploadedUrl = publicUrlData.publicUrl;
    const fileExt = file.name.split(".").pop()?.toLowerCase() || "file";

    const { error: dbError } = await supabase.from("learning_assets").insert({
      title: title.trim(),
      subject_slug: subjectSlug,
      file_url: uploadedUrl,
      file_type: fileExt,
    });

    if (dbError) {
      setMessage(`File terunggah, tapi gagal simpan ke database: ${dbError.message}`);
      setUploading(false);
      return;
    }

    setFileUrl(uploadedUrl);
    setTitle("");
    setFile(null);
    setMessage("File berhasil diunggah dan tersimpan di database.");
    setUploading(false);
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Upload Materi / Soal</h1>

      <form onSubmit={handleUpload} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Judul Materi</label>
          <input
            type="text"
            required
            placeholder="Contoh: Persamaan Gas Ideal + Pembahasan"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="block w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Subjek</label>
          <select
            value={subjectSlug}
            onChange={(e) => setSubjectSlug(e.target.value)}
            className="block w-full border p-2 rounded bg-white"
          >
            {STEM_SUBJECTS.map((subject) => (
              <option key={subject.slug} value={subject.slug}>
                {subject.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Pilih File</label>
          <input
            type="file"
            required
            accept=".pdf,.html,.png,.jpg,.jpeg,.docx"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="block w-full border p-2 rounded"
          />
        </div>

        <button
          type="submit"
          disabled={!file || !title.trim() || uploading}
          className="px-4 py-2 bg-indigo-600 text-white rounded disabled:opacity-50"
        >
          {uploading ? "Mengunggah..." : "Upload & Simpan"}
        </button>
      </form>

      {message && <p className="mt-4 text-sm font-medium">{message}</p>}

      {fileUrl && (
        <div className="mt-4 p-3 bg-gray-100 rounded text-sm break-all">
          <p className="font-semibold mb-1">Link file:</p>
          <a
            href={fileUrl}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 underline"
          >
            {fileUrl}
          </a>
        </div>
      )}
    </div>
  );
}