import { MetricType } from '../types';
import { ConverterStrategy } from './ConverterStrategy';
import { DistanceConverter } from './DistanceConverter';
import { TemperatureConverter } from './TemperatureConverter';

export class ConverterFactory {
  private static strategies: Record<MetricType, ConverterStrategy> = {
    [MetricType.DISTANCE]: new DistanceConverter(),
    [MetricType.TEMPERATURE]: new TemperatureConverter(),
  };

  static getConverter(type: MetricType): ConverterStrategy {
    const strategy = this.strategies[type];
    if (!strategy) {
      throw new Error(`No converter found for metric type: ${type}`);
    }
    return strategy;
  }
}
