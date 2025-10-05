declare const CMS: any;

declare global {
  interface Window {
    CMS_MANUAL_INIT?: boolean;
    CMS?: any;
  }
}

export {};
