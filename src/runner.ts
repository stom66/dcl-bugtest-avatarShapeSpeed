import { AvatarShape, engine, Entity, MeshRenderer, Transform } from '@dcl/sdk/ecs'
import { Color3, Quaternion, Vector3 } from '@dcl/sdk/math'


/** Default player walk speed in meters per second. */
export const WALK_SPEED = 1.5

/** Default player jog speed in meters per second. */
export const JOG_SPEED = 8

/** Default player run speed in meters per second. */
export const RUN_SPEED = 10

/** Total width of the runner's path in meters. */
export const RUN_WIDTH = 32

const CENTER_X   = 32
const HALF_RANGE = RUN_WIDTH / 2

let runner   : Entity
let speed    : number = RUN_SPEED
let direction: number = 1


// MARK: getSpeed
/** Returns the current run speed in meters per second. */
export function getSpeed(): number {
	return speed
}


// MARK: setSpeed
/**
 * Sets the run speed in meters per second.
 * @param value - the new speed in meters per second
 */
export function setSpeed(
	value: number
): void {
	speed = value
}


// MARK: runSystem
function runSystem(
	dt: number
): void {
	const transform = Transform.getMutable(runner)
	const x         = transform.position.x + direction * speed * dt

	if (Math.abs(x - CENTER_X) >= HALF_RANGE) direction = -direction

	transform.position.x = Math.max(CENTER_X - HALF_RANGE, Math.min(CENTER_X + HALF_RANGE, x))
	transform.rotation   = Quaternion.fromEulerDegrees(0, direction > 0 ? 90 : 270, 0)
}


// MARK: initRunner
/** Spawns a single default AvatarShape with a default cube, running side to side at the scene center. */
export function initRunner(): void {
	runner = engine.addEntity()
	Transform.create(runner, { position: Vector3.create(CENTER_X - HALF_RANGE, 0, 32) })
	MeshRenderer.setBox(runner)
	AvatarShape.create(runner, { id: 'runner', skinColor: Color3.create(1, 0.9, 0.1), wearables: [], emotes: [] })

	engine.addSystem(runSystem)
}
