export async function uploadToCloudinary(file: File): Promise<string> {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "dqy5ubmde";
  const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "Session39";
  const folder = import.meta.env.VITE_CLOUDINARY_FOLDER || "Session39";
  if (!cloudName || !preset) throw new Error("Chưa cấu hình Cloudinary");

  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", preset);
  if (folder) form.append("folder", folder);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: form,
    }
  );
  if (!res.ok) throw new Error("Upload thất bại");
  const data = await res.json();
  return data.secure_url as string;
}
