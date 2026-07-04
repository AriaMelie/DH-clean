import { openCloudinaryWidget } from "@/lib/cloudinary";

interface CloudinaryUploadButtonProps {
  onUpload: (url: string) => void;
  children?: React.ReactNode;
}

export default function CloudinaryUploadButton({ onUpload, children }: CloudinaryUploadButtonProps) {
  const handleClick = () => {
    openCloudinaryWidget(onUpload);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="px-3 py-2 bg-purple-600 text-white border border-purple-700 hover:bg-purple-700 flex items-center gap-1 text-sm cursor-pointer"
    >
      {children || "Cloud Upload"}
    </button>
  );
}
