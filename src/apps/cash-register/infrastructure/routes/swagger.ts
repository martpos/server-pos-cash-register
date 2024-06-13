/**
 * @swagger
 * /api/cashRegister/cashRegistersFromAnAccount:
 *   get:
 *    summary: Returns cash registers from an account
 *    responses:
 *      200:
 *       description: Returns cash registers
 *       content:
 *        aplication/json:
 *         schema:
 *          type: array
 *          items:
 *           $ref: "#/components/schemas/CashRegister"
 *      404:
 *       description: Returns cash registers in null
 */
