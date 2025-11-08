import PizZip from 'pizzip';
import { saveAs } from 'file-saver';
import type { FileWithPreview } from '../types';

export const mergeDocxFiles = async (
  files: FileWithPreview[],
  onProgress: (progress: number) => void
): Promise<void> => {
  if (files.length === 0) {
    throw new Error('Please select at least one .docx file');
  }

  onProgress(0);

  // Read all files as ArrayBuffers
  const fileBuffers = await Promise.all(
    files.map(async ({ file }) => {
      const buffer = await file.arrayBuffer();
      return { buffer, name: file.name };
    })
  );

  onProgress(30);

  // Process the first document as the base
  const firstDoc = new PizZip(fileBuffers[0].buffer);
  const firstDocXml = firstDoc.file('word/document.xml')?.asText();
  
  if (!firstDocXml) {
    throw new Error('Could not read the first document');
  }

  // Extract the body content from first document
  const bodyMatch = firstDocXml.match(/<w:body>([\s\S]*)<\/w:body>/);
  if (!bodyMatch) {
    throw new Error('Could not find body in first document');
  }

  let mergedBodyContent = bodyMatch[1];
  
  // Remove the last sectPr (section properties) from first doc
  mergedBodyContent = mergedBodyContent.replace(/<w:sectPr>[\s\S]*?<\/w:sectPr>\s*$/, '');

  onProgress(50);

  // Merge content from remaining documents
  for (let i = 1; i < fileBuffers.length; i++) {
    const zip = new PizZip(fileBuffers[i].buffer);
    const docXml = zip.file('word/document.xml')?.asText();
    
    if (!docXml) {
      console.warn(`Could not read document ${fileBuffers[i].name}`);
      continue;
    }

    // Extract body content
    const match = docXml.match(/<w:body>([\s\S]*)<\/w:body>/);
    if (match) {
      let content = match[1];
      // Remove sectPr from this document (except for the last document)
      if (i < fileBuffers.length - 1) {
        content = content.replace(/<w:sectPr>[\s\S]*?<\/w:sectPr>\s*$/, '');
      }
      
      // Add a page break before each new document's content
      const pageBreak = '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
      mergedBodyContent += pageBreak + content;
    }

    onProgress(50 + (i / fileBuffers.length) * 40);
  }

  // Reconstruct the final document XML
  const finalDocXml = firstDocXml.replace(
    /<w:body>[\s\S]*<\/w:body>/,
    `<w:body>${mergedBodyContent}</w:body>`
  );

  // Update the document.xml in the zip
  firstDoc.file('word/document.xml', finalDocXml);

  onProgress(95);

  // Generate the final merged docx file
  const mergedBlob = firstDoc.generate({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  });

  // Save the file
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  saveAs(mergedBlob, `merged-${files.length}pages-${timestamp}.docx`);

  onProgress(100);
};
