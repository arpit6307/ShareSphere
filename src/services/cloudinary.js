// src/services/cloudinary.js
import axios from 'axios';

const CLOUDINARY_UPLOAD_PRESET = 'ShareSphere'; // Apna preset yahan dalein
const CLOUDINARY_CLOUD_NAME = 'dnqkxcwg2';   // Apna cloud name yahan dalein

export const uploadImageToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

  try {
    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData
    );
    return response.data.secure_url; // Yeh image ka link return karega
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
};