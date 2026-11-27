import type { FastifyInstance } from "fastify";
import { CreateUserController } from "./controller/CreateUserController.js";
import { ensureProfile } from "./middleware/ensureProfile.js";
import { ensureAuthenticate } from "./middleware/ensureAuthenticate.js";
import { AuthenticationController } from "./controller/AuthenticationController.js";
import { CreateProductController } from "./controller/CreateProductController.js";
import { CreateSupplierController } from "./controller/CreateSupplierController.js";
import { CreateResidenceController } from "./controller/CreateResidenceController.js";
import { CreatePaymentMethodController } from "./controller/CreatePaymentMethodController.js";
import { ListUsersController } from "./controller/ListUsersController.js";
import { ListResidenceController } from "./controller/ListResidenceController.js";
import { ListSupplierController } from "./controller/ListSupplierController.js";
import { ListProductController } from "./controller/ListProductController.js";
import { ListProfileController } from "./controller/ListProfileController.js";
import { ListPaymentMethodController } from "./controller/ListPaymentMethodCotroller.js";
import { ListProductSoldController } from "./controller/ListProductSoldController.js";
import { ListStockMovementController } from "./controller/ListStockMovementController.js";
import { CreateSaleController } from "./controller/CreateSaleController.js";
import { ListSaleController } from "./controller/ListSaleController.js";
import { CreateChangeDefaultPasswordController } from "./controller/CreateChangeDefaultPasswordController.js";
import { ResetPasswordController } from "./controller/ResetPasswordController.js";
import { ensureDefaultPasswordChanged } from "./middleware/ensureDefaultPasswordChanged.js";
import { AddProductController } from "./controller/AddProductController.js";
import { ListAddProductController } from "./controller/ListAddProductController.js";

export async function userRoutes(fastify: FastifyInstance) {
    const createUserController = new CreateUserController();
    fastify.post("/register", { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin"
    ])]} ,(request, reply) => createUserController.handle(request, reply));

    const listUsersController = new ListUsersController();
    fastify.get("/users", { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin", 
        "super-operator"])]
    }, (request, reply) => listUsersController.handler(request, reply));

    const listProfileController = new ListProfileController();
    fastify.get("/profile", { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin"
    ])]}, (request, reply) => listProfileController.handler(request, reply));

    const authController = new AuthenticationController();
    fastify.post('/login', (request, reply) => authController.handler(request, reply));

    const productController = new CreateProductController();
    fastify.post('/product', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin", 
        "super-operator", 
        "operator"])] 
    } ,(request, reply) => productController.handler(request, reply));

    const listProductController = new ListProductController();
    fastify.get('/product', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin", 
        "super-operator", 
        "operator"])]
    }, (request, reply) => listProductController.handler(request, reply));

    const supplierController = new CreateSupplierController();
    fastify.post('/supplier', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin",
        "super-operator"
    ])]}, (request, reply) => supplierController.handler(request, reply));

    const listSupplierController = new ListSupplierController();
    fastify.get('/supplier', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin", 
        "super-operator"])]
    }, (request, reply) => listSupplierController.handler(request, reply));

    const residenceController = new CreateResidenceController();
    fastify.post('/residence', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin",
        "super-operator"
    ])]}, (request, reply) => residenceController.handler(request, reply));

    const listResidenceController = new ListResidenceController();
    fastify.get('/residence', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin", 
        "super-operator"])]
    }, (request, reply) => listResidenceController.handler(request, reply));

    const paymentController = new CreatePaymentMethodController();
    fastify.post('/payment-method', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin",
        "super-operator"
    ])]},(request, reply) => paymentController.handler(request, reply));

    const listPaymentController = new ListPaymentMethodController();
    fastify.get('/payment-method', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin", 
        "super-operator"
    ])]}, (request, reply) => listPaymentController.handler(request, reply));

    const addProductController = new AddProductController()
    fastify.post('/stock-movements', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin"
    ])]}, (request, reply) => addProductController.handler(request, reply));

    const listStockMovementController = new ListStockMovementController();
    fastify.get('/stock-movements', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin",
        "super-operator",
    ])]}, (request, reply) => listStockMovementController.handler(request, reply));

    const saleController = new CreateSaleController();
    fastify.post('/sales', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin",
        "super-operator",
        "operator"
    ])]}, (request, reply) => saleController.handler(request, reply));

    const listSaleController = new ListSaleController();
    fastify.get('/sales', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin",
        "super-operator",
        "operator"
    ])]}, (request, reply) => listSaleController.handler(request, reply));

    const listProductSoldController = new ListProductSoldController();
    fastify.get('/sales/:saleId/items', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged ,ensureProfile([
        "admin",
        "super-operator",
        "operator"
    ])]}, (request, reply) => listProductSoldController.handler(request, reply));

    const changeDefaultPasswordController = new CreateChangeDefaultPasswordController();
    fastify.patch('/change-default-password', { preHandler: ensureAuthenticate }, (request, reply) => changeDefaultPasswordController.handler(request, reply));

    const resetPasswordController = new ResetPasswordController();
    fastify.patch('/:id/reset-password', { preHandler: [ensureAuthenticate, ensureProfile([
        "admin",
        "super-operator"
    ])]}, (request, reply) => resetPasswordController.handler(request, reply));

    const listAddProductController = new ListAddProductController();
    fastify.get('/list-product', { preHandler: [ensureAuthenticate, ensureDefaultPasswordChanged, ensureProfile([
        "admin",
        "super-operator"
    ])]}, (request, reply) => listAddProductController.handler(request, reply));
}