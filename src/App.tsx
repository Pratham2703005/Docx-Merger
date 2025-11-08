import { useState, useRef } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import type { FileWithPreview } from './types';
import { mergeDocxFiles } from './utils/docxMerger';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { FileList } from './components/FileList';
import { MergeButton } from './components/MergeButton';

const App = () => {
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [merging, setMerging] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (selectedFiles) {
      const newFiles: FileWithPreview[] = [];
      
      for (const file of Array.from(selectedFiles)) {
        const isDocx = file.name.endsWith('.docx');
        
        if (isDocx) {
          newFiles.push({
            file,
            id: `${file.name}-${Date.now()}-${Math.random()}`,
            isPdf: false,
            order: files.length + newFiles.length
          });
        } else {
          alert(`File "${file.name}" is not a .docx file. Please convert PDFs to DOCX first.`);
        }
      }
      
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const clearAllFiles = () => {
    setFiles([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleReorder = (reorderedFiles: FileWithPreview[]) => {
    setFiles(reorderedFiles);
  };

  const handleMerge = async () => {
    if (files.length === 0) {
      alert('Please select at least one .docx file');
      return;
    }

    setMerging(true);
    setProgress(0);

    try {
      // All files are already DOCX, just merge them
      await mergeDocxFiles(files, setProgress);
      
      setTimeout(() => {
        alert(`Successfully merged ${files.length} documents!`);
        clearAllFiles();
        setMerging(false);
        setProgress(0);
      }, 500);
    } catch (error) {
      console.error('Error merging documents:', error);
      alert(`Error merging documents: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setMerging(false);
      setProgress(0);
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-100 p-4 md:p-8 invert ">
        <div className="max-w-7xl mx-auto">
          <Header />

          <div className={`grid ${files.length === 0 ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'} gap-4 md:gap-6`}>
            <div className="space-y-4 md:space-y-6">
              <FileUpload 
                onFileSelect={handleFileSelect} 
                inputRef={fileInputRef} 
              />
              
              <MergeButton
                fileCount={files.length}
                merging={merging}
                progress={progress}
                onMerge={handleMerge}
              />
            </div>
            
            <div className="space-y-4 md:space-y-6">
              <FileList
                files={files}
                onRemove={removeFile}
                onClearAll={clearAllFiles}
                disabled={merging}
                onReorder={handleReorder}
              />
            </div>
          </div>
          
        </div>
      </div>
    </DndProvider>
  );
};

export default App;
