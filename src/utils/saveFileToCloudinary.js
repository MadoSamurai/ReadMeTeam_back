import { v2 as cloudinary } from 'cloudinary';
import createError from 'http-errors';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const saveFileToCloudinary = (file, folder = 'articles') => {
  if (!file?.buffer) {
    throw createError(400, 'File buffer is missing');
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (error, result) => {
        if (error) {
          return reject(createError(502, 'Failed to upload image to Cloudinary'));
        }
        resolve(result.secure_url);
      }
    );

    stream.end(file.buffer);
  });
};