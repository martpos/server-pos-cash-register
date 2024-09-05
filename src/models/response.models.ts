export type ResponseType = 'details' | 'short' | 'status_code' | string | undefined;
interface DataResponse<Doc = any, Pag = any> {
  pagination?: Pagination<Pag>;
  document?: Doc;
  [key: string]: any;
}

export interface ResponseData<Doc = any, Pag = any> {
  data?: DataResponse<Doc, Pag> | null;
  code: number;
  message?: string;
  is_error?: boolean;
}

export interface Pagination<T = any> {
  docs?: T[];
  current_page?: number;
  total_page?: number;
  total_items?: number;
  limit?: number;
}

export interface OptionsResponse {
  response_type?: ResponseType;
}

export interface OptionsPaginationResponse<Select = string[]> extends OptionsResponse {
  select?: Select[];
  page?: number;
  limit?: number;
  sort?: string;
}

export interface OptionsDocumentResponse<Select = string[]> extends OptionsResponse {
  select?: Select[];
}
