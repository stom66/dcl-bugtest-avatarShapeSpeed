/** @jsx ReactEcs.createElement */
import { ReactEcs, ReactEcsRenderer, UiEntity } from '@dcl/sdk/react-ecs'

import { LocomotionPanel } from 'src/locomotionPanel'
import { SpeedPanel } from 'src/speedPanel'


// MARK: setupUi
/** Draws the locomotion panel and the speed panel side by side at the bottom center of the screen. */
export function setupUi(): void {
	ReactEcsRenderer.setUiRenderer(Ui, {
		virtualWidth : 1920,
		virtualHeight: 1080,
		screenInset  : 'interactable',
	})
}


// MARK: Ui
function Ui(): ReactEcs.JSX.Element {
	return (
		<UiEntity
			uiTransform={{
				width         : '100%',
				height        : '100%',
				justifyContent: 'center',
				alignItems    : 'flex-end',
				pointerFilter : 'none',
			}}
		>
			<UiEntity uiTransform={{ flexDirection: 'row', margin: { bottom: 24 } }}>
				<LocomotionPanel />
				<SpeedPanel />
			</UiEntity>
		</UiEntity>
	)
}
