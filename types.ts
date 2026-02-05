
export interface YupooImage {
  id: string;
  thumbnailUrl: string;
  originUrl: string;
  filename: string;
  selected: boolean;
}

export interface ExtractionResult {
  albumTitle: string;
  images: YupooImage[];
}

export enum AppState {
  IDLE = 'IDLE',
  PASTING_HTML = 'PASTING_HTML',
  EXTRACTING = 'EXTRACTING',
  VIEWING = 'VIEWING',
  DOWNLOADING = 'DOWNLOADING',
  ERROR = 'ERROR'
}
