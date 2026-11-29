import { engine, Material, MeshRenderer, Transform } from '@dcl/sdk/ecs'
import { Color4, Quaternion, Vector3 } from '@dcl/sdk/math'

import { RUN_WIDTH } from 'src/runner'


const CENTER_X   = 32
const CENTER_Z   = 32
const WIDTH      = RUN_WIDTH + 4
const DEPTH      = 8
const LINE_SIZE  = 0.05
const THICK_SIZE = 0.15

const FLOOR_COLOR = Color4.create(0.28, 0.3, 0.33, 1)
const LINE_COLOR  = Color4.create(0.45, 0.48, 0.52, 1)


// MARK: initFloor
/** Spawns a muted floor with grid lines every meter and a thicker line every 2 meters, so the runner's progress is easy to read. */
export function initFloor(): void {
	const floor = engine.addEntity()
	Transform.create(floor, {
		position: Vector3.create(CENTER_X, 0.01, CENTER_Z),
		rotation: Quaternion.fromEulerDegrees(90, 0, 0),
		scale   : Vector3.create(WIDTH, DEPTH, 1),
	})
	MeshRenderer.setPlane(floor)
	Material.setPbrMaterial(floor, { albedoColor: FLOOR_COLOR, metallic: 0, roughness: 1 })

	for (let i = 0; i <= WIDTH; i++) {
		const size = i % 2 === 0 ? THICK_SIZE : LINE_SIZE
		addLine(Vector3.create(CENTER_X - WIDTH / 2 + i, 0.02, CENTER_Z), Vector3.create(size, LINE_SIZE, DEPTH))
	}
	for (let i = 0; i <= DEPTH; i++) {
		const size = i % 2 === 0 ? THICK_SIZE : LINE_SIZE
		addLine(Vector3.create(CENTER_X, 0.02, CENTER_Z - DEPTH / 2 + i), Vector3.create(WIDTH, LINE_SIZE, size))
	}
}


// MARK: addLine
function addLine(
	position: Vector3,
	scale   : Vector3
): void {
	const line = engine.addEntity()
	Transform.create(line, { position, scale })
	MeshRenderer.setBox(line)
	Material.setPbrMaterial(line, { albedoColor: LINE_COLOR, metallic: 0, roughness: 1 })
}
