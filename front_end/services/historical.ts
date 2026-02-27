import api from './request';
import { HistoryRecord } from '../types';

export const getHistoryRecords = async (days: number): Promise<HistoryRecord[]> => {
  try {
    const response = await api.get(`/record/recent?days=${days}`);
    // 直接获取 response.data，因为后端返回的是 List 数组
    const rawData = response.data;

    if (Array.isArray(rawData)) {
      return rawData.map((item: any) => ({
        ...item,
        // 容错处理：确保即使后端字段名偶有波动，前端也能拿到数量
        changeQuantity: item.changeQuantity || item['c changeQuantity'] || 0,
        // 确保金额是数字
        alterval: Math.abs(item.alterval || 0) 
      }));
    }
    return [];
  } catch (error) {
    console.error('获取历史记录失败:', error);
    return [];
  }
};