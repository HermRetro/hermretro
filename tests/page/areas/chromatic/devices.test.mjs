// Which camera and microphone are a Chromatic's, and what is said when one does not open.
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { findChromatics, openCamera, openSound } from '../../../../page/areas/chromatic/devices.js'

function connected(...devices) {
  const listed = devices.map(([kind, deviceId, label, groupId = '']) => ({ kind, deviceId, label, groupId }))
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { enumerateDevices: async () => listed } })
}

function refusing(error) {
  const getUserMedia = async () => { throw Object.assign(new Error('refused'), error) }
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia } })
}

test("a Chromatic's sound is the microphone of its player number", async () => {
  connected(
    ['videoinput', 'webcam', 'FaceTime HD Camera'],
    ['videoinput', 'c1', 'Chromatic - Player 01 (374e:013f)'], ['videoinput', 'c2', 'Chromatic - Player 02 (374e:013f)'],
    ['audioinput', 'default', 'Default - Chromatic - Player 02 (374e:013f)'], ['audioinput', 'webcam', 'FaceTime HD Microphone'],
    ['audioinput', 's2', 'Chromatic - Player 02 (374e:013f)'], ['audioinput', 's1', 'Chromatic - Player 01 (374e:013f)']
  )
  assert.deepEqual(await findChromatics(), [{ camera: 'c1', player: 1, sound: 's1' }, { camera: 'c2', player: 2, sound: 's2' }])
})

test('on a Mac, which cuts the end of a microphone’s name, it is the one of the same device or the only one', async () => {
  const cameras = [['videoinput', 'c1', 'Chromatic - Player 01 (374e:013f)', 'g1'], ['videoinput', 'c2', 'Chromatic - Player 02 (374e:013f)', 'g2']]
  connected(...cameras, ['audioinput', 's2', 'Chromatic - Player 0', 'g2'], ['audioinput', 's1', 'Chromatic - Player 0', 'g1'])
  assert.deepEqual((await findChromatics()).map(({ sound }) => sound), ['s1', 's2'])

  connected(cameras[0], ['audioinput', 's1', 'Chromatic - Player 0', 'another'])
  assert.deepEqual((await findChromatics()).map(({ sound }) => sound), ['s1'])

  connected(...cameras, ['audioinput', 's', 'Chromatic - Player 0'])
  assert.deepEqual((await findChromatics()).map(({ sound }) => sound), [undefined, undefined], 'whose it is cannot be told')
})

test('a different player or an unrelated microphone never supplies the sound', async () => {
  const camera = ['videoinput', 'video', 'Chromatic - Player 01 (374e:0101)', 'group']
  for (const label of ['Chromatic - Player 02 (374e:0102)', 'Room Chromatic microphone', 'Chromatic Tuner']) {
    connected(camera, ['audioinput', 'other', label])
    assert.equal((await findChromatics())[0].sound, undefined, label)
  }
  connected(camera, ['audioinput', 'other', 'Chromatic - Player 02', 'group'])
  assert.equal((await findChromatics())[0].sound, undefined)
  connected(camera, ['audioinput', 'own', 'Microphone (Chromatic - Player 01)'])
  assert.equal((await findChromatics())[0].sound, 'own')
})

test('a repeated player number needs an unambiguous device group', async () => {
  const label = 'Chromatic - Player 01'
  const cameras = [['videoinput', 'c1', label, 'g1'], ['videoinput', 'c2', label, 'g2']]
  connected(...cameras, ['audioinput', 's', label])
  assert.deepEqual((await findChromatics()).map(({ sound }) => sound), [undefined, undefined])
  connected(...cameras, ['audioinput', 's2', label, 'g2'], ['audioinput', 's1', label, 'g1'])
  assert.deepEqual((await findChromatics()).map(({ sound }) => sound), ['s1', 's2'])
  connected(cameras[0], ['audioinput', 's2', label], ['audioinput', 's1', label])
  assert.equal((await findChromatics())[0].sound, undefined)
  connected(cameras[0], ['videoinput', 'c2', label, 'g1'], ['audioinput', 's1', label, 'g1'])
  assert.deepEqual((await findChromatics()).map(({ sound }) => sound), [undefined, undefined])
})

test('a camera that does not open says what to do about it', async () => {
  const said = async (error, open = openCamera) => {
    refusing(error)
    return open({}).catch(({ message }) => message)
  }
  assert.equal(await said({ name: 'OverconstrainedError', constraint: 'width' }), 'Update your Chromatic’s firmware.')
  assert.equal(await said({ name: 'OverconstrainedError', constraint: 'deviceId' }), 'No Chromatic found')
  assert.equal(await said({ name: 'NotFoundError' }), 'No Chromatic found')
  assert.equal(await said({ name: 'NotAllowedError' }), 'Allow the camera for Hermes in System Settings.')
  assert.equal(await said({ name: 'NotReadableError' }), 'Another app may be using your Chromatic’s camera.')
  assert.equal(await said({ name: 'NotAllowedError' }, openSound), 'Allow the microphone for Hermes in System Settings.')
})
