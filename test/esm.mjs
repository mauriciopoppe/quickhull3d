import assert from 'node:assert/strict'
import quickhull, { isPointInsideHull } from 'quickhull3d'

const points = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]]
const faces = quickhull(points)
assert.equal(faces.length, 4)
assert.equal(isPointInsideHull([0.1, 0.1, 0.1], points, faces), true)
assert.equal(isPointInsideHull([1, 1, 1], points, faces), false)
