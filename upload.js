const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const path = require("path");

// ✅ Configure Cloudinary
cloudinary.config({
  cloud_name: "dw5s9nvhe",
  api_key: "661197481446773",
  api_secret: "qEGcsZ7QU0VGIE-riZoTvqTxUm0",
});

// ✅ Folder to upload: src/components/assets
const assetsFolder = path.join(__dirname, "src", "components", "assets");

// 📤 Upload a single file to Cloudinary
const uploadFile = (filePath, cloudinaryFolder) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      filePath,
      { folder: cloudinaryFolder }, // Cloudinary folder structure
      (error, result) => {
        if (error) reject(error);
        else resolve(result.secure_url);
      }
    );
  });
};

// 🌀 Recursively upload all files inside the folder
const uploadFolderRecursive = async (folderPath, cloudinaryFolder) => {
  const items = fs.readdirSync(folderPath);

  for (const item of items) {
    const fullPath = path.join(folderPath, item);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      // 📁 If it's a subfolder, recurse
      await uploadFolderRecursive(fullPath, `${cloudinaryFolder}/${item}`);
    } else {
      // 📄 If it's a file, upload it
      console.log(`⬆️ Uploading: ${fullPath}`);
      try {
        const url = await uploadFile(fullPath, cloudinaryFolder);
        console.log(`✅ Uploaded: ${item}\n🌐 URL: ${url}\n`);
      } catch (err) {
        console.error("Failed to upload ${item}:", err.message);
      }
    }
  }
};

// 🚀 Start uploading
const startUpload = async () => {
  try {
    console.log(`📁 Uploading files from: ${assetsFolder}`);
    await uploadFolderRecursive(assetsFolder, "my_assets"); // "my_assets" is the folder name in Cloudinary
    console.log("🎉 All files uploaded successfully!");
  } catch (err) {
    console.error("❌ Upload failed:", err);
  }
};

startUpload();
