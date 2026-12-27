import { ApiRequestLike, ApiResponseLike, handleHealthRequest } from '../server/aiEngine';

export default async function handler(req: ApiRequestLike, res: ApiResponseLike): Promise<void> {
  await handleHealthRequest(req, res);
}
