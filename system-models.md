> [!NOTE]
> This file serves as a guide and planning for the system. The implementation of the concepts described here is pending and will soon be implemented in the code.

# Cash Register and Invoice Management System

## Description

This system manages cash registers, cash register closures, invoices, and associated products. Below are the data models and their relationships, with the cash register as the main entity.

## Data Models

### CashRegister

- **Attributes:**
  - `mid` (int): Unique identifier of the cash register.
  - `ref` (int): Reference identifier.
  - `name` (string): Name of the cash register.
  - `pin` (int or null): PIN to access the cash register (information, delete, open, close, and manage assigned inventories).
  - `totalProductsSold` (int): Total products sold.
  - `moneyGenerated` (decimal): Money generated since the cash register was created.
  - `inventories` (int): Number of assigned inventories.
  - `createdAt` (datetime): Date and time of cash register creation.
  - `updatedAt` (datetime): Date and time of the last update.
  - `createdBy` (string): User who created the cash register.

### CashRegisterClosure

- **Attributes:**
  - `mid` (int): Unique identifier of the cash register closure.
  - `ref` (int): Reference identifier.
  - `isOpen` (boolean): Indicates whether the cash register is open or closed.
  - `cashRegisterRef` (int): Reference to the cash register.
  - `totalProductsSold` (int): Number of products sold.
  - `moneyGenerated` (decimal): Sum of all products sold.
  - `createdAt` (datetime): Date and time of cash register closure creation.
  - `updatedAt` (datetime): Date and time of the last update.
  - `createdBy` (string): User who created the cash register closure.

### Invoice

- **Attributes:**
  - `mid` (int): Unique identifier of the invoice.
  - `ref` (int): Reference identifier.
  - `totalMoney` (decimal): Total amount of money.
  - `moneyReceived` (decimal): Amount of money received.
  - `changeGiven` (decimal): Amount of money returned to the customer.
  - `paymentMethod` (string): Payment method.
  - `totalItems` (int): Total number of items.
  - `invoiceStatus` (string): Invoice status.
  - `profits` (decimal): Profits.
  - `cashRegisterRef` (int): Reference to the cash register.
  - `cashRegisterClosureRef` (int): Reference to the cash register closure.
  - `createdAt` (datetime): Date and time of invoice creation.
  - `updatedAt` (datetime): Date and time of the last update.
  - `createdBy` (string): User who created the invoice.

### InvoiceProduct

- **Attributes:**
  - `mid` (int): Unique identifier of the product within the invoice.
  - `ref` (int): Reference identifier.
  - `name` (string): Product name.
  - `code` (string): Product code.
  - `price` (decimal): Product price.
  - `inventoryId` (int): Inventory ID.
  - `folderId` (int): Folder ID.
  - `productId` (int): Product ID.
  - `cashRegisterRef` (int): Reference to the cash register.
  - `invoiceRef` (int): Reference to the invoice.
  - `cashRegisterClosureRef` (int): Reference to the cash register closure.
  - `createdAt` (datetime): Date and time of product creation in the invoice.
  - `updatedAt` (datetime): Date and time of the last update.
  - `createdBy` (string): User who created the product in the invoice.

## Relationships Between Models

1. **CashRegister to CashRegisterClosures**: A cash register can have multiple cash register closures.
2. **CashRegisterClosure to Invoice**: A cash register closure can be associated with multiple invoices.
3. **Invoice to InvoiceProducts**: An invoice can contain multiple products.
4. **CashRegister to Invoice**: A cash register can have multiple invoices directly associated.
5. **CashRegister to InvoiceProduct**: A cash register can have multiple sold products associated.
6. **CashRegisterClosure to InvoiceProduct**: A cash register closure can have multiple sold products associated through invoices.

## JavaScript Object Examples

### Example of `CashRegister` Object

```javascript
const cashRegister = {
  mid: 1,
  ref: 1001,
  name: "Register 1",
  pin: 1234,
  totalProductsSold: 150,
  moneyGenerated: 1000.5,
  inventories: 3,
  createdAt: "2024-06-04T10:00:00Z",
  updatedAt: "2024-06-04T12:00:00Z",
  createdBy: "admin",
};
```

### Example of `CashRegisterClosure` Object

```javascript
const cashRegisterClosure = {
  mid: 1,
  ref: 2001,
  isOpen: false,
  cashRegisterRef: 1001,
  totalProductsSold: 75,
  moneyGenerated: 500.25,
  createdAt: "2024-06-04T10:00:00Z",
  updatedAt: "2024-06-04T12:00:00Z",
  createdBy: "admin",
};
```

### Example of `Invoice` Object

```javascript
const invoice = {
  mid: 1,
  ref: 3001,
  totalMoney: 250.5,
  moneyReceived: 300.0,
  changeGiven: 49.5,
  paymentMethod: "Credit Card",
  totalItems: 10,
  invoiceStatus: "Paid",
  profits: 50.5,
  cashRegisterRef: 1001,
  cashRegisterClosureRef: 2001,
  createdAt: "2024-06-04T10:30:00Z",
  updatedAt: "2024-06-04T10:35:00Z",
  createdBy: "cashier1",
};
```

### Example of `InvoiceProduct` Object

```javascript
const invoiceProduct = {
  mid: 1,
  ref: 4001,
  name: "Product A",
  code: "A123",
  price: 25.5,
  inventoryId: 1,
  folderId: 1,
  productId: 1,
  cashRegisterRef: 1001,
  invoiceRef: 3001,
  cashRegisterClosureRef: 2001,
  createdAt: "2024-06-04T10:31:00Z",
  updatedAt: "2024-06-04T10:32:00Z",
  createdBy: "cashier1",
};
```

## Additional Considerations

### Data Validation

1. **Validation of `Invoice`**:

   - Verify that `moneyReceived` is greater than or equal to `totalMoney` to avoid inconsistencies in payments.
   - Ensure that `totalItems` is greater than zero.
   - Example validation in JavaScript:

   ```javascript
   function validateInvoice(invoice) {
     if (invoice.moneyReceived < invoice.totalMoney) {
       throw new Error(
         "The money received cannot be less than the total money."
       );
     }
     if (invoice.totalItems <= 0) {
       throw new Error("Total items must be greater than zero.");
     }
   }
   ```

2. **Updating Totals**:
   - When an `Invoice` is created or updated, the totals of `totalProductsSold` and `moneyGenerated` in the associated `CashRegister` and `CashRegisterClosure` must be updated.
   - Example update logic:
   ```javascript
   function updateTotals(cashRegister, cashRegisterClosure, invoice) {
     cashRegister.totalProductsSold += invoice.totalItems;
     cashRegister.moneyGenerated += invoice.totalMoney;
     cashRegisterClosure.totalProductsSold += invoice.totalItems;
     cashRegisterClosure.moneyGenerated += invoice.totalMoney;
   }
   ```

### Security and Access Control

1. **Authentication and Authorization**: A middleware is used to validate the JWT in each request to ensure that only authenticated users can access the data. This middleware decrypts the JWT and verifies the existence of the user. If the user does not exist, access is not allowed.

   ```javascript
   const jwt = require('next-auth');

   function authMiddleware(req, res, next) {
       const token = req.header('Authorization').replace('Bearer ', '');
       try {
        const decoded = jwt.verify(token, 'secretKey');
      }
   ```
