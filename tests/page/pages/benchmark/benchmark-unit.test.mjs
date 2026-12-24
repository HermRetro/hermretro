import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { registerAliases } from '../../aliases.mjs'

registerAliases()

// --- benchmark-numbers ---
await (async () => {
  const { totals } = await import('#pages/benchmark/numbers.js')

  const run = (state, seconds, usd) => ({ state, result: seconds === undefined ? null : { seconds, cost: { usd } } })

  test('a batch\'s totals add up its started runs, a reported zero included, and leave out runs that never started', () => {
    assert.deepEqual(totals([run('finished', 60, 0), run('failed', 30, 1.5), run('waiting'), run('not_run')]), { finished: 1, seconds: 90, usd: 1.5 })
  })

  test('a total is unknown while a started run has not reported its number', () => {
    assert.deepEqual(totals([run('finished', 60, 2), run('failed', 30, null)]), { finished: 1, seconds: 90, usd: null })
    assert.deepEqual(totals([run('finished', 60, 2), run('stopped')]), { finished: 1, seconds: null, usd: null })
  })

  test('a batch with no run started yet has no totals', () => {
    assert.deepEqual(totals([run('waiting'), run('waiting')]), { finished: 0, seconds: null, usd: null })
  })
})()

// --- benchmark-target ---
await (async () => {
  const { scenario } = await import('../../sdk-stub.mjs')
  const { routingVisit } = await import('#core/routing.js')
  const { benchmarkTarget } = await import('#pages/benchmark/target.js')

  test('a target names the gateway its requests go to, also after the studio route is gone', () => {
    const { discovery } = routingVisit()

    discovery.selection = { route: { connectionId: 'studio-gateway', profile: 'hermretro' }, profile: 'hermretro' }
    const target = benchmarkTarget()
    discovery.selection = null

    assert.equal(target.connection, 'studio-gateway')
    assert.equal(target.key, JSON.stringify(['studio-gateway', true]))
  })

  test('on the studio profile itself it is the app\'s own gateway', () => {
    scenario.connectionId = 'app-gateway'
    scenario.appProfile = 'hermretro'
    const target = benchmarkTarget()

    assert.equal(target.connection, 'app-gateway')
    assert.equal(target.here, true)
  })
})()

// --- benchmark-tool-kinds ---
await (async () => {
  const { kindOf, toolKinds } = await import('#pages/benchmark/batches/tool-kinds.js')

  test('the original tool groups stay classified while future names can fall back to Other', () => {
    const manifest = readFileSync(new URL('../../../../skills/plugin.yaml', import.meta.url), 'utf8')
    const declared = manifest.split('provides_tools:\n')[1].split('\n').filter(line => line.startsWith('  - ')).map(line => line.slice(4).trim())
    const expected = {
      Project: `
        game_info plan_ask plan_progress plan_review session_status project_discover project_select
        project_create project_create_blank project_inspect project_inventory project_refresh settings_update
        engine_field_inspect engine_field_update world_dependencies`,
      'Scenes and scripts': `
        scene_create scene_update actor_create dialogue_update tilemap_atlas_create tilemap_create
        tilemap_inspect tilemap_edit tilemap_compile scene_inspect scene_delete scene_apply actor_inspect
        actor_update actor_delete trigger_inspect trigger_create trigger_update trigger_delete script_inspect
        script_edit script_transition event_describe variable_inspect variable_set variable_delete
        collision_inspect collision_edit dialogue_analyze dialogue_preview`,
      'Art and sound': `
        graphics_analyze graphics_reduce graphics_to_c asset_import asset_inspect music_compose asset_update
        asset_delete sprite_inspect sprite_edit sprite_preview sprite_contact_sheet palette_inspect
        palette_create palette_update palette_assign palette_paint graphics_analyze_scene graphics_preview_scene`,
      'Builds and playtests': `
        present_game playtest build_report web_build web_preview web_preview_close c_check rom_build rom_inspect
        toolchain_prepare toolchain_doctor emulator_run emulator_replay emulator_step emulator_observe
        emulator_input_test emulator_trials emulator_inspect emulator_audio emulator_status emulator_close emulator_review emulator_checkpoint
        emulator_recording emulator_clip emulator_debug`,
      Other: 'studio_device_cli game_publish game_contribute device_capture device setup flash play'
    }
    for (const [kind, tools] of Object.entries(expected)) {
      for (const short of tools.trim().split(/\s+/)) {
        const name = `chromatic_${short}`
        assert.ok(declared.includes(name), name)
        assert.equal(kindOf(name), kind, name)
      }
    }
    assert.equal(kindOf('chromatic_future_tool_example'), 'Other')
  })

  test('Hermes\'s own tools have their kinds, and a tool no kind names is Other', () => {
    assert.deepEqual(
      ['skill_view', 'tool_describe', 'terminal', 'read_file', 'patch', 'vision_analyze', 'delegate_task', 'web_search'].map(kindOf),
      ['Guides', 'Guides', 'Files and terminal', 'Files and terminal', 'Files and terminal', 'Art and sound', 'Helpers', 'Other']
    )
  })

  test('the kinds hold their tools in the kinds\' order, each with every run\'s calls', () => {
    const runs = [{ result: { tools: { chromatic_rom_build: 2, skill_view: 3, chromatic_emulator_step: 5 } } }, { result: { tools: { skill_view: 1, todo: 4 } } }, { result: null }]

    assert.deepEqual(toolKinds(runs), [
      { name: 'Guides', tools: [{ name: 'skill_view', counts: [3, 1, 0] }], counts: [3, 1, 0] },
      {
        name: 'Builds and playtests',
        tools: [{ name: 'chromatic_emulator_step', counts: [5, 0, 0] }, { name: 'chromatic_rom_build', counts: [2, 0, 0] }],
        counts: [7, 0, 0]
      },
      { name: 'Other', tools: [{ name: 'todo', counts: [0, 4, 0] }], counts: [0, 4, 0] }
    ])
  })
})()

const { trialGroups, trialColumn } = await import('#pages/benchmark/batches/trial-tables.js')
const { modelRows } = await import('#pages/benchmark/batches/compare-view.js')

test('engine trials pool only identical settings and keep ordinary batches separate', () => {
  const run = { provider: 'a', model: 'b', condition: 'gbdk', state: 'failed' }
  const batch = { trial: true, prompt: { text: 'A' }, effort: 'high', turns: 200, runs: [run] }
  const batches = [batch, { ...batch, prompt: { name: 'Same words', text: 'A' } },
    { ...batch, prompt: { text: 'B' } }, { ...batch, effort: 'low' }, { ...batch, turns: 201 },
    { ...batch, runs: [{ ...run, provider: 'c' }, { ...run, model: 'd' }, { ...run, condition: 'hermretro_no_components' }] },
    { ...batch, trial: false }]
  const groups = trialGroups(batches)

  assert.equal(groups.length, 6)
  assert.equal(groups[0].columns.get('gbdk').length, 2)
  assert.equal(groups[0].columns.get('hermretro_no_components').length, 1)
  assert.equal(groups[0].columns.get('hermretro').length, 0)
  assert.equal(modelRows(batches)[0].runs, 1)
})

test('trial medians include failures, keep zeros and expose missing evidence', () => {
  const column = trialColumn([
    { state: 'failed', result: { seconds: 0, metrics: { partial: true, first: { build: 0 } } } },
    { state: 'finished', result: { seconds: 10, metrics: { first: { build: 6 } } } },
    { state: 'incomplete', result: { seconds: 40 } },
    { state: 'not_run' }, { state: 'waiting' }
  ])

  assert.equal(column.Attempted, '3')
  assert.equal(column['Not started'], '2')
  assert.equal(column.Failed, '1')
  assert.equal(column.Incomplete, '1')
  assert.equal(column['Total time'], '10 s')
  assert.equal(column['First build'], '3 s (2/3)')
  assert.equal(column['First playable'], '—')
  assert.equal(column['Partial measurements'], '1')
  assert.equal(column['No measurements'], '1')
})
