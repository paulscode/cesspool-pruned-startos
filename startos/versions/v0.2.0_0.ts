import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = `Grades on Plumb 17 and Bitcoin Knots 29.5.1, as cesspool.lol does.

Plumb 17 counts more kinds of data than Plumb 10 did: witness items no verified signature check used, unproven keys across a transaction's inputs, and runs of small outputs. So some transactions that graded clean or gray water now grade sewage, and the Knots column follows Knots 29.5.1. Every block already stored is graded again after the update, newest first, between new blocks; the pages change as it goes.

Also new from cesspool.lol: a Monthly page charting the sewage share month by month with Knots and Plumb releases marked, jars drawn to the block's true weight, and the weight of sewage by kind in the API.

Nothing you have set changes.`

export const v_0_2_0_0 = VersionInfo.of({
  version: '0.2.0:0',
  releaseNotes: {
    en_US: notes,
    es_ES: notes,
    de_DE: notes,
    pl_PL: notes,
    fr_FR: notes,
  },
  migrations: {
    // Nothing to migrate here: the image regrades its stored blocks by itself when the grader changes.
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
