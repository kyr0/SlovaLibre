import { createProviders } from "../vendor/defuss-backplane/src/russian/providers"
import { readProviders } from "./settings"
export { bindProviders, providerFields } from "./settings"
export { Direct } from "./voice/direct"
export { localData } from "./local-data"

// No implicit process.env lookup or build-time secrets in the Pages bundle.
export const providers = createProviders(readProviders())
