import { api } from '@/shared/api';

export type HomeData = { apiStatus: 'ok' | 'indisponible' };

export async function homeLoader(): Promise<HomeData> {
  const { data } = await api.GET('/api/health');
  return { apiStatus: data?.status === 'ok' ? 'ok' : 'indisponible' };
}
