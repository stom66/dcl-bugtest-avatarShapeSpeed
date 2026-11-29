/** @jsx ReactEcs.createElement */
import { InputAction, inputSystem } from '@dcl/sdk/ecs'
import { Color4 } from '@dcl/sdk/math'
import { Label, ReactEcs, UiEntity } from '@dcl/sdk/react-ecs'


const MOVE_KEYS = [InputAction.IA_FORWARD, InputAction.IA_BACKWARD, InputAction.IA_LEFT, InputAction.IA_RIGHT]


// MARK: isHeld
function isHeld(
	action: InputAction
): boolean {
	return inputSystem.isPressed(action)
}


// MARK: getLocomotion
/** Returns the player's current locomotion state, based on which movement and modifier keys are held. */
function getLocomotion(): string {
	if (!MOVE_KEYS.some(isHeld)) return 'Idle'
	if (isHeld(InputAction.IA_MODIFIER)) return 'Run'
	if (isHeld(InputAction.IA_WALK)) return 'Walk'
	return 'Jog'
}


// MARK: LocomotionPanel
/** Shows the player's current locomotion state: Idle, Walk, Jog or Run. */
export function LocomotionPanel(): ReactEcs.JSX.Element {
	return (
		<UiEntity
			uiTransform={{
				flexDirection: 'column',
				alignItems   : 'center',
				padding      : 16,
				margin       : { right: 12 },
				borderRadius : 16,
				pointerFilter: 'block',
			}}
			uiBackground={{ color: Color4.create(0.08, 0.09, 0.11, 0.85) }}
		>
			<Label
				value="Player"
				fontSize={22}
				color={Color4.create(0.9, 0.92, 0.95, 1)}
				uiTransform={{ width: 160, height: 36, margin: { bottom: 8 } }}
			/>
			<Label
				value={getLocomotion()}
				fontSize={28}
				color={Color4.create(0.55, 0.85, 0.65, 1)}
				uiTransform={{ width: 160, height: 52 }}
			/>
		</UiEntity>
	)
}
