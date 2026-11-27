import { paymentMethodRepository } from "../repositories/PaymentMethod.js";

export class ListPaymentMethodService {
    async execute() {
        return paymentMethodRepository.find();
    }
}