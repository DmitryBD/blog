import type { Graphs } from '@/posts';
import { Defects } from './Defects';
import { Kit } from './Kit';
import { Layers } from './Layers';
import { Ledger } from './Ledger';
import { Options } from './Options';
import { Pipeline } from './Pipeline';
import { Timeline } from './Timeline';

export const graphs: Graphs = {
  kit: Kit,
  options: Options,
  pipeline: Pipeline,
  layers: Layers,
  timeline: Timeline,
  defects: Defects,
  ledger: Ledger,
};
