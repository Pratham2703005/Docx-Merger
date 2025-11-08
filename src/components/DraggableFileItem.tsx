import { useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import type { Identifier, XYCoord } from 'dnd-core';
import type { FileWithPreview } from '../types';

interface DraggableFileItemProps {
  file: FileWithPreview;
  index: number;
  moveFile: (dragIndex: number, hoverIndex: number) => void;
  removeFile: (id: string) => void;
  disabled: boolean;
}

interface DragItem {
  index: number;
  id: string;
  type: string;
}

const DraggableFileItem = ({ file, index, moveFile, removeFile, disabled }: DraggableFileItemProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const [{ handlerId }, drop] = useDrop<DragItem, void, { handlerId: Identifier | null }>({
    accept: 'file',
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId(),
      };
    },
    hover(item: DragItem, monitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = (clientOffset as XYCoord).y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      moveFile(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: 'file',
    item: () => {
      return { id: file.id, index };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    canDrag: !disabled,
  });

  drag(drop(ref));

  return (
    <div
      ref={ref}
      data-handler-id={handlerId}
      className={`flex items-center justify-between p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-indigo-50 border-2 border-transparent hover:border-indigo-200 transition-all duration-200 ${
        isDragging ? 'opacity-50 scale-95 shadow-lg' : 'opacity-100 scale-100'
      } ${disabled ? 'cursor-not-allowed' : 'cursor-move hover:shadow-md'}`}
    >
      <div className="flex items-center space-x-2 md:space-x-3 flex-1 min-w-0">
        {/* Drag Handle Icon */}
        <svg
          className={`w-4 h-4 md:w-5 md:h-5 ${disabled ? 'text-gray-300' : 'text-gray-400 hover:text-indigo-600'} shrink-0`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 8h16M4 16h16"
          />
        </svg>

        <span className="text-xs md:text-sm font-semibold text-indigo-600 bg-indigo-100 px-2 py-1 rounded shrink-0">
          #{index + 1}
        </span>

        {/* File Type Icon */}
        {file.isPdf ? (
          <svg
            className="w-5 h-5 md:w-6 md:h-6 text-red-500 shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
              clipRule="evenodd"
            />
          </svg>
        ) : (
          <svg
            className="w-5 h-5 md:w-6 md:h-6 text-blue-500 shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
              clipRule="evenodd"
            />
          </svg>
        )}

        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-xs md:text-sm text-gray-800 font-medium truncate">
            {file.file.name}
          </span>
          <span className="text-xs text-gray-500">
            {(file.file.size / 1024).toFixed(1)} KB
          </span>
        </div>

        {file.isPdf && (
          <span className="hidden sm:inline-block text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium shrink-0">
            PDF → DOCX
          </span>
        )}
      </div>

      <button
        onClick={() => removeFile(file.id)}
        className="ml-2 md:ml-4 p-2 text-red-500 hover:text-white hover:bg-red-500 rounded-lg transition-all duration-200 shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={disabled}
        title="Remove file"
      >
        <svg
          className="w-4 h-4 md:w-5 md:h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
};

export default DraggableFileItem;
