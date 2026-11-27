import { paymentMethodRepository } from "../repositories/PaymentMethod.js";
import { ICreatePaymentMethod } from "../Schemas/ZodSchema.js";


export class CreatePaymentMethodService {
    async execute({ payment_name }: ICreatePaymentMethod) {
        const paymentMethodAlreadyExists = await paymentMethodRepository.findOne({
            where: { payment_name }
        });

        if (paymentMethodAlreadyExists) {
            throw new Error("Metodo de pagamento já registado");
        };

        const paymentMethod = paymentMethodRepository.create({
            payment_name
        });

        await paymentMethodRepository.save(paymentMethod);

        return paymentMethod;
    }
}