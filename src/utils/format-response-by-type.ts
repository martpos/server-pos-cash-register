import { ResponseData, ResponseType } from '../models';

export function formatResponseByType(type: ResponseType, res: ResponseData) {
  if (type === 'default') {
    return res;
  }
  if (type === 'normal') {
    return {
      data: res.data,
      code: res.code,
      is_error: res.is_error,
    };
  }
  if (type === 'messagedata') {
    return {
      code: res.code,
      data: res.data,
      message: res.message,
    };
  }
  if (type === 'message') {
    return {
      code: res.code,
      message: res.message,
    };
  }
  if (type === 'data') {
    return {
      code: res.code,
      data: res.data,
    };
  }
  if (type === 'code') {
    return {
      code: res.code,
    };
  }
  return res;
}
