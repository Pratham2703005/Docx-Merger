export const Header = () => {
  return (
    <div className="text-center mb-8 md:mb-12">
      <div className="inline-block mb-4 p-4 bg-white rounded-full shadow-lg">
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
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
          />
        </svg>
      </div>
      <h1 className="text-3xl md:text-5xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
        DOCX File Merger
      </h1>
      <p className="text-gray-600 text-sm md:text-lg max-w-2xl mx-auto px-4">
        Merge multiple .docx files into a single document while preserving formatting, tables, and styles
      </p>
    </div>
  );
};
