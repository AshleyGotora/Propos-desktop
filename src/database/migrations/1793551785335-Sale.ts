import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class Sale1793551785335 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        queryRunner.createTable(
            new Table({
                name: "sale",
                columns: [
                    {
                        name: "id",
                        type: "varchar",
                        length: "36",
                        isPrimary: true 
                    },
                    {
                        name: "id_users",
                        type: "varchar",
                        length: "36"
                    },
                    {
                        name: "total",
                        type: "decimal",
                        precision: 10,
                        scale: 2
                    },
                    {
                        name: "sale_date",
                        type: "timestamp",
                        default: "now()"
                    },
                    {
                        name: "payment_method_id",
                        type: "varchar",
                        length: "36"
                    }
                ],
                foreignKeys: [
                    {
                        name: "FKIdUsersSale",
                        referencedTableName: "users",
                        referencedColumnNames: ["id"],
                        columnNames: ["id_users"],
                        onDelete: "RESTRICT"
                    },
                    {
                        name: "FKPaymentMethodId",
                        referencedTableName: "payment_method",
                        referencedColumnNames: ["id"],
                        columnNames:  ["payment_method_id"],
                        onDelete: "RESTRICT"
                    }
                ]
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        queryRunner.dropTable("sale");
    }

}