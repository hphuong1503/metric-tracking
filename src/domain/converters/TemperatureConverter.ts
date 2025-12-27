import { TemperatureUnit } from '../types';
import { ConverterStrategy } from './ConverterStrategy';

export class TemperatureConverter implements ConverterStrategy {
  toCanonical(value: number, fromUnit: TemperatureUnit): number {
    switch (fromUnit) {
      case TemperatureUnit.CELSIUS:
        return value + 273.15;
      case TemperatureUnit.FAHRENHEIT:
        return (value - 32) * (5 / 9) + 273.15;
      case TemperatureUnit.KELVIN:
        return value;
      default:
        throw new Error(`Unsupported temperature unit: ${fromUnit}`);
    }
  }

  fromCanonical(value: number, toUnit: TemperatureUnit): number {
    switch (toUnit) {
      case TemperatureUnit.CELSIUS:
        return value - 273.15;
      case TemperatureUnit.FAHRENHEIT:
        return (value - 273.15) * (9 / 5) + 32;
      case TemperatureUnit.KELVIN:
        return value;
      default:
        throw new Error(`Unsupported temperature unit: ${toUnit}`);
    }
  }

  supports(unit: string): boolean {
    return Object.values(TemperatureUnit).includes(unit as TemperatureUnit);
  }

  getCanonicalUnit(): TemperatureUnit {
    return TemperatureUnit.KELVIN;
  }
}
