import path from 'path';
import crypto from 'crypto';
import multer from 'multer';
import cloudinary from '../config/cloudinary.js';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXTS = new Set(['.pdf', '.jpg', '.jpeg', '.png']);
const ALLOWED_MIMES = new Set(['application/pdf', 'image/jpeg', 'image/png']);

function sanitizeFilename(originalName) {
  const ext = path.extname(originalName).toLowerCase();
  const base = path
    .basename(originalName, ext)
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 50);
  const suffix = crypto.randomBytes(6).toString('hex');
  return `${base || 'doc'}_${suffix}${ext}`;
}

function hasValidSignature(buffer, ext) {
  if (!buffer || buffer.length < 4) return false;
  // PDF: %PDF
  if (ext === '.pdf') {
    return buffer.subarray(0, 4).toString('ascii') === '%PDF';
  }
  // JPEG: FF D8 FF
  if (ext === '.jpg' || ext === '.jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  // PNG: 89 50 4E 47
  if (ext === '.png') {
    return buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
  }
  return false;
}

export const uploadDocuments = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE, files: 6 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTS.has(ext) || !ALLOWED_MIMES.has(file.mimetype)) {
      return cb(new Error('Only PDF, JPG, JPEG, and PNG files are allowed.'));
    }
    cb(null, true);
  },
}).array('documents', 6);

export async function uploadBuffersToCloudinary(files = [], folder = 'ssse/documents') {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  const hasCloudinary = Boolean(CLOUDINARY_CLOUD_NAME && CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET);
  const uploaded = [];

  for (const file of files) {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!hasValidSignature(file.buffer, ext)) {
      throw new Error(`Invalid file signature for "${file.originalname}".`);
    }

    const sanitizedName = sanitizeFilename(file.originalname);
    if (!hasCloudinary) {
      uploaded.push({
        url: '',
        publicId: '',
        originalName: sanitizedName,
        mimeType: file.mimetype,
        size: file.size,
      });
      continue;
    }

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          public_id: ext === '.pdf' ? sanitizedName : path.basename(sanitizedName, ext),
          resource_type: ext === '.pdf' ? 'raw' : 'image',
        },
        (error, res) => {
          if (error) return reject(error);
          resolve(res);
        }
      );
      stream.end(file.buffer);
    });

    uploaded.push({
      url: result.secure_url,
      publicId: result.public_id,
      originalName: sanitizedName,
      mimeType: file.mimetype,
      size: file.size,
    });
  }
  return uploaded;
}
