import { Router } from 'express';
import { MetricController } from './controllers/MetricController';
const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Metric:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: The auto-generated id of the metric
 *         userId:
 *           type: string
 *           description: The user ID associated with the metric
 *         type:
 *           type: string
 *           enum: [DISTANCE, TEMPERATURE]
 *           description: The type of the metric
 *         value:
 *           type: number
 *           description: The value of the metric
 *         unit:
 *           type: string
 *           description: The unit of the metric
 *         recordedAt:
 *           type: string
 *           format: date
 *           description: The date the metric was recorded (YYYY-MM-DD)
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: The timestamp when the metric was created
 *     MetricInput:
 *       type: object
 *       required:
 *         - userId
 *         - type
 *         - value
 *         - unit
 *         - recordedAt
 *       properties:
 *         userId:
 *           type: string
 *           description: The user ID
 *         type:
 *           type: string
 *           enum: [DISTANCE, TEMPERATURE]
 *           description: The type of the metric
 *         value:
 *           type: number
 *           description: The value of the metric
 *         unit:
 *           type: string
 *           description: The unit of the metric
 *         recordedAt:
 *           type: string
 *           format: date
 *           description: The date the metric was recorded (YYYY-MM-DD)
 *     ChartDataPoint:
 *       type: object
 *       properties:
 *         date:
 *           type: string
 *           description: The date of the data point
 *         value:
 *           type: number
 *           description: The value of the metric
 *         unit:
 *           type: string
 *           description: The unit of the metric
 */

/**
 * @swagger
 * /metrics:
 *   post:
 *     summary: Create a new metric
 *     tags: [Metrics]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MetricInput'
 *     responses:
 *       201:
 *         description: The metric was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Metric'
 *       400:
 *         description: Bad request (missing fields, invalid type/date)
 *       500:
 *         description: Server error
 */
router.post('/metrics', MetricController.create);

/**
 * @swagger
 * /metrics:
 *   get:
 *     summary: Returns the list of metrics
 *     tags: [Metrics]
 *     parameters:
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *         required: true
 *         description: The user ID
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [DISTANCE, TEMPERATURE]
 *         required: true
 *         description: The type of metric
 *       - in: query
 *         name: unit
 *         schema:
 *           type: string
 *         description: Convert values to this unit
 *     responses:
 *       200:
 *         description: The list of the metrics
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Metric'
 *       400:
 *         description: Bad request
 */
router.get('/metrics', MetricController.list);

/**
 * @swagger
 * /metrics/chart:
 *   get:
 *     summary: Get chart data for metrics
 *     tags: [Metrics]
 *     parameters:
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *         required: true
 *         description: The user ID
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [DISTANCE, TEMPERATURE]
 *         required: true
 *         description: The type of metric
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: ['1', '2']
 *         required: true
 *         description: The period in months (1 or 2)
 *       - in: query
 *         name: unit
 *         schema:
 *           type: string
 *         description: Convert values to this unit
 *     responses:
 *       200:
 *         description: Chart data
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ChartDataPoint'
 *       400:
 *         description: Bad request
 */
router.get('/metrics/chart', MetricController.getChart);

export default router;
