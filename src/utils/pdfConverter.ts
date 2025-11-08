import { PDFDocument } from 'pdf-lib';
import { Document, Packer, Paragraph, TextRun } from 'docx';

export const convertPdfToDocx = async (pdfFile: File): Promise<Blob> => {
  try {
    const arrayBuffer = await pdfFile.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    
    const pageCount = pdfDoc.getPageCount();
    const sections = [];

    // Note: PDF to DOCX conversion with full formatting is complex
    // This creates a basic structure. For production, consider a backend service
    for (let i = 0; i < pageCount; i++) {
      const page = pdfDoc.getPage(i);
      const { width, height } = page.getSize();
      
      // Create a paragraph indicating this was a PDF page
      sections.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `[Converted from PDF - Page ${i + 1}]`,
              italics: true,
              color: '666666',
            }),
          ],
          spacing: { after: 200 },
        })
      );

      // Add a note about the page dimensions
      sections.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `Original PDF page size: ${Math.round(width)} x ${Math.round(height)} points`,
              size: 16,
              color: '999999',
            }),
          ],
          spacing: { after: 400 },
        })
      );

      // Add page break after each page except the last one
      if (i < pageCount - 1) {
        sections.push(
          new Paragraph({
            children: [new TextRun({ text: '', break: 1 })],
            pageBreakBefore: true,
          })
        );
      }
    }

    const doc = new Document({
      sections: [
        {
          properties: {},
          children: sections,
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    return blob;
  } catch (error) {
    console.error('Error converting PDF to DOCX:', error);
    throw new Error('Failed to convert PDF to DOCX. The PDF might be corrupted or password-protected.');
  }
};

// Alternative: Create a placeholder DOCX for PDF files
export const createPdfPlaceholderDocx = async (pdfFile: File): Promise<Blob> => {
  const arrayBuffer = await pdfFile.arrayBuffer();
  const pdfDoc = await PDFDocument.load(arrayBuffer);
  const pageCount = pdfDoc.getPageCount();

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: `PDF File: ${pdfFile.name}`,
                bold: true,
                size: 28,
              }),
            ],
            spacing: { after: 300 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `This document was converted from a PDF file.`,
                size: 24,
              }),
            ],
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Original file: ${pdfFile.name}`,
                size: 20,
              }),
            ],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Number of pages: ${pageCount}`,
                size: 20,
              }),
            ],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `File size: ${(pdfFile.size / 1024).toFixed(2)} KB`,
                size: 20,
              }),
            ],
            spacing: { after: 400 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'Note: For full PDF content preservation, consider using a dedicated PDF to DOCX conversion service.',
                italics: true,
                color: '666666',
                size: 18,
              }),
            ],
          }),
        ],
      },
    ],
  });

  return await Packer.toBlob(doc);
};
