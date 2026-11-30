import fsd from '@feature-sliced/steiger-plugin'
import { defineConfig } from 'steiger'

// Frontières FSD vérifiées dans `pnpm lint` (ADR 005).
export default defineConfig([...fsd.configs.recommended])
