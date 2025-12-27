import { MetricUnit } from '../types';

export interface ConverterStrategy {
  toCanonical(value: number, fromUnit: MetricUnit): number;
  fromCanonical(value: number, toUnit: MetricUnit): number;
  supports(unit: string): boolean;
  getCanonicalUnit(): MetricUnit;
}
