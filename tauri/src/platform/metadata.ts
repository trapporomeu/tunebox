import { getVersion } from '@tauri-apps/api/app';
import { invoke } from '@tauri-apps/api/core';
import type { PlatformMetadata } from '@/platform/types';

export const tauriMetadata: PlatformMetadata = {
  async getVersion(): Promise<string> {
    try {
      return await getVersion();
    } catch (error) {
      console.error('Failed to get version:', error);
      return '0.1.0';
    }
  },
  async getMcpShimPath(): Promise<string | null> {
    try {
      return await invoke<string | null>('mcp_shim_path');
    } catch (error) {
      console.error('Failed to find the MCP shim:', error);
      return null;
    }
  },
  isTauri: true,
};
