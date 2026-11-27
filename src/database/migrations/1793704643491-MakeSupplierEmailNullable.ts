import { type MigrationInterface, type QueryRunner } from "typeorm";

export class MakeSupplierEmailNullable1793800000002 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE supplier MODIFY email VARCHAR(255) NULL"
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE supplier MODIFY email VARCHAR(255) NOT NULL"
    );
  }
}