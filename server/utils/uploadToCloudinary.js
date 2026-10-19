import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import sharp from "sharp"; // image compressor package

export const uploadToCloudinary = async (
  fileBuffer,
  folderName,
  resourceType = "image",
) => {
  //compress image
  const compressedBuffer = await sharp(fileBuffer)
    .rotate()
    .resize({
      width: 1200,
      height: 1200,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 80 })
    .toBuffer();

  // upload compressed image
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folderName,
        resource_type: resourceType,
        format: "webp",
      },
      (error, result) => {
        if (result) resolve(result);
        else reject(error);
      },
    );
    streamifier.createReadStream(compressedBuffer).pipe(uploadStream);
  });
};
