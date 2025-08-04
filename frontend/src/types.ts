export interface SandboxFile {
  name: string;
  content: string;
  path: string;
}

export interface BuildResult {
  success: boolean;
  error?: string;
  buildId: string;
}