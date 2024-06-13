/**
 * @swagger
 * components:
 *  schemas:
 *    CashRegister:
 *      type: object
 *      properties:
 *        uuid:
 *          type: string
 *          description: auto generated
 *        mid:
 *          type: string
 *          description: auto generated
 *        ref:
 *          type: string
 *          description: auto generated
 *        name:
 *          type: string
 *          description: name of the cash register
 *        total_products_sold:
 *          type: number
 *          description: products sold in cash register
 *        money_generated:
 *          type: number
 *          description: money generated in cash register
 *        inventories:
 *          type: array
 *          items:
 *            type: string
 *          description: inventories assigned in cash register
 *        pin:
 *          type: string
 *          description: adds more security to the cash register
 *        created_by:
 *          type: string
 *          description: cash register creator
 *      required:
 *        - uuid
 *        - mid
 *        - ref
 *        - name
 *        - created_by
 *      example:
 *        uuid: d290f1ee-6c54-4b01-90e6-d701748f0851
 *        mid: cr123124231253495234545
 *        ref: ref123124231253495234545
 *        name: Main Cash Register
 *        total_products_sold: 150
 *        money_generated: 1234.56
 *        inventories: ["d290f1ee-6c54-4b01-90e6-d701748f0851", "d290f1ee-6c54-4b01-90e6-d701748f0asda"]
 *        pin: "1234"
 *        created_by: jeff
 */
