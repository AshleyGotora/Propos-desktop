import { AppDataSource } from "../database/data-source.js";
import { PaymentMethod } from "../entities/paymentMethod.js";


export const paymentMethodRepository  = AppDataSource.getRepository(PaymentMethod).extend({
    async getPaymentMethod(payment_name: string) {
        return this.findOneBy({ payment_name });
    }
});