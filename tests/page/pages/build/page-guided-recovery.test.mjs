import assert from 'node:assert/strict'

import { frogPost } from '../../frog-post-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

const leak = '<｜DSML｜ calls>\n<｜DSML｜ invoke name="tool_call">\n<｜DSML｜ parameter name="calls" string="false">' +
  '[{"name":"chromatic_plan_ask","arguments":{"questions":["Pick one?"],"choices":[[{"name":"A"}]}}' +
  '</｜DSML｜ parameter>\n</｜DSML｜ invoke>\n</｜DSML｜ calls>'
const review = '<|DSML| function_calls><|DSML| invoke name="chromatic_plan_review">bad arguments'
const mixed = '<tool_call><invoke name="read_file">...</tool_calls>Choose?<tool_call>{"name":"chromatic_plan_review"}</tool_call>'
const base = {
  all: ['brief','style','art','level','levels','presentation'], guided: true, delegated: [], approved: [],
  questions: [], choices: [], review: 0, shown: null, building: false, sheet: [], cards: {}, picked: {}, tasks: [], audio: {}
}

await runScenarios([
  ...['live','history','review','arrived','mixed'].map(mode => ({
    name: 'guided-recovery-' + mode,
    body: async ({act, answered, buildScenario, check, click, emit, holdTimers, mount, page, scenario, settle}) => {
      holdTimers()
      const stored = 'st-frog'
      const later = mode === 'review' || mode === 'mixed'
      let plan = later ? {...base, approved:['brief'], review:4} : base
      const sent = []
      buildScenario({ selected: later ? 'fff666fff666' : 'pending:' + stored })
      scenario.games = answered({
        games: later ? [frogPost({session:{storedId:stored},stages:plan})] : [],
        pending: later ? [] : [{storedId:stored, name:'Lantern', stages:plan}],
        device: {hardwareEnabled:false,skipped:true}
      })
      const messages = [{role:'user',content:'Light the lantern.',timestamp:100}]
      if (mode === 'history') messages.push({role:'assistant',content:leak,timestamp:101})
      scenario.byMethod['session.resume'] = () => ({session_id:'rt-frog',running:mode!=='history',messages})
      scenario.byMethod['plugin.hermretro.build'] = p => p.action === 'plan' ? {ok:true,plan} : {ok:true}
      scenario.byMethod['prompt.submit'] = p => { sent.push(p.text); return {ok:true} }
      const view = await mount(page)
      const event = async (type, payload={}) => {
        await act(async () => emit({type, session_id:'rt-frog', payload}))
        await settle(50)
      }
      const retry = () => view.node.querySelector('.cs-gd-retry button')
      const clean = () => {
        assert.doesNotMatch(view.node.textContent, /DSML|tool_call|chromatic_plan|Retry Guided|bad arguments/)
        assert.match(view.node.textContent,/Light the lantern/)
        assert.ok(view.node.querySelector('.cs-b-comp textarea'))
      }
      await settle(50)
      if (mode === 'history') {
        check('stored markup offers manual recovery without a submission', () => {
          clean()
          assert.equal(sent.length,0)
          assert.ok(retry())
        })
        await click('Try again', view.node)
      } else {
        await event('message.start')
        const text = mode === 'mixed' ? mixed : later ? review : leak
        await event('message.delta',{text:'Your call.\n'+text.slice(0,7)})
        await event('message.delta',{text:text.slice(7)})
        await event('message.interim',{already_streamed:true})
        check('no leaked text or retry before completion', () => {
          clean()
          assert.match(view.node.textContent,/Your call/)
          assert.equal(sent.length,0)
        })
        if (mode === 'arrived') plan = {...base, questions:['Which light?'],review:1}
        await event('message.complete',{text})
        if (mode === 'mixed') {
          check('a broken nested call preserves the question and waits for a manual review retry', () => {
            clean()
            assert.match(view.node.textContent, /Choose\?/)
            assert.equal(sent.length, 0)
            assert.ok(retry())
          })
          await click('Try again', view.node)
        }
        if (mode === 'arrived') {
          check('a valid card arriving at completion wins over the leaked text', () => {
            assert.match(view.node.textContent,/Which light/)
            assert.equal(sent.length,0)
            assert.ok(!retry(), 'a valid card needs no retry button')
          })
          return
        }
      }
      const prompt = later ? 'Retry Guided review (style, revision 4).' : 'Retry Guided questions (brief, revision 0).'
      await settle()
      check('the only retry is a fixed request for the current stage', () => {
        assert.deepEqual(sent,[prompt])
        clean()
      })
      await event('message.start')
      await event('message.complete',{text: later ? 'Unable to show the card.' : leak})
      await view.rerender()
      check('a failed retry pauses without a loop', () => {
        assert.deepEqual(sent,[prompt])
        assert.ok(retry())
        clean()
      })
      if (!later) {
        await click('Try again',view.node)
        await event('message.start')
        plan = {...base,questions:['What powers the lantern?'],review:1}
        await event('message.complete',{text:'One choice.'})
        check('manual retry returns to the same chat and question card', () => {
          assert.deepEqual(sent,[prompt,prompt])
          assert.ok(!retry(), 'a valid card needs no retry button')
          assert.match(view.node.textContent,/What powers the lantern/)
          clean()
        })
      }
    }
  }))
])
