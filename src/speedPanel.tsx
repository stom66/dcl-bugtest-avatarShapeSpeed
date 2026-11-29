/** @jsx ReactEcs.createElement */
import { Color4 } from '@dcl/sdk/math'
import { Button, Label, ReactEcs, UiEntity } from '@dcl/sdk/react-ecs'

import { getSpeed, JOG_SPEED, RUN_SPEED, setSpeed, WALK_SPEED } from 'src/runner'


const SPEEDS = [
	{ label: 'Walk',   speed: WALK_SPEED },
	{ label: 'Jog',    speed: JOG_SPEED },
	{ label: 'Run',    speed: RUN_SPEED },
	{ label: 'Run x2', speed: RUN_SPEED * 2 },
]


// MARK: SpeedPanel
/** Shows the runner's speed and the Walk / Jog / Run / Run x2 buttons that set it. */
export function SpeedPanel(): ReactEcs.JSX.Element {
	const current = getSpeed()

	return (
		<UiEntity
			uiTransform={{
				flexDirection: 'column',
				alignItems   : 'center',
				padding      : 16,
				borderRadius : 16,
				pointerFilter: 'block',
			}}
			uiBackground={{ color: Color4.create(0.08, 0.09, 0.11, 0.85) }}
		>
			<Label
				value={`Speed: ${current} m/s`}
				fontSize={22}
				color={Color4.create(0.9, 0.92, 0.95, 1)}
				uiTransform={{ width: 300, height: 36, margin: { bottom: 8 } }}
			/>
			<UiEntity uiTransform={{ flexDirection: 'row' }}>
				{SPEEDS.map((entry) => (
					<Button
						key={entry.label}
						value={entry.label}
						variant={current === entry.speed ? 'primary' : 'secondary'}
						fontSize={20}
						uiTransform={{ width: 130, height: 52, margin: { left: 6, right: 6 }, borderRadius: 10 }}
						onMouseDown={() => { setSpeed(entry.speed) }}
					/>
				))}
			</UiEntity>
		</UiEntity>
	)
}
