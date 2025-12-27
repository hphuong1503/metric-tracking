import { Metric } from '../entities/Metrics';
import { MetricRepository } from '../repositories/MetricRepository';
import { ChartRepository, ChartDataPoint } from '../repositories/ChartRepository';
import { ConverterFactory } from '../domain/converters/ConverterFactory';
import { MetricType, MetricUnit } from '../domain/types';
import { Between, FindOptionsWhere } from 'typeorm';
import e from 'express';

export class MetricService {
  async addMetric(
    userId: string,
    type: MetricType,
    value: number,
    unit: string,
    recordedAt: Date
  ): Promise<Metric> {
    const converter = ConverterFactory.getConverter(type);
    
    if (!converter.supports(unit)) {
      throw new Error(`Unit '${unit}' is not supported for metric type '${type}'`);
    }

    const canonicalValue = converter.toCanonical(value, unit as MetricUnit);

    const metric = new Metric();
    metric.userId = userId;
    metric.type = type;
    metric.value = canonicalValue;
    metric.originalUnit = unit;
    metric.recordedAt = recordedAt;

    return await MetricRepository.save(metric);
  }

  async getMetrics(
    userId: string,
    type: MetricType,
    convertTargetUnit?: string
  ): Promise<any[]> {
    const where: FindOptionsWhere<Metric> = {
      userId,
      type,
    };

    const metrics = await MetricRepository.find({
      where,
      order: { recordedAt: 'DESC' },
    });

    const converter = ConverterFactory.getConverter(type);

    if (convertTargetUnit) {
      if (!converter.supports(convertTargetUnit)) {
        throw new Error(`Target unit '${convertTargetUnit}' is not supported for metric type '${type}'`);
      }
    }else {
      convertTargetUnit = converter.getCanonicalUnit();
    }

    return metrics.map(m => {
      return {
        ...m,
        value: m.value,
        unit: convertTargetUnit
      };
    });
  }

  async getChartData(
    userId: string,
    type: MetricType,
    period: number,
    convertTargetUnit?: string
  ): Promise<ChartDataPoint[]> {
    const now = new Date();
    const startDate = new Date();
    
    startDate.setMonth(now.getMonth() - period);

    const data = await ChartRepository.getChartData(userId, type, startDate);

    const converter = ConverterFactory.getConverter(type);

    if (convertTargetUnit) {
      if (!converter.supports(convertTargetUnit)) {
        throw new Error(`Target unit '${convertTargetUnit}' is not supported for metric type '${type}'`);
      }
    }else {
      convertTargetUnit = converter.getCanonicalUnit();
    }

    return data.map(point => ({
      ...point,
      value: point.value,
      unit: convertTargetUnit
    }));
  }
}
