import { AppDataSource } from '../data-source';
import { Metric } from '../entities/Metrics';

export const MetricRepository = AppDataSource.getRepository(Metric);
