import gpData from "../full_gp_data.json";

import { BASE_URL } from "./";

export interface SpaceTrackGPResponse {
  CCSDS_OMM_VERS: string;
  COMMENT: string;
  CREATION_DATE?: string | null; // API'den gelen tarihler genellikle ISO string olur
  ORIGINATOR: string;
  OBJECT_NAME?: string | null;
  OBJECT_ID?: string | null;
  CENTER_NAME: string;
  REF_FRAME: string;
  TIME_SYSTEM: string;
  MEAN_ELEMENT_THEORY: string;
  EPOCH?: string | null;
  MEAN_MOTION?: string | null;
  ECCENTRICITY?: string | null;
  INCLINATION?: string | null;
  RA_OF_ASC_NODE?: string | null;
  ARG_OF_PERICENTER?: string | null;
  MEAN_ANOMALY?: string | null;
  EPHEMERIS_TYPE?: string | null;
  CLASSIFICATION_TYPE?: string | null;
  NORAD_CAT_ID: string;
  ELEMENT_SET_NO?: string | null;
  REV_AT_EPOCH?: string | null;
  BSTAR?: string | null;
  MEAN_MOTION_DOT?: string | null;
  MEAN_MOTION_DDOT?: string | null;
  SEMIMAJOR_AXIS?: string | null;
  PERIOD?: string | null;
  APOAPSIS?: string | null;
  PERIAPSIS?: string | null;
  OBJECT_TYPE?: string | null;
  RCS_SIZE?: string | null;
  COUNTRY_CODE?: string | null;
  LAUNCH_DATE?: string | null;
  SITE?: string | null;
  DECAY_DATE?: string | null;
  FILE?: string | null;
  GP_ID: string;
  TLE_LINE0?: string | null;
  TLE_LINE1?: string | null;
  TLE_LINE2?: string | null;
}

export default async function getSatellites(loginCookie: string) {
  // const response = await fetch(
  //   `${BASE_URL}/basicspacedata/query/class/gp/format/json/emptyresult/show`,
  //   {
  //     headers: { Cookie: loginCookie },
  //   },
  // );
  //
  // if (!response.ok) {
  //   console.log(await response.text());
  //   throw new Error("GP endpoint'de hata oluştu.");
  // }
  //
  // const newSatellites = (await response.json()) as SpaceTrackGPResponse[];
  const newSatellites = gpData as SpaceTrackGPResponse[];

  return newSatellites;
}
