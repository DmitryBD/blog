import type { Graphs } from '@/posts';
import { ArtefactMap } from './ArtefactMap';
import { Fleet } from './Fleet';
import { Limits } from './Limits';
import { ProcessDiff } from './ProcessDiff';
import { Session } from './Session';
import { SpecGraph } from './SpecGraph';
import { Spectrum } from './Spectrum';
import { Stack } from './Stack';
import { TicketShape } from './TicketShape';

export const graphs: Graphs = {
  'artefact-map': ArtefactMap,
  session: Session,
  'spec-graph': SpecGraph,
  process: ProcessDiff,
  'ticket-shape': TicketShape,
  fleet: Fleet,
  limits: Limits,
  stack: Stack,
  spectrum: Spectrum,
};
