import { ApiRequestLike, ApiResponseLike, handleAiPopupRequest } from '../../server/aiEngine';

export default async function handler(req: ApiRequestLike, res: ApiResponseLike): Promise<void> {
  await handleAiPopupRequest(req, res);
}
