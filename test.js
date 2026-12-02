const test = require('node:test');
const assert = require('node:assert');
const { standardDeviationalEllipse } = require('./');

test('four marks keep the label and a short step count makes a shorter ring', () => {
  const points = { type: 'FeatureCollection', features: [
    { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [0, 0] } },
    { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [2, 0] } },
    { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [2, 2] } },
    { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [0, 1] } },
  ] };
  const ring = standardDeviationalEllipse(points, { properties: { name: 'mark' } });
  assert.equal(ring.properties.name, 'mark');
  assert.equal(typeof ring.properties.standardDeviationalEllipse.angle, 'number');
  const short = standardDeviationalEllipse(points, { steps: 4 });
  assert.ok(short.geometry.coordinates[0].length < ring.geometry.coordinates[0].length);
  assert.deepEqual(points.features[0].geometry.coordinates, [0, 0]);
});
