export enum MetricType {
  DISTANCE = 'DISTANCE',
  TEMPERATURE = 'TEMPERATURE',
}

export enum DistanceUnit {
  METER = 'meter',
  CENTIMETER = 'centimeter',
  INCH = 'inch',
  FEET = 'feet',
  YARD = 'yard',
}

export enum TemperatureUnit {
  CELSIUS = 'celsius',
  FAHRENHEIT = 'fahrenheit',
  KELVIN = 'kelvin',
}

export type MetricUnit = DistanceUnit | TemperatureUnit;
