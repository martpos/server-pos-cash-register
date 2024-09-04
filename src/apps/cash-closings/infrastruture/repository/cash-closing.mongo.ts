import { ResponseData } from '../../../../models';
import { CashClosingCreate, CashClosingRepository, CashClosingRes } from '../../domain';
import { cashClosingModel as model } from '../models';

export class CashClosingMongo implements CashClosingRepository {
  async getOpenCashRegister(created_by: string, cash_register_m_id: string): Promise<ResponseData<CashClosingRes>> {
    const cashClosing = await model.findOne({ created_by, cash_register_m_id, is_open: true }, { is_open: 1 });

    if (!cashClosing) {
      return {
        code: 404,
        message: 'Cash register is close',
        is_error: true,
        data: {
          document: {
            is_open: false,
          },
        },
      };
    }

    return {
      code: 200,
      message: 'Cash Register is open',
      is_error: false,
      data: {
        document: {
          is_open: cashClosing.is_open,
        },
      },
    };
  }
  async getAccountCashClosings(created_by: string): Promise<ResponseData<any, CashClosingRes>> {
    try {
      const cashClosings = await model.paginate({ created_by });

      if (!cashClosings) {
        return {
          code: 404,
          message: 'Cash Closings not found',
          is_error: true,
          data: null,
        };
      }

      const docs = cashClosings.docs.map((d) => {
        const doc: CashClosingRes = {
          closed_at: d.closed_at,
          is_open: d.is_open,
          m_id: d.m_id,
          money_generated: d.money_generated,
          opened_at: d.opened_at,
          total_products_sold: d.total_products_sold,
          uuid: d.uuid,
        };
        return doc;
      });

      return {
        message: 'Cash Closings',
        code: 200,
        is_error: false,
        data: {
          pagination: {
            docs,
            current_page: cashClosings.page,
            limit: cashClosings.limit,
            total_items: cashClosings.totalDocs,
            total_page: cashClosings.totalPages,
          },
        },
      };
    } catch (error) {
      return {
        code: 500,
        message: 'Internal Server Error',
        is_error: true,
        data: null,
      };
    }
  }
  async getCashClosingsByRegister(created_by: string, m_id: string): Promise<ResponseData<any, CashClosingRes>> {
    if (!m_id) {
      return {
        code: 400,
        message: 'Cash register m-id is required',
        is_error: true,
        data: null,
      };
    }

    try {
      const cashClosings = await model.paginate({ created_by, cash_register_m_id: m_id });

      if (!cashClosings) {
        return {
          code: 404,
          message: 'Cash Closings not found',
          is_error: true,
          data: null,
        };
      }

      const docs = cashClosings.docs.map((d) => {
        const doc: CashClosingRes = {
          closed_at: d.closed_at,
          is_open: d.is_open,
          m_id: d.m_id,
          money_generated: d.money_generated,
          opened_at: d.opened_at,
          total_products_sold: d.total_products_sold,
          uuid: d.uuid,
        };
        return doc;
      });

      return {
        message: 'Cash Closings',
        code: 200,
        is_error: false,
        data: {
          pagination: {
            docs,
            current_page: cashClosings.page,
            limit: cashClosings.limit,
            total_items: cashClosings.totalDocs,
            total_page: cashClosings.totalPages,
          },
        },
      };
    } catch (error) {
      return {
        code: 500,
        message: 'Internal Server Error',
        is_error: true,
        data: null,
      };
    }
  }
  async getCashClosingById(created_by: string, cash_closing_m_id: string): Promise<ResponseData<CashClosingRes>> {
    if (!cash_closing_m_id) {
      return {
        code: 400,
        message: 'Cash closing m-id is required',
        is_error: true,
        data: null,
      };
    }
    try {
      const cashClosing = await model.findOne({ created_by, m_id: cash_closing_m_id });

      if (!cashClosing) {
        return {
          code: 404,
          message: 'Cash Closing not found',
          is_error: true,
          data: null,
        };
      }

      return {
        code: 200,
        message: 'Cash Closing',
        is_error: false,
        data: {
          document: {
            closed_at: cashClosing.closed_at,
            is_open: cashClosing.is_open,
            m_id: cashClosing.m_id,
            money_generated: cashClosing.money_generated,
            opened_at: cashClosing.opened_at,
            total_products_sold: cashClosing.total_products_sold,
            uuid: cashClosing.uuid,
          },
        },
      };
    } catch (error) {
      return {
        code: 500,
        message: 'Internal Server Error',
        is_error: true,
        data: null,
      };
    }
  }
  async openCashRegister(cash_closing: CashClosingCreate): Promise<ResponseData<CashClosingRes>> {
    if (!cash_closing.cash_register_m_id) {
      return {
        code: 400,
        message: 'Cash register m-id is required',
        is_error: true,
        data: null,
      };
    }
    try {
      const cashClosing = await model.findOne({
        created_by: cash_closing.created_by,
        cash_register_m_id: cash_closing.cash_register_m_id,
        is_open: true,
      });

      if (cashClosing && cashClosing?.is_open === true) {
        return {
          code: 200,
          message: 'Cash Register is already open',
          is_error: false,
          data: {
            document: {
              uuid: cashClosing.uuid,
              m_id: cashClosing.m_id,
              is_open: cashClosing.is_open,
            },
          },
        };
      } else {
        const newCashClosing = await model.create(cash_closing);

        if (!newCashClosing) {
          return {
            code: 500,
            message: 'Failed to create Cash Closing',
            is_error: true,
            data: null,
          };
        }

        return {
          code: 200,
          message: 'Cash closing opened',
          is_error: false,
          data: {
            document: {
              closed_at: newCashClosing.closed_at,
              is_open: newCashClosing.is_open,
              m_id: newCashClosing.m_id,
              money_generated: newCashClosing.money_generated,
              opened_at: newCashClosing.opened_at,
              total_products_sold: newCashClosing.total_products_sold,
              uuid: newCashClosing.uuid,
            },
          },
        };
      }
    } catch (error: any) {
      console.log(error);
      return {
        code: 500,
        message: `Internal Server Error: ${error?.message}`,
        is_error: true,
        data: null,
      };
    }
  }
  async closeCashClosing(created_by: string, m_id: string): Promise<ResponseData<CashClosingRes>> {
    if (!m_id) {
      return {
        code: 400,
        message: 'Cash register m-id is required',
        is_error: true,
        data: null,
      };
    }
    try {
      const cashClosing = await model.findOneAndUpdate(
        { created_by, cash_register_m_id: m_id, is_open: true },
        { is_open: false, closed_at: new Date() },
        { new: true },
      );

      if (!cashClosing) {
        return {
          code: 404,
          message: 'Cash Closing not found',
          is_error: true,
          data: null,
        };
      }

      return {
        code: 200,
        message: 'Cash closing closed',
        is_error: false,
        data: {
          document: {
            closed_at: cashClosing.closed_at,
            is_open: cashClosing.is_open,
            m_id: cashClosing.m_id,
            money_generated: cashClosing.money_generated,
            opened_at: cashClosing.opened_at,
            total_products_sold: cashClosing.total_products_sold,
            uuid: cashClosing.uuid,
          },
        },
      };
    } catch (error) {
      return {
        code: 500,
        message: 'Internal Server Error',
        is_error: true,
        data: null,
      };
    }
  }
}
