import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v_0_1_0_0 } from './v0.1.0_0'
import { v_0_1_0_1 } from './v0.1.0_1'
import { v_0_2_0_0 } from './v0.2.0_0'

export const versionGraph = VersionGraph.of({
  current,
  other: [v_0_1_0_0, v_0_1_0_1, v_0_2_0_0],
})
