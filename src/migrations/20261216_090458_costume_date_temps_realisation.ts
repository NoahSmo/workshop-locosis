import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_costume_items_making_mode" AS ENUM('none', 'duration', 'period');
  CREATE TYPE "public"."enum_costume_items_making_unit" AS ENUM('days', 'weeks', 'months');
  ALTER TABLE "costume_items" ADD COLUMN "made_on" timestamp(3) with time zone;
  ALTER TABLE "costume_items" ADD COLUMN "making_mode" "enum_costume_items_making_mode" DEFAULT 'none';
  ALTER TABLE "costume_items" ADD COLUMN "making_amount" numeric;
  ALTER TABLE "costume_items" ADD COLUMN "making_unit" "enum_costume_items_making_unit" DEFAULT 'weeks';
  ALTER TABLE "costume_items" ADD COLUMN "making_start" timestamp(3) with time zone;
  ALTER TABLE "costume_items" ADD COLUMN "making_end" timestamp(3) with time zone;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "costume_items" DROP COLUMN "made_on";
  ALTER TABLE "costume_items" DROP COLUMN "making_mode";
  ALTER TABLE "costume_items" DROP COLUMN "making_amount";
  ALTER TABLE "costume_items" DROP COLUMN "making_unit";
  ALTER TABLE "costume_items" DROP COLUMN "making_start";
  ALTER TABLE "costume_items" DROP COLUMN "making_end";
  DROP TYPE "public"."enum_costume_items_making_mode";
  DROP TYPE "public"."enum_costume_items_making_unit";`)
}
