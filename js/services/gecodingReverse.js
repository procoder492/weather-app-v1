import {geocodingReverseUrl  } from "../apiUrl.js";
export const gecodingReverseApi = async (lat, long) => {
  try {
    const gecodingRes = await fetch(`${geocodingReverseUrl}/reverse?lat=${lat}&lon=${long}&format=json`);
    const data = await gecodingRes.json();


    if (!data) {
      throw new Error("GecodingReverseApi Error");
    }
    const city = data?.address?.city;

    return city;
  } catch (error) {
    console.error("GecodingReverse", error.message);
    return null;
  }


}