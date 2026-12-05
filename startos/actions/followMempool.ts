import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  enabled: Value.toggle({
    name: i18n('Follow the Mempool'),
    description: i18n(
      'When on, Cesspool follows your node’s mempool: every transaction waiting to be mined is graded as it arrives, the Mempool page shows the blocks your node would make and grades the one it is building, and a transaction page follows a transaction from the mempool into a block. It asks your node what is new every two seconds and uses a little CPU for each new transaction. Turning it off removes the mempool’s files; everything graded in blocks stays.',
    ),
    default: true,
  }),
})

export const followMempool = sdk.Action.withInput(
  'follow-mempool',

  {
    name: i18n('Mempool'),
    description: i18n(
      'Turn the mempool pages on or off: the holding tank, the projected blocks and waiting transactions.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  inputSpec,

  async ({ effects }) => ({
    enabled: (await storeJson.read((s) => s?.mempool).const(effects)) ?? true,
  }),

  async ({ effects, input }) =>
    storeJson.merge(effects, { mempool: input.enabled }),
)
