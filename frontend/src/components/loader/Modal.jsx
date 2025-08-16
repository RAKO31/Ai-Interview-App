import React from 'react'

const Modal = ({
  children,
  isOpen,
  onClose,
  title,
  hideHeader
}) => {
  if (!isOpen) return null; // Ensure it only renders when open

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-transparent">
      {/* Modal Content */}
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-lg mx-4">
        
        {/* Modal Header */}
        {!hideHeader && (
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          </div>
        )}

        {/* Close Button */}
        <button
          type="button"
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          onClick={onClose}
        >
          <svg
            className="w-4 h-4"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1l6 6m0 0l6 6M7 7l6-6M7 7l-6 6"
            />
          </svg>
        </button>

        {/* Modal Body */}
        <div className="px-6 py-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
