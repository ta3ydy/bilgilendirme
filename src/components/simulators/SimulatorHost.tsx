import React from 'react';
import {
  OvercrowdingSimulator,
  HvacSimulator,
  AccessibilitySimulator,
  AcousticSimulator,
  QuietCabinSimulator,
} from './BusSimulators';
import {
  LuggageRackSimulator,
  HsrConnectivitySimulator,
  RestroomIotSimulator,
  ErgonomicSeatSimulator,
  PidDisplaySimulator,
} from './RailSimulators';
import { EvacuationSimulator, NightSafetySimulator } from './SafetySimulators';

interface SimulatorHostProps {
  briefId: string;
}

export function SimulatorHost({ briefId }: SimulatorHostProps) {
  switch (briefId) {
    case 'brief-01':
      return <OvercrowdingSimulator />;
    case 'brief-02':
      return <HvacSimulator />;
    case 'brief-03':
      return <AccessibilitySimulator />;
    case 'brief-04':
      return <AcousticSimulator />;
    case 'brief-05':
      return <QuietCabinSimulator />;
    case 'brief-06':
      return <LuggageRackSimulator />;
    case 'brief-07':
      return <HsrConnectivitySimulator />;
    case 'brief-08':
      return <RestroomIotSimulator />;
    case 'brief-09':
      return <ErgonomicSeatSimulator />;
    case 'brief-10':
      return <PidDisplaySimulator />;
    case 'brief-11':
      return <EvacuationSimulator />;
    case 'brief-12':
      return <NightSafetySimulator />;
    default:
      return null;
  }
}
