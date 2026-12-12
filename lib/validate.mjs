import { isCompletePath } from './stations.mjs';

// Only the city-level area is stored, never an exact address.
export const roundCoord = (x) => Math.round(Number(x) * 10) / 10;

export function validateTruth(body) {
  const errors = [];
  const truth = String(body.truth || '').trim();
  const city = String(body.city || '').trim();
  const name = String(body.name || '').trim();
  const lat = Number(body.lat);
  const lng = Number(body.lng);
  if (truth.length < 20) errors.push('truth');
  if (truth.length > 2000) errors.push('truth-long');
  if (!city || city.length > 80) errors.push('city');
  if (name.length > 80) errors.push('name-long');
  if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lng) || lng < -180 || lng > 180) errors.push('location');
  if (!isCompletePath(body.path)) errors.push('path');
  return { errors, value: { truth, city, name: name || null, lat: roundCoord(lat), lng: roundCoord(lng), path: Array.isArray(body.path) ? body.path : [] } };
}
