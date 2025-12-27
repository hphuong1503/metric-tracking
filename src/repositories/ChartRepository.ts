import { AppDataSource } from '../data-source';
import { MetricType } from '../domain/types';

export interface ChartDataPoint {
  date: string;
  value: number;
}

export class ChartRepository {

  static async getChartData(
    userId: string,
    metricType: MetricType,
    startDate: Date
  ): Promise<ChartDataPoint[]> {
    const query = `
      SELECT DISTINCT ON (DATE(recorded_at))
        to_char(recorded_at, 'YYYY-MM-DD') as date,
        value
      FROM metric
      WHERE "userId" = $1
        AND type = $2
        AND recorded_at >= $3
      ORDER BY DATE(recorded_at), "created_at" DESC
    `;

    const result = await AppDataSource.query(query, [userId, metricType, startDate]);
    
    return result.map((row: any) => ({
      date: row.date,
      value: parseFloat(row.value),
    }));
  }
}
