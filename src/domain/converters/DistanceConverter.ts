import { DistanceUnit } from '../types';
import { ConverterStrategy } from './ConverterStrategy';

export class DistanceConverter implements ConverterStrategy {
  // Conversion factors to meters
  private static readonly TO_METER: Record<DistanceUnit, number> = {
    [DistanceUnit.METER]: 1,
    [DistanceUnit.CENTIMETER]: 0.01,
    [DistanceUnit.INCH]: 0.0254,
    [DistanceUnit.FEET]: 0.3048,
    [DistanceUnit.YARD]: 0.9144,
  };

  toCanonical(value: number, fromUnit: DistanceUnit): number {
    const factor = DistanceConverter.TO_METER[fromUnit];
    if (factor === undefined) {
      throw new Error(`Unsupported distance unit: ${fromUnit}`);
    }
    return value * factor;
  }

  fromCanonical(value: number, toUnit: DistanceUnit): number {
    const factor = DistanceConverter.TO_METER[toUnit];
    if (factor === undefined) {
      throw new Error(`Unsupported distance unit: ${toUnit}`);
    }
    return value / factor;
  }

  supports(unit: string): boolean {
    return Object.values(DistanceUnit).includes(unit as DistanceUnit);
  }

  getCanonicalUnit(): DistanceUnit {
    return DistanceUnit.METER;
  }
}
