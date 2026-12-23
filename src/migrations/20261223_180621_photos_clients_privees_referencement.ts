import { copyFile, mkdir, unlink } from 'node:fs/promises'
import path from 'node:path'
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

const PUBLIC_DIR = path.resolve(process.env.MEDIA_DIR || 'media')
const PRIVATE_DIR = path.resolve(process.env.PRIVATE_MEDIA_DIR || 'media-private')

type Row = { id: number; filename: string | null; thumb: string | null; card: string | null; large: string | null; used: boolean }

/**
 * Sort les photos de clients des médias publics : celles jointes à une demande, et celles dont la demande
 * a été supprimée (reconnues au texte « Inspiration — … » posé par le formulaire).
 * Renvoie les fichiers publics à effacer, une fois tout le reste réussi.
 */
async function moveClientPhotos({ db, payload }: MigrateUpArgs): Promise<string[]> {
  const { rows } = (await db.execute(sql`
    SELECT m.id, m.filename, m.sizes_thumb_filename AS thumb, m.sizes_card_filename AS card, m.sizes_large_filename AS large,
      (EXISTS (SELECT 1 FROM projects WHERE cover_id = m.id)
        OR EXISTS (SELECT 1 FROM projects_gallery WHERE image_id = m.id)
        OR EXISTS (SELECT 1 FROM costume_items_rels WHERE media_id = m.id)
        OR EXISTS (SELECT 1 FROM site_settings WHERE hero_image_id = m.id OR about_image_id = m.id)
        OR EXISTS (SELECT 1 FROM projects WHERE jsonb_path_exists(description, '$.** ? (@.relationTo == "media" && @.value == $id)', jsonb_build_object('id', m.id)))
        OR EXISTS (SELECT 1 FROM site_settings WHERE jsonb_path_exists(about_text, '$.** ? (@.relationTo == "media" && @.value == $id)', jsonb_build_object('id', m.id)))
      ) AS used
    FROM media m
    WHERE m.id IN (SELECT media_id FROM inquiries_rels WHERE media_id IS NOT NULL) OR m.alt LIKE 'Inspiration — %'
  `)) as unknown as { rows: Row[] }
  if (!rows.length) return []

  await mkdir(PRIVATE_DIR, { recursive: true })
  const obsolete: string[] = []
  let copied = 0
  for (const r of rows) {
    for (const name of [r.filename, r.thumb]) {
      if (!name) continue
      try {
        await copyFile(path.join(PUBLIC_DIR, name), path.join(PRIVATE_DIR, name))
        copied++
      } catch (e) {
        if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e
        payload.logger.warn(`Photo de client introuvable, fiche conservée : ${name}`)
      }
    }
    // Une photo reprise volontairement sur le site y reste.
    if (!r.used) obsolete.push(...[r.filename, r.thumb, r.card, r.large].filter((n): n is string => Boolean(n)))
  }
  if (!copied) throw new Error(`Aucune photo de client trouvée dans ${PUBLIC_DIR} : dossier des médias non monté ? Rien n'a été modifié.`)

  await db.execute(sql`
    INSERT INTO inquiry_files (id, alt, updated_at, created_at, filename, mime_type, filesize, width, height, focal_x, focal_y,
      sizes_thumb_width, sizes_thumb_height, sizes_thumb_mime_type, sizes_thumb_filesize, sizes_thumb_filename)
    SELECT id, alt, updated_at, created_at, filename, mime_type, filesize, width, height, focal_x, focal_y,
      sizes_thumb_width, sizes_thumb_height, sizes_thumb_mime_type, sizes_thumb_filesize, sizes_thumb_filename
    FROM media WHERE id IN (SELECT media_id FROM inquiries_rels WHERE media_id IS NOT NULL) OR alt LIKE 'Inspiration — %'`)
  await db.execute(sql`SELECT setval(pg_get_serial_sequence('inquiry_files', 'id'), (SELECT max(id) FROM inquiry_files))`)
  await db.execute(sql`UPDATE inquiries_rels SET inquiry_files_id = media_id, media_id = NULL WHERE media_id IS NOT NULL`)
  for (const r of rows) if (!r.used) await db.execute(sql`DELETE FROM media WHERE id = ${r.id}`)
  payload.logger.info(`${rows.length} photo(s) de clients déplacée(s) vers le stockage privé.`)
  return obsolete
}

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "inquiry_files" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumb_url" varchar,
  	"sizes_thumb_width" numeric,
  	"sizes_thumb_height" numeric,
  	"sizes_thumb_mime_type" varchar,
  	"sizes_thumb_filesize" numeric,
  	"sizes_thumb_filename" varchar
  );
  
  ALTER TABLE "inquiries_rels" DROP CONSTRAINT "inquiries_rels_media_fk";
  
  DROP INDEX "inquiries_rels_media_id_idx";
  ALTER TABLE "projects" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "projects" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "inquiries" ADD COLUMN "costume_id" integer;
  ALTER TABLE "inquiries_rels" ADD COLUMN "inquiry_files_id" integer;
  ALTER TABLE "costume_items" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "costume_items" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "inquiry_files_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "google_verification" varchar;
  CREATE INDEX "inquiry_files_updated_at_idx" ON "inquiry_files" USING btree ("updated_at");
  CREATE INDEX "inquiry_files_created_at_idx" ON "inquiry_files" USING btree ("created_at");
  CREATE UNIQUE INDEX "inquiry_files_filename_idx" ON "inquiry_files" USING btree ("filename");
  CREATE INDEX "inquiry_files_sizes_thumb_sizes_thumb_filename_idx" ON "inquiry_files" USING btree ("sizes_thumb_filename");
  ALTER TABLE "inquiries" ADD CONSTRAINT "inquiries_costume_id_costume_items_id_fk" FOREIGN KEY ("costume_id") REFERENCES "public"."costume_items"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inquiries_rels" ADD CONSTRAINT "inquiries_rels_inquiry_files_fk" FOREIGN KEY ("inquiry_files_id") REFERENCES "public"."inquiry_files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_inquiry_files_fk" FOREIGN KEY ("inquiry_files_id") REFERENCES "public"."inquiry_files"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "inquiries_costume_idx" ON "inquiries" USING btree ("costume_id");
  CREATE INDEX "inquiries_rels_inquiry_files_id_idx" ON "inquiries_rels" USING btree ("inquiry_files_id");
  CREATE INDEX "payload_locked_documents_rels_inquiry_files_id_idx" ON "payload_locked_documents_rels" USING btree ("inquiry_files_id");`)
  const obsolete = await moveClientPhotos({ db, payload, req })
  await db.execute(sql`ALTER TABLE "inquiries_rels" DROP COLUMN "media_id";`)
  for (const name of obsolete) await unlink(path.join(PUBLIC_DIR, name)).catch(() => payload.logger.warn(`À effacer à la main du dossier public : ${name}`))
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  // Revenir en arrière republierait ou perdrait les photos des clients : à décider à la main.
  const { rows } = await db.execute(sql`SELECT 1 FROM inquiry_files LIMIT 1`)
  if (rows.length) throw new Error('Des photos de clients sont en stockage privé : exportez-les puis videz « Photos de clients » avant de revenir en arrière.')
  await db.execute(sql`
   ALTER TABLE "inquiry_files" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "inquiry_files" CASCADE;
  ALTER TABLE "inquiries" DROP CONSTRAINT "inquiries_costume_id_costume_items_id_fk";
  
  ALTER TABLE "inquiries_rels" DROP CONSTRAINT "inquiries_rels_inquiry_files_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_inquiry_files_fk";
  
  DROP INDEX "inquiries_costume_idx";
  DROP INDEX "inquiries_rels_inquiry_files_id_idx";
  DROP INDEX "payload_locked_documents_rels_inquiry_files_id_idx";
  ALTER TABLE "inquiries_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "inquiries_rels" ADD CONSTRAINT "inquiries_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "inquiries_rels_media_id_idx" ON "inquiries_rels" USING btree ("media_id");
  ALTER TABLE "projects" DROP COLUMN "meta_title";
  ALTER TABLE "projects" DROP COLUMN "meta_description";
  ALTER TABLE "inquiries" DROP COLUMN "costume_id";
  ALTER TABLE "inquiries_rels" DROP COLUMN "inquiry_files_id";
  ALTER TABLE "costume_items" DROP COLUMN "meta_title";
  ALTER TABLE "costume_items" DROP COLUMN "meta_description";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "inquiry_files_id";
  ALTER TABLE "site_settings" DROP COLUMN "google_verification";`)
}
