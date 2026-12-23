import * as migration_20261116_231633_initial from './20261116_231633_initial';
import * as migration_20261117_175552_costume_disponibilite_email_client from './20261117_175552_costume_disponibilite_email_client';
import * as migration_20261117_175557_suppression_consentement from './20261117_175557_suppression_consentement';
import * as migration_20261216_090458_costume_date_temps_realisation from './20261216_090458_costume_date_temps_realisation';
import * as migration_20261217_223337_realisations_temps_realisation from './20261217_223337_realisations_temps_realisation';
import * as migration_20261223_180621_photos_clients_privees_referencement from './20261223_180621_photos_clients_privees_referencement';

export const migrations = [
  {
    up: migration_20261116_231633_initial.up,
    down: migration_20261116_231633_initial.down,
    name: '20261116_231633_initial',
  },
  {
    up: migration_20261117_175552_costume_disponibilite_email_client.up,
    down: migration_20261117_175552_costume_disponibilite_email_client.down,
    name: '20261117_175552_costume_disponibilite_email_client',
  },
  {
    up: migration_20261117_175557_suppression_consentement.up,
    down: migration_20261117_175557_suppression_consentement.down,
    name: '20261117_175557_suppression_consentement',
  },
  {
    up: migration_20261216_090458_costume_date_temps_realisation.up,
    down: migration_20261216_090458_costume_date_temps_realisation.down,
    name: '20261216_090458_costume_date_temps_realisation',
  },
  {
    up: migration_20261217_223337_realisations_temps_realisation.up,
    down: migration_20261217_223337_realisations_temps_realisation.down,
    name: '20261217_223337_realisations_temps_realisation',
  },
  {
    up: migration_20261223_180621_photos_clients_privees_referencement.up,
    down: migration_20261223_180621_photos_clients_privees_referencement.down,
    name: '20261223_180621_photos_clients_privees_referencement'
  },
];
