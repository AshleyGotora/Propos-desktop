import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class ProductSold1793551871192 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        queryRunner.createTable(
            new Table({
                name: "product_sold",
                columns: [
                    {
                        name: "id",
                        type: "varchar",
                        length: "36",
                        isPrimary: true
                    },
                    {
                        name: "product_id",
                        type: "varchar",
                        length: "36",
                    },
                    {
                        name: "sale_id",
                        type: "varchar",
                        length: "36",
                    }
                ],
                foreignKeys: [
                    {
                        name: "FKIdProductPSold",
                        referencedTableName: "products",
                        referencedColumnNames: ["id"],
                        columnNames: ["product_id"],
                        onDelete: "RESTRICT"
                    },
                    {
                        name: "FKIDSalePSold",
                        referencedTableName: "sale",
                        referencedColumnNames: ["id"],
                        columnNames: ["sale_id"],
                        onDelete: "RESTRICT"
                    }
                ]
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        queryRunner.dropTable("product_sold")
    }

}