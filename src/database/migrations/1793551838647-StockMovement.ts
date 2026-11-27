import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class StockMovement1793551838647 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        queryRunner.createTable(
            new Table({
                name: "stock_movement",
                columns: [
                    {
                        name: "id",
                        type: "varchar",
                        length: "36",
                        isPrimary: true
                    },
                    {
                        name: "stock_type",
                        type: "varchar",
                    },
                    {
                        name: "product_id",
                        type: "varchar",
                        length: "36"
                    }
                ],
                foreignKeys: [
                    {
                        name: "FKProductIdStockMovement",
                        referencedTableName: "products",
                        referencedColumnNames: ["id"],
                        columnNames: ["product_id"],
                        onDelete: "RESTRICT"
                    }
                ]
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        queryRunner.dropTable("stock_movement")
    }

}