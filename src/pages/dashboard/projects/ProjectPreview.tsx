import { ImagePlus } from "lucide-react";

interface ProjectPreviewProps {
  imageUrl?: string;
  title: string;
}

export function ProjectPreview({ imageUrl, title }: ProjectPreviewProps) {
  return (
    <div className="project-preview">
      {imageUrl ? (
        <img src={imageUrl} alt={title} className="project-preview-image" />
      ) : (
        <div className="project-preview-placeholder">
          <ImagePlus size={24} aria-hidden="true" />
          <span>No project image uploaded</span>
        </div>
      )}
    </div>
  );
}
