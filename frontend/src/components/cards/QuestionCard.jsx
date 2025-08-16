import React, { useEffect, useRef, useState } from "react";
import { LuChevronDown, LuPin, LuPinOff, LuSparkles } from "react-icons/lu";
import AIResponsePreview from "../../pages/InterviewPrep/components/AIResponsePreview.jsx";

const QuestionCard = ({
  question,
  answer,
  onLearnMore,
  isPinned,
  onTogglePin,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [height, setHeight] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    if (isExpanded && contentRef.current) {
      setHeight(contentRef.current.scrollHeight + 10);
    } else {
      setHeight(0);
    }
  }, [isExpanded]);

  const toggleExpand = () => setIsExpanded(!isExpanded);

  return (
    <div className="bg-white rounded-2xl mb-4 overflow-hidden shadow-md shadow-gray-100 border border-gray-100/70 transition-all">
      {/* Top Row: Question + Actions */}
      <div className="flex items-start justify-between py-4 px-5">
        {/* Question */}
        <div className="flex flex-col gap-2 w-full">
          <div className="flex items-start gap-2.5">
            <span className="text-xs md:text-sm font-semibold text-gray-400">
              Q
            </span>
            <h3
              className="text-sm md:text-[15px] font-medium text-gray-800 cursor-pointer"
              onClick={toggleExpand}
            >
              {question}
            </h3>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 ml-4">
          {/* Pin Button */}
          <button
            className="flex items-center gap-1.5 text-xs text-indigo-700 font-medium bg-indigo-50 px-3 py-1.5 rounded-lg border border-transparent hover:border-indigo-200 hover:bg-indigo-100 hover:text-indigo-800 shadow-sm hover:shadow transition-all"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePin();
            }}
          >
            {isPinned ? (
              <LuPinOff className="w-4 h-4" />
            ) : (
              <LuPin className="w-4 h-4" />
            )}
          </button>

          {/* Learn More Button (✨ improved) */}
          <button
            className="flex items-center gap-1.5 text-xs font-medium text-white px-4 py-1.5 rounded-full 
              bg-gradient-to-r from-cyan-500 to-blue-500 
              hover:from-cyan-600 hover:to-blue-600 
              shadow-md hover:shadow-lg 
              transition-all duration-200"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(true);
              onLearnMore();
            }}
          >
            <LuSparkles className="w-4 h-4 text-white" />
            <span className="hidden md:inline">Learn More</span>
          </button>

          {/* Expand Toggle */}
          <button
            className="text-gray-400 hover:text-gray-500 cursor-pointer transition-colors"
            onClick={toggleExpand}
          >
            <LuChevronDown
              size={20}
              className={`transform transition-transform duration-300 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Answer */}
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: `${height}px` }}
      >
        <div
          ref={contentRef}
          className="px-5 py-3 rounded-lg text-gray-700 bg-gray-50"
        >
            <AIResponsePreview content={answer} />
          </div>
        </div>
      </div>
  );
};

export default QuestionCard;
