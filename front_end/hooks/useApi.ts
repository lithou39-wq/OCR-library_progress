
import { useState, useCallback } from 'react';
import { APIResponse } from '../types';

/**
 * @hook 通用 API 请求管理
 */
export function useApi<T>() {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (apiCall: () => Promise<APIResponse<T>>) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiCall();
      if (response.success) {
        setData(response.data || null);
        return response;
      } else {
        const errMsg = response.error || response.message || '操作失败';
        setError(errMsg);
        return response;
      }
    } catch (err: any) {
      const msg = err.message || '网络连接错误';
      setError(msg);
      return { success: false, error: msg } as APIResponse<T>;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, execute, setError };
}
