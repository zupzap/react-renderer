import axios from 'axios';
import { SandboxFile, BuildResult } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

export class SandboxService {
  async createSandbox(): Promise<string> {
    const response = await axios.post(`${API_BASE_URL}/sandbox`);
    return response.data.sandboxId;
  }

  async getSandboxFiles(sandboxId: string): Promise<SandboxFile[]> {
    const response = await axios.get(`${API_BASE_URL}/sandbox/${sandboxId}/files`);
    return response.data.files;
  }

  async updateSandboxFiles(sandboxId: string, files: SandboxFile[]): Promise<void> {
    await axios.put(`${API_BASE_URL}/sandbox/${sandboxId}/files`, { files });
  }

  async buildSandbox(sandboxId: string): Promise<BuildResult> {
    const response = await axios.post(`${API_BASE_URL}/sandbox/${sandboxId}/build`);
    return response.data;
  }
}