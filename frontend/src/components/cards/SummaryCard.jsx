import React from 'react';
import { LuTrash2 } from 'react-icons/lu';
import { getInitials } from '../../utils/helper';

const SummaryCard = ({
  colors,
  role,
  topicsToFocus,
  experience,
  questions,
  description,
  lastUpdated,
  onSelect,
  onDelete
}) => {
  const topicText = Array.isArray(topicsToFocus)
    ? topicsToFocus.join(', ')
    : (topicsToFocus || '');

  const qCount = Array.isArray(questions)
    ? questions.length
    : (typeof questions === 'number'
        ? questions
        : (parseInt(questions, 10) || 0));

  const expNum = Number.isNaN(Number(experience)) ? experience : Number(experience);

  return (
    <div
      className="cursor-pointer rounded-3xl border border-blue-100/60 bg-white/90 backdrop-blur-sm shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all overflow-hidden"
      onClick={onSelect}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between p-5 text-white bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600"
        style={
          colors?.bgcolor
            ? {
                background: `linear-gradient(135deg, ${colors.bgcolor} 0%, rgba(30,64,175,0.9) 60%, rgba(49,46,129,0.95) 100%)`
              }
            : undefined
        }
      >
        {/* Avatar + Title */}
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shadow-inner ring-1 ring-white/20 bg-white/20"
          >
            {getInitials(role)}
          </div>

          <div>
            <h2 className="text-lg font-semibold drop-shadow-lg">
              {role}
            </h2>
            <p className="text-sm text-white/85 line-clamp-1">{topicText}</p>
          </div>
        </div>

        {/* Delete Button */}
        <button
          className="text-white/80 hover:text-red-200 transition"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          aria-label="Delete session"
          type="button"
        >
          <LuTrash2 size={20} />
        </button>
      </div>

      {/* Body */}
      <div className="p-5 space-y-4">
        {/* Info pills (blue family) */}
        <div className="flex flex-wrap gap-3 text-xs">
          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-800 font-medium shadow-sm">
            Experience: {expNum} {Number(expNum) === 1 ? 'Year' : 'Years'}
          </span>
          <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 font-medium shadow-sm">
            {qCount} Q&A
          </span>
          <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-800 font-medium shadow-sm">
            Updated: {lastUpdated}
          </span>
        </div>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>
    </div>
  );
};

export default SummaryCard;
