import { ResponseData, ResponseType } from '../models';

export function formatResponseByType(type: ResponseType, res: ResponseData) {
  if (type === 'details') {
    return res;
  }
  if (type === 'short') {
    return {
      data: res.data,
      code: res.code,
      is_error: res.is_error,
    };
  }
  if (type === 'status_code') {
    return {
      code: res.code,
    };
  }
  return res;
}
