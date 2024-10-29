import { FilterQuery } from 'mongoose';
import {
  OptionsDocumentResponse,
  ResponseDataDocument,
} from '../models/api-response.models';
import { responseFormatter } from '../utilities';

interface OptionsFindDocument<T> {
  options: OptionsDocumentResponse;
  filters?: FilterQuery<T>;
  messages?: { notFound?: string; found?: string; error?: string };
  defaultSelects?: string[];
}

export class FindDocumentMongo<ModelType = any, ResponseType = any> {
  private model: any;

  constructor(model: any) {
    this.model = model;
  }

  async findDocument({
    options,
    filters,
    messages,
  }: OptionsFindDocument<ModelType>): Promise<ResponseDataDocument<ResponseType>> {
    const response_type = options.response_type || 'default';
    const select = Array.isArray(options?.select)
      ? [...options.select, '-account_id', '-_id']
      : ['-account_id', '-_id'];
    const rf = (res: ResponseDataDocument<ResponseType>) =>
      responseFormatter(response_type, res);

    try {
      const document = await this.model.findOne(filters).select(select);

      if (!document) {
        return rf({
          code: 404,
          message: messages?.notFound || 'Item not found',
          is_error: false,
          data: undefined,
        });
      }

      return rf({
        code: 200,
        message: messages?.found || 'Item successfully found',
        is_error: false,
        data: {
          document,
        },
      });
    } catch (error) {
      return rf({
        code: 500,
        message: messages?.error || 'Error getting Item',
        is_error: true,
        data: undefined,
      });
    }
  }
}
