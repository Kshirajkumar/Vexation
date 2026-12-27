import { ApiRequestLike, ApiResponseLike, handleAiFlirtRequest } from '../../server/aiEngine';

export default async function handler(req: ApiRequestLike, res: ApiResponseLike): Promise<void> {
  await handleAiFlirtRequest(req, res);
}
