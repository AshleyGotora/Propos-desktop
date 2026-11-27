import { MigrationInterface, QueryRunner, TableColumn, TableForeignKey } from "typeorm";

export class AddColumnsToStockMovement1794034905154 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumns("stock_movement", [
            new TableColumn(
                { 
                    name: "quantity", 
                    type: "int", 
                    default: 0
                }
            ),
            new TableColumn(
                { 
                    name: "user_id", 
                    type: "varchar",
                    length: "36",
                    isNullable: true
                }
            ),
            new TableColumn(
                {
                    name: "created_at",
                    type: "timestamp",
                    default: "now()"
                }
            )
        ])

        await queryRunner.createForeignKey(
            "stock_movement",
            new TableForeignKey({
                name: "FKUserIdStockMovement",
                columnNames: ["user_id"],
                referencedTableName: "users",
                referencedColumnNames: ["id"],
                onDelete: "RESTRICT"
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropForeignKey("stock_movement", "FKUserIdStockMovement");
        await queryRunner.dropColumns("stock_movement", ["quantity", "user_id", "created_at"]);
    }

}
