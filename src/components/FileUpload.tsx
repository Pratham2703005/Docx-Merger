interface FileUploadProps {
  onFileSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export const FileUpload = ({ onFileSelect, inputRef }: FileUploadProps) => {
  return (
    <div className="bg-white rounded-xl shadow-xl p-4 md:p-6 mb-6 w-full hover:shadow-2xl transition-shadow duration-300">
      <div className="border-2 border-dashed border-indigo-300 rounded-xl p-6 md:p-10 text-center hover:border-indigo-500 hover:bg-indigo-50/50 transition-all duration-300">
        <input
          ref={inputRef}
          type="file"
          accept=".docx"
          multiple
          onChange={onFileSelect}
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="cursor-pointer inline-flex flex-col items-center"
        >
          <div className="mb-4 p-4 bg-indigo-100 rounded-full">
            <svg
              className="w-12 h-12 md:w-16 md:h-16 text-indigo-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
          </div>
          <span className="text-base md:text-xl font-semibold text-gray-800 mb-2">
            Click to select .docx files
          </span>
          <span className="text-xs md:text-sm text-gray-500 mb-3">
            or drag and drop here
          </span>
          <div className="mt-2 px-4 py-2 bg-red-50 border border-red-200 rounded-lg max-w-md">
            <span className="text-xs md:text-sm text-red-700 font-medium flex items-center justify-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span>PDF files: Convert to DOCX first</span>
            </span>
          </div>
          <span className="text-xs text-gray-400 mt-2 max-w-md px-4">
            Use Word, Google Docs, or smallpdf.com to preserve tables and formatting
          </span>
        </label>
      </div>
    </div>
  );
};
