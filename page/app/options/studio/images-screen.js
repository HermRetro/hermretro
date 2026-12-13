import { jsx } from '#sdk'
import { ImageSettings } from '#app/setup/first-run/image.js'
import { useStudioSetup } from '#app/setup/first-run/use-studio-setup.js'
import { useNotifyError } from './notify-error.js'

function useImageRows() {
  const setup = useStudioSetup({ checks: false })
  useNotifyError(setup.error)
  return { rows: [], below: jsx(ImageSettings, { binding: setup.binding.current }) }
}

export const IMAGES_SCREEN = { title: 'Image generation', useRows: useImageRows }
