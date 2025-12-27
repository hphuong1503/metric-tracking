import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from 'typeorm';
import { MetricType } from '../domain/types';

@Entity()
@Index('idx_metrics_userid_type_recordedat', ['userId', 'type' ,'recordedAt'])
export class Metric {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column({
    type: 'enum',
    enum: MetricType,
  })
  type!: MetricType;

  /**
   * Metric value stored in canonical unit.
   * - Distance: meter
   * - Temperature: kelvin
   */
  @Column('double precision')
  value!: number;

  @Column({ name: 'original_unit' })
  originalUnit!: string;

  @Column({name: 'recorded_at', type: 'date' , nullable: false})
  recordedAt!: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
