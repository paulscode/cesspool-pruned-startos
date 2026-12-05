import { VersionInfo } from '@start9labs/start-sdk'

const notes = `Cesspool now follows your node's mempool.

- A new Mempool page, "the holding tank": what is waiting to be mined, every transaction graded clean, gray water or sewage as it arrives, the blocks your node would make (the first being its own next block, graded as a mined block is), fee levels, a history chart, the latest arrivals and replacements, with filters by grade and kind.
- A transaction page now finds a transaction that is still waiting, says where it stands in line, and follows it into a block, or shows that it was replaced or left the mempool.
- Each block page gets an audit: what the miner added that your node's own template did not have, and what it left out. Pool pages and Past the Defaults sum them up.
- Check a transaction: paste a signed transaction or PSBT to see its grade and whether your node would accept it. Nothing is sent anywhere.

The mempool view is on by default; the new Mempool action turns it off. Nothing else you have set changes.`

export const current = VersionInfo.of({
  version: '0.3.0:0',
  releaseNotes: {
    en_US: notes,
    es_ES: notes,
    de_DE: notes,
    pl_PL: notes,
    fr_FR: notes,
  },
  migrations: {
    // Nothing to migrate: store.json's new `mempool` field reads as on until the action is run, and
    // going back to 0.2.0 leaves only the mempool's files behind, which that release ignores.
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
