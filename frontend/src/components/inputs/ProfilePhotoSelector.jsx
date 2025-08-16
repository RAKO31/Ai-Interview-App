import React, { useRef, useState } from 'react';
import { LuUser, LuUpload, LuTrash } from "react-icons/lu";

function ProfilePhotoSelector({ image, setImage, preview, setPreview }) {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);

      const previewLink = URL.createObjectURL(file);
      setPreviewUrl(previewLink);

      if (setPreview) {
        setPreview(previewLink);
      }
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewUrl(null);

    if (setPreview) {
      setPreview(null);
    }

    inputRef.current.value = ''; // Clear input
  };

  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex flex-col items-center justify-center mb-4">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        <div className="flex flex-col items-center gap-2">
          <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-4xl">
            <LuUser />
          </div>
          <button
            type="button"
            onClick={onChooseFile}
            className="flex items-center gap-2 px-4 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            <LuUpload /> Upload Photo
          </button>
        </div>
      ) : (
        <div className="relative w-24 h-24 mb-2">
          <img
            src={preview || previewUrl}
            alt="Profile"
            className="rounded-full w-full h-full object-cover border border-gray-300"
          />
          <button
            type="button"
            onClick={handleRemoveImage}
            className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full text-sm hover:bg-red-600"
            title="Remove"
          >
            <LuTrash />
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfilePhotoSelector;
