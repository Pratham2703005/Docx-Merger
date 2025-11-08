import { useCallback } from 'react';
import type { FileWithPreview } from '../types';
import DraggableFileItem from './DraggableFileItem';

interface FileListProps {
  files: FileWithPreview[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
  disabled: boolean;
  onReorder: (files: FileWithPreview[]) => void;
}

export const FileList = ({ files, onRemove, onClearAll, disabled, onReorder }: FileListProps) => {
  const moveFile = useCallback(
    (dragIndex: number, hoverIndex: number) => {
      const newFiles = [...files];
      const draggedFile = newFiles[dragIndex];
      newFiles.splice(dragIndex, 1);
      newFiles.splice(hoverIndex, 0, draggedFile);
      
      // Update order property
      const reorderedFiles = newFiles.map((file, idx) => ({
        ...file,
        order: idx,
      }));
      
      onReorder(reorderedFiles);
    },
    [files, onReorder]
  );

  if (files.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-xl p-4 md:p-6 mb-6 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 pb-4 border-b border-gray-200">
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-gray-800">
            Selected Files
          </h2>
          <p className="text-xs md:text-sm text-gray-500 mt-1">
            {files.length} file{files.length > 1 ? 's' : ''} • Drag to reorder
          </p>
        </div>
        <button
          onClick={onClearAll}
          className="px-4 py-2 text-sm font-medium text-red-600 hover:text-white hover:bg-red-600 border border-red-600 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={disabled}
        >
          Clear All
        </button>
      </div>

      <div className="mb-3 text-xs md:text-sm text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg p-3 flex items-start gap-2">
        <svg className="w-5 h-5 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
        <span><strong>Tip:</strong> Drag and drop files to reorder them before merging</span>
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {files.map((fileItem, index) => (
          <DraggableFileItem
            key={fileItem.id}
            file={fileItem}
            index={index}
            moveFile={moveFile}
            removeFile={onRemove}
            disabled={disabled}
          />
        ))}
      </div>
    </div>
  );
};
