export interface FileWithPreview {
  file: File;
  id: string;
  isPdf?: boolean;
  order: number;
}

export interface DragItem {
  id: string;
  index: number;
}
