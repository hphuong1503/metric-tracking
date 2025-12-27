import { Request, Response } from 'express';
import { MetricService } from '../services/MetricService';
import { MetricType } from '../domain/types';
import { parseDateOnly } from '../utils/validation';

const metricService = new MetricService();

export class MetricController {
  static async create(req: Request, res: Response) {
    try {
      const { userId, type, value, unit, recordedAt } = req.body;

      if (!userId || !type || value === undefined || !unit || !recordedAt) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      if (!Object.values(MetricType).includes(type)) {
        return res.status(400).json({ message: 'Invalid metric type' });
      }

      const parsedRecordedAt = parseDateOnly(recordedAt);
      if (!parsedRecordedAt) {
        return res.status(400).json({ message: 'Invalid recordedAt format. Expected YYYY-MM-DD' });
      }

      const metric = await metricService.addMetric(
        userId,
        type,
        parseFloat(value),
        unit.toLowerCase(),
        parsedRecordedAt
      );

      return res.status(201).json(metric);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async list(req: Request, res: Response) {
    try {
      const { userId, type, unit } = req.query;

      if (!userId || !type) {
        return res.status(400).json({ message: 'userId and type are required' });
      }

      const metrics = await metricService.getMetrics(
        userId as string,
        type as MetricType,
        unit ? (unit as string).toLowerCase() : undefined
      );

      return res.json(metrics);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async getChart(req: Request, res: Response) {
    console.log('getChart called with query:', req.query);
    try {
      const { userId, type, period, unit } = req.query;

      if (!userId || !type || !period) {
        return res.status(400).json({ message: 'userId, type, and period are required' });
      }

      if ( period !== '1' && period !== '2' ) {
        return res.status(400).json({ message: 'Period must be 1 or 2' });
      }
      
      const data = await metricService.getChartData(
        userId as string,
        type as MetricType,
        Number(period),
        unit ? (unit as string).toLowerCase() : undefined
      );

      return res.json(data);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}
