import { reply, serve } from '../utils/workerRpc';
import { readFrozenKit } from './frozenRead';
import type { PreparedFrozenKit } from './frozenContent';

serve({ read: (input: PreparedFrozenKit) => reply(readFrozenKit(input)) });
