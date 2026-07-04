export const CLOUDINARY_CONFIG = {
  cloudName: "dle7fxore",
  uploadPreset: "dhclean-upload",
};

export interface CloudinaryResult {
  event: string;
  info: {
    secure_url: string;
    public_id: string;
    width: number;
    height: number;
    format: string;
  };
}

export function openCloudinaryWidget(
  onUpload: (url: string) => void
): void {
  const widget = (window as any).cloudinary.createUploadWidget(
    {
      cloudName: CLOUDINARY_CONFIG.cloudName,
      uploadPreset: CLOUDINARY_CONFIG.uploadPreset,
      sources: ["local", "url", "camera"],
      multiple: false,
      maxImageFileSize: 5000000,
      folder: "cleaning-company",
    },
    (error: any, result: CloudinaryResult) => {
      if (!error && result && result.event === "success") {
        onUpload(result.info.secure_url);
      }
    }
  );
  widget.open();
}
