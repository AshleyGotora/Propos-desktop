import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class AddMustChangePasswordToUsers1793597788161 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
            "users",
            new TableColumn({
                name: "must_change_password",
                type: "boolean",
                default: true
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        queryRunner.dropColumn("users","must_change_password");
    }

}
