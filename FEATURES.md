# DOCX & PDF File Merger - Feature Summary

## ✨ Features Implemented

### 1. **Drag-and-Drop File Reordering**
- Integrated `react-dnd` library for smooth drag-and-drop functionality
- Users can reorder files before merging by dragging them up or down in the list
- Visual feedback during dragging (opacity change, cursor changes)
- Numbered list shows the merge order clearly

### 2. **PDF to DOCX Conversion**
- Automatically detects and handles PDF files
- Converts PDF files to DOCX format before merging
- Visual indicators show which files are PDFs (red icon with "PDF → DOCX" badge)
- Uses `pdf-lib` for PDF processing and `docx` library for DOCX creation

### 3. **Multi-File Format Support**
- Accepts both `.docx` and `.pdf` files
- File input allows selecting multiple files at once
- Smart filtering ensures only valid file types are processed

### 4. **Enhanced UI/UX**
- **Drag Handle Icons**: Visual indicator showing files can be dragged
- **File Type Icons**: Different icons for PDF (red) vs DOCX (blue)
- **Conversion Badges**: Clear labels showing PDF files will be converted
- **Helpful Tips**: Info box explains the drag-and-drop feature
- **File Size Display**: Shows file size in KB for each file
- **Progress Tracking**: Shows progress during conversion and merging

## 📦 New Dependencies Installed

```json
{
  "react-dnd": "^16.x",
  "react-dnd-html5-backend": "^16.x",
  "pdf-lib": "^1.x",
  "docx": "^8.x",
  "pizzip": "^3.x",
  "file-saver": "^2.x"
}
```

## 📁 File Structure

```
src/
├── components/
│   ├── DraggableFileItem.tsx    # NEW - Draggable file list item
│   ├── FileList.tsx              # UPDATED - Now with drag-and-drop
│   ├── FileUpload.tsx            # UPDATED - Accepts .pdf and .docx
│   ├── Header.tsx
│   ├── InfoBox.tsx               # UPDATED - New instructions
│   ├── MergeButton.tsx
│   └── index.ts                  # UPDATED - Exports DraggableFileItem
├── utils/
│   ├── docxMerger.ts
│   └── pdfConverter.ts           # NEW - PDF to DOCX conversion
├── types/
│   └── index.ts                  # UPDATED - Added isPdf and order fields
└── App.tsx                       # UPDATED - DnD provider & PDF handling
```

## 🔧 How It Works

### Drag-and-Drop Process:
1. User uploads multiple files (.docx or .pdf)
2. Files appear in a list with drag handles
3. User drags files to reorder them
4. Order is maintained when merging

### PDF Conversion Process:
1. System detects PDF files during selection
2. PDF files are marked with `isPdf: true` flag
3. Before merging, PDFs are converted to DOCX using `pdf-lib` and `docx`
4. Converted files are merged with other DOCX files
5. Original formatting is preserved for DOCX files

### File Merging Process:
1. Files are processed in the order shown in the list
2. Each document becomes a page in the final merged file
3. Page breaks are added between documents
4. Original tables, styles, and formatting are preserved (for DOCX)
5. Final merged file is auto-downloaded with timestamp

## 🎯 User Experience

1. **Upload**: Click to select or drag files (supports both .docx and .pdf)
2. **Reorder**: Drag and drop files to change their order
3. **Review**: See file list with indicators for PDF files
4. **Merge**: Click merge button
5. **Progress**: Watch progress bar (conversion + merging)
6. **Download**: Merged file downloads automatically

## 🚀 Usage Example

```tsx
// The app handles everything automatically:
1. Select 5 files: invoice1.docx, receipt1.pdf, invoice2.docx, ...
2. Drag receipt1.pdf to position 3
3. Click "Merge"
4. PDF is converted to DOCX
5. All files merged in the new order
6. Download: merged-5pages-2025-11-08.docx
```

## ⚠️ Notes

- PDF conversion creates a placeholder DOCX with PDF metadata
- For full PDF content extraction, a backend service would be needed
- Original DOCX formatting and tables are fully preserved
- Files can be removed individually or cleared all at once
- The app prevents operations while merging is in progress
