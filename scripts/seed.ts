import { AppDataSource } from '../src/data-source';
import { Metric } from '../src/entities/Metrics';
import { MetricType, DistanceUnit, TemperatureUnit } from '../src/domain/types';

const seed = async () => {
  try {
    await AppDataSource.initialize();
    console.log('Data Source has been initialized!');

    const metricRepository = AppDataSource.getRepository(Metric);

    const users = ['1', '2'];
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - 2);

    const metrics: Metric[] = [];

    // Loop through each day
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      for (const userId of users) {
        // Generate 1-3 records per type per day
        
        // Distance
        const distanceCount = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < distanceCount; i++) {
          const metric = new Metric();
          metric.userId = userId;
          metric.type = MetricType.DISTANCE;
          metric.value = parseFloat((Math.random() * 1000 + 100).toFixed(2)); // 100 - 1100
          metric.originalUnit = userId === '1' ? DistanceUnit.METER : DistanceUnit.FEET;
          
          // Random time in that day
          const recordDate = new Date(d);
          // recordDate.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
          metric.recordedAt = recordDate;
          
          metrics.push(metric);
        }

        // Temperature
        const tempCount = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < tempCount; i++) {
          const metric = new Metric();
          metric.userId = userId;
          metric.type = MetricType.TEMPERATURE;
          metric.value = parseFloat((Math.random() * 30 + 10).toFixed(2)); // 10 - 40
          metric.originalUnit = userId === '1' ? TemperatureUnit.CELSIUS : TemperatureUnit.FAHRENHEIT;
          
          // Random time in that day
          const recordDate = new Date(d);
          // recordDate.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
          metric.recordedAt = recordDate;
          
          metrics.push(metric);
        }
      }
    }

    console.log(`Generated ${metrics.length} metrics. Saving...`);
    
    // Save in chunks to avoid memory issues
    const chunkSize = 100;
    for (let i = 0; i < metrics.length; i += chunkSize) {
        const chunk = metrics.slice(i, i + chunkSize);
        await metricRepository.save(chunk);
        console.log(`Saved chunk ${Math.min(i + chunkSize, metrics.length)}/${metrics.length}`);
    }

    console.log('Seeding completed successfully.');

  } catch (error) {
    console.error('Error during seeding:', error);
  } finally {
    await AppDataSource.destroy();
  }
};

seed();
