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

interface OptionsResponse {
  response_type?: 'details' | 'short' | 'status_code';
}

export interface OptionsPaginationResponse<Sort = string, Select = string[]> extends OptionsResponse {
  select?: Select[];
  page?: number;
  limit?: number;
  sort?: {
    field: Sort;
    direction: 'asc' | 'desc';
  };
}

export interface OptionsDocumentResponse<Select = string[]> extends OptionsResponse {
  select?: Select[];
}
