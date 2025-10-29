export enum Screen {
  HOME,
  TRIP_RESULTS,
  TRIP_DETAIL,
  CARPOOLING,
  BICYCLE,
  REWARDS,
  MENU,
}

export enum TransportMode {
  BUS = 'BUS',
  TRANSMI = 'TRANSMI',
  WALK = 'WALK',
  CARPOOL = 'CARPOOL',
  BIKE = 'BIKE'
}

export interface TripOption {
  id: string;
  label: string;
  modes: TransportMode[];
  duration: number; // in minutes
  cost: number; // in COP
  co2Saving: number; // in kg
}

export interface CarpoolMatch {
    id: string;
    driver: {
        name: string;
        avatarUrl: string;
        rating: number;
    };
    route: string;
    departureTime: string;
    seatsAvailable: number;
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string; // emoji
    unlocked: boolean;
}

export interface Reward {
    id:string;
    name: string;
    cost: number;
    icon: string; // emoji
}
