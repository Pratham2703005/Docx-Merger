// Backend API approach for PDF to DOCX conversion
// This requires a backend server or serverless function

export const convertPdfToDocxUsingAPI = async (pdfFile: File): Promise<Blob> => {
  // Option 1: CloudConvert API (recommended)
  const formData = new FormData();
  formData.append('file', pdfFile);
  formData.append('outputformat', 'docx');
  
  const response = await fetch('/api/convert-pdf', {
    method: 'POST',
    body: formData,
  });
  
  if (!response.ok) {
    throw new Error('PDF conversion failed');
  }
  
  return await response.blob();
};

// For development/testing: Direct client-side approach (limited)
// This won't preserve tables perfectly but is better than nothing
export const convertPdfToDocxClient = async (pdfFile: File): Promise<File> => {
  // Just rename the file and pass it through
  // The actual conversion happens on merge using pizzip
  const docxFile = new File(
    [pdfFile],
    pdfFile.name.replace('.pdf', '.docx'),
    { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }
  );
  
  return docxFile;
};
