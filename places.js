let geocoderPromise = null;

async function getGeocoder() {
  if (!geocoderPromise) {
    geocoderPromise = (async () => {
      if (!window.google?.maps?.importLibrary) {
        throw new Error('Google Maps API failed to load. Check your API key.');
      }
      const { Geocoder } = await google.maps.importLibrary('geocoding');
      return new Geocoder();
    })();
  }
  return geocoderPromise;
}

/**
 * @param {number} lat
 * @param {number} lng
 */
export async function reverseGeoCode(lat, lng) {
  const geocoder = await getGeocoder();
  const { results } = await geocoder.geocode({ location: { lat, lng } });
  return _.find(results, r => r.types.includes('locality')) || results[0];
}

/**
 * @param {string} name
 */
export async function geoCode(name) {
  const geocoder = await getGeocoder();
  const { results } = await geocoder.geocode({ address: name });
  return results[0];
}
