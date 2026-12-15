// Posizione reale del sole (algoritmo NOAA) e ora locale Europe/Rome.
import { DEG, clamp } from './util.js';

function lastSundayUTC(year, month) {
  const d = new Date(Date.UTC(year, month + 1, 0, 1, 0, 0));
  d.setUTCDate(d.getUTCDate() - d.getUTCDay());
  return d; // ultima domenica del mese, 01:00 UTC
}

// scostamento dell'ora di Roma da UTC (ore) per un istante UTC
export function romeOffset(utc) {
  const y = utc.getUTCFullYear();
  const start = lastSundayUTC(y, 2);
  const end = lastSundayUTC(y, 9);
  return utc >= start && utc < end ? 2 : 1;
}

// data 'YYYY-MM-DD' + minuti dalla mezzanotte locale -> Date UTC
export function localToUTC(dateStr, minutes) {
  const [Y, M, D] = dateStr.split('-').map(Number);
  const base = Date.UTC(Y, M - 1, D, 0, 0, 0);
  let utc = new Date(base + (minutes - 60) * 60000);
  const off = romeOffset(utc);
  utc = new Date(base + (minutes - off * 60) * 60000);
  return utc;
}

export function utcToLocalMinutes(utc) {
  const off = romeOffset(utc);
  return (utc.getUTCHours() + off) * 60 + utc.getUTCMinutes() + utc.getUTCSeconds() / 60;
}

export function dayOfYear(dateStr) {
  const [Y, M, D] = dateStr.split('-').map(Number);
  return Math.round((Date.UTC(Y, M - 1, D) - Date.UTC(Y, 0, 1)) / 86400000) + 1;
}

// restituisce { elevation, azimuth } in gradi; azimut da nord in senso orario
export function sunPosition(utc, lat, lon) {
  const jd = utc.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525;
  const L0 = (((280.46646 + T * (36000.76983 + 0.0003032 * T)) % 360) + 360) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const Mr = M * DEG;
  const C = Math.sin(Mr) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * Mr) * (0.019993 - 0.000101 * T) + Math.sin(3 * Mr) * 0.000289;
  const trueLong = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const lambda = trueLong - 0.00569 - 0.00478 * Math.sin(omega * DEG);
  const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const eps = eps0 + 0.00256 * Math.cos(omega * DEG);
  const decl = Math.asin(Math.sin(eps * DEG) * Math.sin(lambda * DEG));
  const y = Math.tan((eps * DEG) / 2) ** 2;
  const L0r = L0 * DEG;
  const eot = 4 / DEG * (y * Math.sin(2 * L0r) - 2 * e * Math.sin(Mr) + 4 * e * y * Math.sin(Mr) * Math.cos(2 * L0r)
    - 0.5 * y * y * Math.sin(4 * L0r) - 1.25 * e * e * Math.sin(2 * Mr));
  const minutes = utc.getUTCHours() * 60 + utc.getUTCMinutes() + utc.getUTCSeconds() / 60 + utc.getUTCMilliseconds() / 60000;
  let tst = (minutes + eot + 4 * lon) % 1440;
  if (tst < 0) tst += 1440;
  let ha = tst / 4 - 180;
  const latr = lat * DEG, har = ha * DEG;
  const cosZ = clamp(Math.sin(latr) * Math.sin(decl) + Math.cos(latr) * Math.cos(decl) * Math.cos(har), -1, 1);
  const zen = Math.acos(cosZ);
  let elev = 90 - zen / DEG;
  // rifrazione atmosferica (NOAA)
  let refr = 0;
  if (elev < 85 && elev > -0.575) {
    const te = Math.tan(elev * DEG);
    if (elev > 5) refr = 58.1 / te - 0.07 / te ** 3 + 0.000086 / te ** 5;
    else refr = 1735 + elev * (-518.2 + elev * (103.4 + elev * (-12.79 + elev * 0.711)));
  } else if (elev <= -0.575) {
    refr = -20.774 / Math.tan(elev * DEG);
  }
  elev += refr / 3600;
  const az = (Math.atan2(Math.sin(har), Math.cos(har) * Math.sin(latr) - Math.tan(decl) * Math.cos(latr)) / DEG + 180 + 360) % 360;
  return { elevation: elev, azimuth: az, declination: decl / DEG };
}

// alba e tramonto (minuti locali) per data e luogo
export function sunTimes(dateStr, lat, lon) {
  let rise = null, set = null, prev = null;
  for (let m = 0; m <= 1440; m += 2) {
    const el = sunPosition(localToUTC(dateStr, m), lat, lon).elevation;
    if (prev !== null) {
      if (prev < -0.833 && el >= -0.833 && rise === null) rise = m;
      if (prev >= -0.833 && el < -0.833) set = m;
    }
    prev = el;
  }
  return { rise, set };
}

// direzione verso il sole in coordinate three.js (X est, Y su, Z -nord)
export function sunVector(elevDeg, azDeg, out) {
  const el = elevDeg * DEG, az = azDeg * DEG;
  out.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
  return out;
}

// quota neve sull'Etna (m) e secchezza della vegetazione (0..1) per giorno dell'anno
export function seasonParams(doy) {
  const snowKnots = [[1, 1700], [45, 1650], [80, 1900], [110, 2300], [140, 2800], [165, 3600], [290, 3600], [315, 2500], [340, 1900], [366, 1700]];
  const dryKnots = [[1, 0.05], [60, 0.0], [110, 0.1], [150, 0.45], [190, 0.85], [235, 0.95], [270, 0.75], [300, 0.4], [330, 0.15], [366, 0.05]];
  const interp = (k) => {
    for (let i = 1; i < k.length; i++) {
      if (doy <= k[i][0]) {
        const t = (doy - k[i - 1][0]) / (k[i][0] - k[i - 1][0]);
        return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * t;
      }
    }
    return k[k.length - 1][1];
  };
  return { snowLine: interp(snowKnots), dryness: interp(dryKnots) };
}
