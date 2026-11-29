import { initFloor } from 'src/floor'
import { initRunner } from 'src/runner'
import { setupUi } from 'src/ui'


// MARK: main
/** Scene entry. Spawns the floor and the runner, and opens the UI panels. */
export function main(): void {
	initFloor()
	initRunner()
	setupUi()
}
