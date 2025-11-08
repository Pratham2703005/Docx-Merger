interface MergeButtonProps {
  fileCount: number;
  merging: boolean;
  progress: number;
  onMerge: () => void;
}

export const MergeButton = ({ fileCount, merging, progress, onMerge }: MergeButtonProps) => {
  if (fileCount === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-xl p-4 md:p-6 w-full">
      <button
        onClick={onMerge}
        disabled={merging}
        className={`w-full py-3 md:py-4 px-6 rounded-xl font-bold text-white text-base md:text-lg transition-all duration-200 ${
          merging
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 hover:shadow-2xl transform hover:scale-[1.02] active:scale-[0.98]'
        }`}
      >
        {merging ? (
          <span className="flex items-center justify-center gap-3">
            <svg
              className="animate-spin h-5 w-5 md:h-6 md:w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Merging... {progress}%</span>
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Merge {fileCount} File{fileCount > 1 ? 's' : ''} into One Document</span>
          </span>
        )}
      </button>

      {merging && (
        <div className="mt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600 font-medium">Processing...</span>
            <span className="text-sm text-indigo-600 font-bold">{progress}%</span>
          </div>
          <div className="bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
            <div
              className="bg-linear-to-r from-indigo-500 to-purple-500 h-full transition-all duration-300 ease-out rounded-full shadow-lg"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
