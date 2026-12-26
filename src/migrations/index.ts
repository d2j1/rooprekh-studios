import * as migration_20261220_124716_initial from './20261220_124716_initial';
import * as migration_20261226_140331_filaments from './20261226_140331_filaments';

export const migrations = [
  {
    up: migration_20261220_124716_initial.up,
    down: migration_20261220_124716_initial.down,
    name: '20261220_124716_initial',
  },
  {
    up: migration_20261226_140331_filaments.up,
    down: migration_20261226_140331_filaments.down,
    name: '20261226_140331_filaments'
  },
];
