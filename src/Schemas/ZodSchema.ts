import { z } from "zod";

export const createUserSchema = z.object({
  fullname: z
    .string({ error: "Preencha o campo nome completo" })
    .min(3, "Preencha o campo nome completo"),
  username: z.string({ error: "Preencha o campo username"}).min(3, "Mínimo 3 caracteres"),
  contact: z.string({ error: "Preencha o campo contacto"}).regex(/^8[2-7]\d{7}$/, "Contacto inválido"),
  profile_id: z.string({ error: "Selecione o perfil do usuário"}).length(36, "Perfil inválido"),
});

export type ICreateUser = z.infer<typeof createUserSchema>;

export const createProfileSchema = z.object({
  name: z.enum(["admin", "super-operator", "operator", "auditor"]),
});

export type ICreateProfile = z.infer<typeof createProfileSchema>;

export const authenticateUserSchema = z.object({
    username: z.string({ error: "Preencha o campo username" }),
    password: z.string({ error: "Preencha o campo senha" })
});

export type IAuthUser = z.infer<typeof authenticateUserSchema>;

export const createProductSchema = z.object({
  product: z.string({ error: "Preencha o campo produto"}),
  category: z.string({ error: "Prrencha o campo categoria"}),
  price: z.number({ error: "Preencha o campo preço"}),
  quantity: z.number({ error: "Preencha o campo quantidade"}),
  less_quantity: z.number().optional().default(10),
  supplier_id: z.string({ error: "Preencha o campo fornecedor" })
});

export type ICreatProduct = z.infer<typeof createProductSchema>;

export const createSupplierSchema = z.object({
  supplier_name: z.string({ error: "Preencha o campo fornecedor" }),
  residence_id: z.string({ error: "Preencha o campo residencia" }),
  contact: z.string({ error: "Preencha o campo contacto" }),
  email: z.string().optional()
});

export type ICreateSupplier = z.infer<typeof createSupplierSchema>;

export const createResidenceSchema = z.object({
  residence_name: z.string({ error: "Preencha o camporesidencia" }),
});

export type ICreateResidence = z.infer<typeof createResidenceSchema>;

export const createPaymentMethodSchema = z.object({
  payment_name: z.string({ error: "Preencha o campo método de pagamento" }),
});

export type ICreatePaymentMethod = z.infer<typeof createPaymentMethodSchema>;

export const createStockMovementSchema = z.object({
  stock_type: z.string({ error: "Preencha o campo do tipo de movimento do stock" })
});

export type ICreateStockMovement = z.infer<typeof createStockMovementSchema>;

export const createSaleSchema = z.object({
  payment_method_id: z.string().length(36, "Método de pagamento inválido"),
  items: z
    .array(
      z.object({
        product_id: z.string().length(36, "Produto inválido"),
        quantity: z.number().int().positive("Quantidade inválida"),
      })
    )
    .min(1, "A venda precisa de pelo menos um item"),
});

export type ICreateSaleBody = z.infer<typeof createSaleSchema>;

export const createChangeDefaultPasswordSchema = z.object({
  custom_password: z.string({ error: "Redefina a senha padrão" }).min(6, "A senha deve possuir no mínimo 6 caracteres")
});

export type ICreateChangeDefaultPasssword = z.infer<typeof createChangeDefaultPasswordSchema>;

export const addProductSchema = z.object({
  product_id: z.string().length(36),
  quantity: z.number().int().positive("Quantidade inválida"),
});
export type IAddProduct = z.infer<typeof addProductSchema>;