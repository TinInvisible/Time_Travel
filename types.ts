export enum Destination {
  Future = 'FUTURE',
  Past = 'PAST'
}

export interface TravelConfig {
  message: string;
  year: string;
  themeColor: string;
  accentColor: string;
  icon: 'rocket' | 'hourglass';
}