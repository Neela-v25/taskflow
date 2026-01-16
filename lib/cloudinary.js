export const uploadToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "attachments_unsigned");

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/auto/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!res.ok) {
    throw new Error("Cloudinary upload failed");
  }

  const data = await res.json();

  return {
    originalName: data.original_filename,
    publicId: data.public_id,
    resourceType: data.resource_type, // image | video | raw
    mimeType: file.type,
    size: data.bytes,
    url: data.secure_url,
  };
};
