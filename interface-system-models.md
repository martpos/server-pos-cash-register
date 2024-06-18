> [!NOTE]
> This file serves as a guide and planning for the system. The implementation of the concepts described here is pending and will soon be implemented in the code.

# Cash Register System Model Interfaces

## Description

This document describes the interfaces of the models for the cash register management system, including the data structure and associated methods for each model.

## CashRegister Model

```typescript
interface CashRegister {
  uuid: string;
  mid: string;
  ref: string;
  pin: null | string;
  name: string;
  created_by: string;
  total_products_sold: number;
  money_generated: number;
  inventories: string[];
  createdAt: string;
  updatedAt: string;
}
```

## CashRegisterClosure Model

```typescript
interface CashRegisterClosure {
  isOpen: boolean;
  cashRegisterMid: number;
  totalProductsSold: number;
  moneyGenerated: number;
  mid: number;
}
```

## Invoice Model

```typescript
interface Invoice {
  totalMoney: number;
  moneyReceived: number;
  changeGiven: number;
  paymentMethod: string;
  totalItems: number;
  invoiceStatus: string;
  profits: number;
  mid: number;
}
```

## InvoiceProduct Model

```typescript
interface InvoiceProduct {
  name: string;
  code: string;
  price: number;
  inventoryId: number;
  folderId: number;
  productId: number;
  mid: number;
}
```
