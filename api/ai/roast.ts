import { ApiRequestLike, ApiResponseLike, handleAiRoastRequest } from '../../server/aiEngine';

export default async function handler(req: ApiRequestLike, res: ApiResponseLike): Promise<void> {
  await handleAiRoastRequest(req, res);
}
