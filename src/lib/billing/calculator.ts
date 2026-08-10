
export function calculateConsumption(previousReading: number, currentReading: number): number {
  if (currentReading < previousReading) {
    throw new Error("Current reading cannot be lower than the previous reading.");
  }
  
  const consumption = Number((currentReading - previousReading).toFixed(2));
  return consumption;
}

export function calculateCharge(consumptionKwh: number, ratePerKwh: number): number {
  if (consumptionKwh < 0 || ratePerKwh < 0) {
    throw new Error("Consumption and rate must be positive values.");
  }

  const charge = Number((consumptionKwh * ratePerKwh).toFixed(2));
  return charge;
}