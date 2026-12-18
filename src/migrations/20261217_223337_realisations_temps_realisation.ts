import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_making_mode" AS ENUM('none', 'duration', 'period');
  CREATE TYPE "public"."enum_projects_making_unit" AS ENUM('hours', 'days', 'weeks', 'months');
  ALTER TYPE "public"."enum_costume_items_making_unit" ADD VALUE 'hours' BEFORE 'days';
  ALTER TABLE "projects" ADD COLUMN "making_mode" "enum_projects_making_mode" DEFAULT 'none';
  ALTER TABLE "projects" ADD COLUMN "making_amount" numeric;
  ALTER TABLE "projects" ADD COLUMN "making_unit" "enum_projects_making_unit" DEFAULT 'weeks';
  ALTER TABLE "projects" ADD COLUMN "making_start" timestamp(3) with time zone;
  ALTER TABLE "projects" ADD COLUMN "making_end" timestamp(3) with time zone;`)
  // Reprend les durées saisies en texte libre (« 70h », « 3 semaines »…).
  await db.execute(sql`
   UPDATE "projects" SET
     "making_mode" = 'duration',
     "making_amount" = replace((regexp_match(lower("duration"), '^\\s*(\\d+(?:[.,]\\d+)?)'))[1], ',', '.')::numeric,
     "making_unit" = CASE
       WHEN "duration" ~* '^\\s*[\\d.,]+\\s*(h|heures?)\\s*$' THEN 'hours'
       WHEN "duration" ~* '^\\s*[\\d.,]+\\s*(j|jours?)\\s*$' THEN 'days'
       WHEN "duration" ~* '^\\s*[\\d.,]+\\s*(sem\\.?|semaines?)\\s*$' THEN 'weeks'
       ELSE 'months' END::"enum_projects_making_unit"
   WHERE "duration" ~* '^\\s*[\\d.,]+\\s*(h|heures?|j|jours?|sem\\.?|semaines?|mois)\\s*$';`)
  await db.execute(sql`ALTER TABLE "projects" DROP COLUMN "duration";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "costume_items" SET "making_unit" = 'days', "making_amount" = ceil("making_amount" / 8) WHERE "making_unit" = 'hours';
  ALTER TABLE "costume_items" ALTER COLUMN "making_unit" SET DATA TYPE text;
  ALTER TABLE "costume_items" ALTER COLUMN "making_unit" SET DEFAULT 'weeks'::text;
  DROP TYPE "public"."enum_costume_items_making_unit";
  CREATE TYPE "public"."enum_costume_items_making_unit" AS ENUM('days', 'weeks', 'months');
  ALTER TABLE "costume_items" ALTER COLUMN "making_unit" SET DEFAULT 'weeks'::"public"."enum_costume_items_making_unit";
  ALTER TABLE "costume_items" ALTER COLUMN "making_unit" SET DATA TYPE "public"."enum_costume_items_making_unit" USING "making_unit"::"public"."enum_costume_items_making_unit";
  ALTER TABLE "projects" ADD COLUMN "duration" varchar;
  UPDATE "projects" SET "duration" = trim(to_char("making_amount", 'FM999990.##'), '.') || CASE "making_unit" WHEN 'hours' THEN ' h' WHEN 'days' THEN ' j' WHEN 'weeks' THEN ' semaines' ELSE ' mois' END
    WHERE "making_mode" = 'duration' AND "making_amount" IS NOT NULL;
  ALTER TABLE "projects" DROP COLUMN "making_mode";
  ALTER TABLE "projects" DROP COLUMN "making_amount";
  ALTER TABLE "projects" DROP COLUMN "making_unit";
  ALTER TABLE "projects" DROP COLUMN "making_start";
  ALTER TABLE "projects" DROP COLUMN "making_end";
  DROP TYPE "public"."enum_projects_making_mode";
  DROP TYPE "public"."enum_projects_making_unit";`)
}
