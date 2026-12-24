import assert from 'node:assert/strict'

import { frogJumpMessages, frogPost, lamplight, resumeConversation, toolCall } from '../../frog-post-fixture.mjs'
import { runScenarios } from '../../harness.mjs'

await runScenarios([
  {
    name: 'page-build-guided',
    body: async ({ act, answered, buildScenario, check, click, dom, emit, holdTimers, mount, page, scenario, settle, typeInto }) => {
      holdTimers()
      const STAGES = ['brief', 'style', 'art', 'level', 'levels', 'presentation']
      const PIXEL = 'data:image/png;base64,iVBORw0KGgo='
      const session = fields => ({ all: STAGES, guided: true, delegated: [], audio: {}, approved: [], shown: null, review: 0, questions: [], building: false, sheet: [], cards: {}, picked: {}, tasks: [], ...fields })
      const history = () => [
        { role: 'user', content: 'a frog delivers the post', timestamp: 1000 },
        { role: 'assistant', reasoning: 'A pond needs lily pads.', content: 'Three looks for the pond.', timestamp: 1010 }
      ]
      buildScenario({ selected: 'fff666fff666' })
      const game = fields => answered({ games: [frogPost({ session: { storedId: 'st-frog' }, ...fields })], device: { hardwareEnabled: false, skipped: true } })
      const calls = []
      const sent = []
      const recordings = []
      dom.window.AudioContext = class {
        currentTime = 0
        resume() {}
        close() { this.closed = true }
        createGain() { return {gain:{},connect() {}} }
        createBuffer(channels, length, rate) {
          const samples = Array.from({length:channels},()=>new Float32Array(length))
          return {rate, samples, duration:length/rate, getChannelData: i=>samples[i]}
        }
        createBufferSource() {
          const context = this
          return {connect: node=>node, start() {recordings.push({context, source:this})}}
        }
      }

      const options = ['Dusk', 'Noon', 'Night'].map(name => ({ name, image: PIXEL }))
      const brief = { title: 'Frog Post', summary: 'Deliver letters.', plays: ['Hop'], details: [], controls: [] }
      let plan = session({ review: 1, questions: ['How?', 'Where?'], choices: [[{ name: 'Hop' }], []] })
      scenario.games = game({ stages: plan })
      scenario.byMethod['session.resume'] = () => ({ session_id: 'rt-frog', running: false, messages: history() })
      scenario.byMethod['prompt.submit'] = params => { sent.push(params.text); return { ok: true } }
      scenario.byMethod['plugin.hermretro.build'] = params => {
        calls.push(params)
        if (params.action === 'sound') return {ok:true,pcm:dom.window.btoa(params.mode === 'solo' ? '\x00\xff' : '\xff\x00')}
        if (params.action === 'preferences') plan = { ...plan, delegated: params.skip, review: plan.review + 1 }
        return params.action === 'plan' ? { ok: true, plan } : { ok: true }
      }
      const view = await mount(page)
      const find = selector => view.node.querySelector(selector)
      const card = () => find('.cs-gd-review')
      const press = async text => { await click(text, card()); await settle() }
      const choose = async selector => {
        await act(async () => find(selector).dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })))
        await settle()
      }
      const reply = async next => {
        plan = session({ review: plan.review + 1, ...next })
        const playable = plan.delivered || plan.shown === 'level' ? { rom: { sha256: 'frog1' }, web: { sha256: 'frog1', builtAt: 2100 } } : {}
        scenario.games = game({ stages: plan, ...playable })
        await act(async () => emit({ type: 'message.complete', session_id: 'rt-frog', payload: { text: 'Done.' } }))
        await settle(50)
      }
      const approval = () => calls.findLast(call => call.action === 'approve')
      await settle(50)
      check('Guided questions leave the composer available', () => {
        assert.ok(card())
        assert.ok(find('.cs-b-comp textarea'))
        assert.equal(find('.cs-gd-review .go').disabled, true)
      })
      await choose('.cs-gd-answers button')
      await press('Next')
      await typeInto(find('.cs-gd-answers textarea'), 'Pond')
      await press('Back')
      await press('Next')
      await press('Send')
      check('answers survive going back', () => assert.equal(sent.at(-1), 'How?\nHop\n\nWhere?\nPond'))
      await reply({ shown: 'brief', cards: { brief } })
      await press('Reviews')
      await choose('.cs-gd-toggle button:last-child')
      await press('Save choices')
      check('saving review preferences does not approve the brief', () => {
        const saved = calls.findLast(call => call.action === 'preferences')
        assert.deepEqual(saved.skip, ['style'])
        assert.equal(saved.stored, 'st-frog')
        assert.equal(approval(), undefined)
      })
      await press('Reviews')
      check('the saved choice is restored', () => assert.equal(find('.cs-gd-toggle button:last-child').getAttribute('aria-pressed'), 'true'))
      await press('Cancel')
      await press('Approve brief')
      check('brief approval uses the conversation and the revision reloaded after saving', () => {
        assert.equal(approval().stored, 'st-frog')
        assert.equal(approval().review, plan.review)
        assert.equal(approval().review, calls.findLast(call => call.action === 'preferences').review + 1)
      })
      const pond = { name: 'Pond', path: '/home/u/games/FrogPost/assets/backgrounds/pond.png', kind: 'background', modifiedAt: 1 }
      const restores = []
      scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: [pond] })
      let live = '2'
      scenario.byMethod['plugin.hermretro.asset'] = ({ version }) => ({ ok: true, ...pond, versionId: version ?? live, digest: 'shown', dataUrl: PIXEL })
      scenario.byMethod['plugin.hermretro.asset_info'] = () => ({ ok: true, ...pond, versions: [{ id: '1' }, { id: live, current: true }] })
      scenario.byMethod['plugin.hermretro.asset_restore'] = params => {
        restores.push(params)
        if (params.guided.current !== live) return { ok: false, code: 'CONFLICT', error: 'The image changed.' }
        return { ok: true, path: pond.path }
      }
      await reply({ shown: 'art', soundCapture: true, approved: ['brief'], delegated: ['style'], cards: { brief, art: { sounds: {
        music: [{ name: 'Dawn', notes: 'C4:1', ticksPerRow: 8 }]
      } } } })
      await click('Decisions', view.node)
      await press('Revisit')
      await press('Cancel')
      await press('Back to chat')
      await press('All pieces (1)')
      await choose('.cs-b-pm-rail button:nth-child(3)')
      find('.cs-b-pm-art-scroll').scrollTop = 90
      await choose('.cs-b-pm-tile')
      const viewer = () => find('.cs-gd-viewer')
      check('art opens inline and keeps the composer', () => {
        assert.ok(viewer())
        assert.ok(!find('[aria-modal="true"]'))
        assert.ok(find('.cs-b-comp textarea'))
      })
      await click('Compare', viewer())
      await settle()
      await click('Keep revision', viewer())
      check('keeping the revision preserves the art filter and scroll position', () => {
        assert.equal(restores.length, 0)
        assert.match(find('.cs-b-pm-rail .on').textContent, /Backgrounds/)
        assert.equal(find('.cs-b-pm-art-scroll').scrollTop, 90)
      })
      await settle()
      await choose('.cs-b-pm-tile')
      await click('Compare', viewer())
      await settle()
      live = '3'
      await click('Keep original', viewer())
      await settle()
      check('a conflict refreshes the comparison and leaves the choice to the player', () => {
        assert.match(scenario.notices.at(-1).message, /image changed/)
        assert.match(viewer().textContent, /Keep original/)
        assert.equal(restores.length, 1)
      })
      await click('Keep original', viewer())
      await settle()
      check('keeping the original restores the previous version of this piece', () => {
        assert.equal(restores[1].guided.current, '3')
        assert.equal(restores[0].version, '1')
        assert.equal(restores[0].path, pond.path)
        assert.deepEqual(restores[0].guided, { game: 'fff666fff666', stored: 'st-frog', review: plan.review, current: '2', digest: 'shown' })
        assert.ok(!viewer())
      })
      await press('Use this art')
      check('the current gateway can replace a saved melody with a recording', () => assert.match(card().textContent, /Record previews/))
      await press('No music')
      await press('Finish for me')
      check('finishing asks inline before delegating', () => {
        assert.match(card().textContent, /HermRetro decidesPlaytestLevelsPresentation/)
        assert.ok(!find('[role="dialog"]'))
      })
      await press('Cancel')
      await press('Approve')
      check('silence survives cancelling the confirmation', () => {
        assert.deepEqual(approval().audio, { music: 'off' })
        assert.equal(approval().skip, undefined)
      })
      const melodies = ['Dawn', 'Dusk'].map(name => ({name, notes:'C4:1', ticksPerRow:8}))
      await reply({ shown:'art', approved:['brief','style'], cards:{brief,art:{sounds:{music:melodies,effects:melodies}}} })
      await press('Use this art')
      check('saved alternatives have no implicit choice or multi-select', () => {
        assert.equal(card().querySelector('.go').disabled, true)
        assert.doesNotMatch(card().textContent, /Keep all|Decide for me|Record previews/)
      })
      await press('Dawn')
      await press('Dusk')
      await press('Next')
      await press('Dawn')
      await press('Approve')
      check('saved alternatives send one scalar per group to the previous gateway', () => {
        assert.deepEqual(approval().audio, { music:1, effects:0 })
        assert.match(sent.at(-1), /1 track · 1 effect/)
      })
      const sounds = { music: ['Dawn', 'Dusk'], effects: ['Hop','Pickup','Chime','Dive','Clear'] }
      const clip = digest=>({digest,samples:2,peaks:[25,100]})
      const cues = Object.fromEntries(Object.entries(sounds).map(([kind, names]) => [kind,names.map(name=>({
        name,scene:'Pond', solo:clip(name), ...(kind==='effects' ? {inGame:clip(name+' mixed')} : {})
      }))]))
      await reply({shown:'art', approved:['brief','style'], picked:{style:1},cards:{brief,style:{options},art:{sounds:cues}}})
      await click('Game design',view.node)
      await settle()
      check('design follows the selected style and keeps the composer',()=>{
        assert.equal(find('.cs-gd-identity img').alt,'Noon')
        assert.ok(find('.cs-b-comp textarea'))
      })
      await choose('[aria-label="Close game design"]')
      await press('Use this art')
      check('music has no effect mix control',()=>assert.doesNotMatch(card().textContent,/In game/))
      await press('Keep all music')
      check('every effect is reviewable in chat',()=>assert.equal(card().querySelectorAll('.cs-gd-cue').length,5))
      await choose('[aria-label="Play Hop"]')
      check('Solo plays the recorded left and right channels in order',()=>{
        assert.equal(recordings.length,1)
        const {buffer} = recordings[0].source
        assert.equal(buffer.rate,48000)
        assert.deepEqual(buffer.samples.map(s=>Array.from(s)),[[0,0],[1,1]])
        assert.equal(find('.cs-gd-wave i').style.height,'25%')
        assert.deepEqual(calls.filter(p=>p.action==='sound').map(p=>p.offset),[0,2])
      })
      await press('Loop')
      await press('In game')
      check('switching mix stops Solo and restarts the same effect with loop intact',()=>{
        assert.ok(recordings[0].context.closed)
        assert.equal(recordings[1].source.loop,true)
        assert.deepEqual(recordings[1].source.buffer.samples.map(s=>Array.from(s)),[[1,1],[0,0]])
        assert.deepEqual(calls.findLast(p=>p.action==='sound'),{action:'sound',game:'fff666fff666', stored:'st-frog',review:plan.review,kind:'effects',index:0,mode:'inGame',offset:2})
      })
      await press('Solo')
      check('switching back reuses the saved recording',()=>{
        assert.equal(recordings.length,3)
        assert.equal(calls.filter(p=>p.action==='sound').length,4)
      })
      await choose('[aria-label="Mute Dive"]')
      await press('Music (2)')
      check('leaving effects releases playback',()=>assert.ok(recordings[2].context.closed))
      await press('Sound effects (5)')
      await press('Keep selected')
      check('muting one effect leaves the other cues and both tracks intact',()=>assert.deepEqual(approval().audio,{music:[0,1], effects:[0,1,2,4]}))
      await reply({shown:'level',approved:['brief','art'],cards:{brief,art:{sounds:cues},level:{name:'Home Pond',playtest:['Made it?','Saw the heron?'],tuning:[{name:'Speed',value:'8'}]}}})
      await view.rerender()
      check('the first level invites a test without tuning or delivery actions',()=>{
        assert.match(find('.cs-gd-invite').textContent,/Home Pond2 questions/)
        assert.doesNotMatch(find('.cs-gd-invite').textContent,/Speed|is ready/)
        assert.ok(!find('.cs-b-pm-ready'))
      })
      scenario.player = answered({
        url: 'http://127.0.0.1:4567/tok/fff666fff666/index.html',
        romSha256: 'frog1', title: 'Frog Post', skins: []
      })
      await choose('.cs-gd-invite .go')
      const player = () => find('.cs-ip')
      globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window)
      const frame = player().querySelector('iframe').contentWindow
      const post = data => dom.window.dispatchEvent(new dom.window.MessageEvent('message', { source: frame, data }))
      frame.postMessage = cmd => {
        if (cmd.type === 'snap') post({ cs:'snap', id:cmd.id, url:PIXEL })
      }
      await act(async () => post({cs:'state'}))
      check('the actual player receives the level questions without a report', () => {
        assert.equal(find('.cs-pt-question').textContent, 'Made it?')
        assert.ok(!find('.cs-ip-aside'))
      })
      await choose('.cs-ip [aria-label="Pin feedback"]')
      await choose('.cs-ip [aria-label="Place pin"]')
      await click('Use frame',player())
      await settle()
      await typeInto(find('.cs-pt-entry textarea'),'The heron dives too soon.')
      check('a single pin can go directly to chat with the captured frame',()=>{
        assert.ok(find('.cs-pt-frozen .cs-pt-pin'))
        assert.ok(find('.cs-pt-pinned .cs-pt-pin'))
        assert.equal(find('.cs-pt-row .go').textContent, 'Send feedback')
      })
      scenario.byMethod['plugin.hermretro.capture_image'] = () => ({path:'/captures/heron.png'})
      await click('Send feedback',player())
      await settle()
      check('pin is handed to the same chat without losing the location',()=>{
        assert.match(sent.at(-1), /heron.png.*Playtest feedback.*x=80, y=72.*The heron dives too soon/s)
        assert.ok(find('.cs-gd-feedback .cs-pt-pin'))
      })
      await reply({shown:'level',approved:['brief','art'],cards:{brief,art:{sounds:cues},level:{name:'Home Pond',playtest:['More warning now?']}}})
      await view.rerender()
      check('a follow-up test is available before approving the next build',()=>{
        assert.match(find('.cs-gd-invite').textContent,/1 follow-up.*Approve level.*Play Test/)
        assert.ok(!player())
      })
      await click('Approve level',view.node)
      await settle()
      check('level approval continues in the conversation',()=>assert.equal(sent.at(-1),'Approved: first level (Home Pond).'))
      await reply({ shown: 'presentation', approved: ['brief'], cards: { brief, presentation: { title: options, cover: options } } })
      await choose('.cs-b-pm-shot:nth-child(2)')
      await press('Choose cover')
      await choose('.cs-b-pm-shot:nth-child(3)')
      await press('Approve both')
      check('title and cover are approved together', () => {
        assert.deepEqual(approval().pick, { title: 1, cover: 2 })
        assert.equal(sent.at(-1), 'Approved: presentation (title #2 Noon, cover #3 Night).')
      })
      await reply({ building: true, cards: { brief }, tasks: [{ name: 'Ending', state: 'failed' }] })
      await press('Fix and retry')
      check('retry requests a fix in chat', () => assert.match(sent.at(-1), /Fix the failed build/))
      await reply({ building: true, delivered: true, cards: { brief }, tasks: [{ name: 'Ending', state: 'done' }] })
      await view.rerender()
      check('guided delivery has one cartridge launcher and keeps Show in Games', () => {
        assert.equal(view.node.querySelectorAll('.cs-b-pm-ready').length, 1)
        assert.equal(find('.cs-b-pc-go').textContent, 'Play')
        assert.match(find('.cs-b-col').textContent, /Show in Games/)
        assert.ok(!find('.cs-ip'))
      })
      await view.close()
    }
  },
  {
    name: 'page-guided-history',
    body: async ({ answered, buildScenario, check, mount, page, scenario, settle }) => {
      const plan = {
        all:['brief','style','art','level','levels','presentation'], guided:true, delegated:[], audio:{},
        approved:['brief','style','art'], shown:'level', review:5, questions:[], building:false, sheet:[], tasks:[],
        cards:{brief:{title:'New title'},style:{options:[{name:'Dusk',image:'data:image/png;base64,iVBORw0KGgo='}]},
          level:{name:'Home Pond',playtest:[]}}, picked:{style:0}
      }
      const frog = frogPost({session:{storedId:'st-frog'}, stages:plan})
      buildScenario({selected:frog.id})
      scenario.games = answered({games:[frog],device:{hardwareEnabled:false,skipped:true}})
      scenario.byMethod['plugin.hermretro.build'] = p => p.action === 'plan' ? {ok:true,plan} : {ok:true}
      const unfinished = { request:'Review level', notVerified:['No checks ran.'], notCurrent:'Files changed.' }
      scenario.byMethod['session.resume'] = resumeConversation(() => [
        {role:'user',content:'Approved: brief.',timestamp:1000},
        {role:'assistant',content:'Pick a style.',timestamp:1010},
        {role:'user',content:'Approved: style (Dusk).',timestamp:1020},
        {role:'assistant',content:'',timestamp:1030,tool_calls:[
          toolCall('b','chromatic_rom_build'), toolCall('p','chromatic_present_game',{unfinished:unfinished.request})]},
        {role:'tool',tool_call_id:'b',content:'{"ok":true}',timestamp:1040},
        {role:'tool',tool_call_id:'p',content:JSON.stringify({ok:true,studio:{gameId:frog.id},unfinished}),timestamp:1050},
        {role:'assistant',content:'Try it.',timestamp:1060}
      ])
      const view = await mount(page)
      await settle(80)
      check('historical decisions use only the recorded approval', () => {
        const receipts = view.node.querySelectorAll('.cs-gd-receipt summary')
        assert.equal(receipts.length, 2)
        assert.doesNotMatch(receipts[0].textContent,/New title/)
        assert.match(receipts[1].textContent,/Dusk/)
        assert.ok(!receipts[1].querySelector('img'))
      })
      check('Guided keeps stale and unverified warnings visible with work folded', () => {
        assert.ok(view.node.querySelector('.cs-gd-invite'))
        assert.ok(!view.node.querySelector('.cs-b-bc[data-build]'))
        const lines = [...view.node.querySelectorAll('.cs-b-bc-unfinished-why p')]
        assert.deepEqual(lines.map(p => p.textContent), ['Review level','Files changed.','No checks ran.'])
      })
      await view.close()
    }
  },
  {
    name: 'page-build-plan',
    body: async ({ act, answered, buildScenario, check, click, dom, emit, holdTimers, mount, page, scenario, settle, typeInto }) => {
      holdTimers()
      const STAGES = ['brief', 'style', 'art', 'title', 'cover', 'level', 'levels']
      const PIXEL = 'data:image/png;base64,iVBORw0KGgo='
      const session = fields => ({ all: STAGES, approved: [], shown: null, review: 0, questions: [], building: false, sheet: [], cards: {}, picked: {}, tasks: [], ...fields })
      const history = () => [
        { role: 'user', content: 'a frog delivers the post', timestamp: 1000 },
        { role: 'assistant', reasoning: 'A pond needs lily pads.', content: 'Three looks for the pond.', timestamp: 1010 }
      ]
      buildScenario({ selected: 'fff666fff666' })
      const game = fields => answered({ games: [frogPost({ session: { storedId: 'st-frog' }, ...fields })], device: { hardwareEnabled: false, skipped: true } })
      const calls = []
      const sent = []
      const ready = Promise.withResolvers()
      let plan = session({ questions: ['How does the frog move?', 'How many levels?'] })
      scenario.games = game({ stages: { all: STAGES, approved: [], shown: null, questions: plan.questions, building: false } })
      scenario.byMethod['session.resume'] = () => ({ session_id: 'rt-frog', running: false, messages: history() })
      scenario.byMethod['config.get'] = () => ({ key: 'show_reasoning', value: '1', scope: 'session' })
      scenario.byMethod['prompt.submit'] = params => { sent.push(params.text); return { ok: true } }
      scenario.byMethod['plugin.hermretro.build'] = params => {
        calls.push(params)
        if (params.action === 'prepare') return ready.promise
        return params.action === 'plan' ? { ok: true, plan } : { ok: true }
      }

      const view = await mount(page)
      await settle(50)
      check('a saved Guided session chat waits for the plugin install before resume', () => {
        assert.equal(calls.filter(call => call.action === 'prepare').length, 1)
        assert.equal(scenario.paramsByMethod['session.resume'], undefined)
      })
      await act(async () => ready.resolve({ ok: true, waited: true }))
      await settle()
      const find = selector => view.node.querySelector(selector)
      const reply = async next => {
        plan = next
        scenario.games = game({ stages: next })
        await act(async () => emit({ type: 'message.complete', session_id: 'rt-frog', payload: { text: 'Done.' } }))
        await settle(50)
      }

      check('a Guided game shows its steps, with the questions step current', () => {
        assert.deepEqual(calls.find(call => call.action === 'plan'), { action: 'plan', game: 'fff666fff666' })
        const steps = [...find('.cs-b-pm-track').children]
        assert.deepEqual(steps.map(step => step.textContent), ['Questions', 'Brief', 'Style', 'Art', 'Title', 'Cover', 'First level', 'Levels', 'Build'])
        assert.equal(find('.cs-b-pm-track [aria-current="step"]').textContent, 'Questions')
      })
      check('the questions replace the message box, one at a time', () => {
        assert.match(find('.cs-b-pm-form').textContent, /Question 1 of 2How does the frog move\?/)
        assert.doesNotMatch(find('.cs-b-pm-form').textContent, /How many levels/)
        assert.ok(!view.node.querySelector('.cs-b-comp textarea:not(#cs-b-pm-answer)'))
      })
      check('the agent’s thinking stays out of the way until Show work', () => {
        assert.doesNotMatch(view.node.textContent, /Thought/)
      })
      await click('Show work', view.node)
      check('Show work brings the usual chat back', () => assert.match(view.node.textContent, /Thought/))
      await click('Hide work', view.node)

      await typeInto(find('#cs-b-pm-answer'), 'It hops between lily pads')
      await click('Next', view.node)
      check('the next question follows the answer', () => assert.match(find('.cs-b-pm-form').textContent, /Question 2 of 2How many levels\?/))
      await click('Decide for me', view.node)
      await settle()
      check('the answers go back as one message, undecided ones left to the agent', () => {
        assert.equal(calls.filter(call => call.action === 'prepare').length, 1, 'no extra wait on send')
        assert.equal(sent.at(-1), 'How does the frog move?\nIt hops between lily pads\n\nHow many levels?\nYou decide.')
      })

      const options = ['Dusk', 'Noon', 'Night'].map(name => ({ name, image: PIXEL, note: '' }))
      check('while the agent works there is nothing to review, and its work is one folded line', () => {
        assert.ok(!find('.cs-b-pm-form')); assert.ok(!find('.cs-b-pm-review'))
        assert.equal(find('.cs-b-wk.live').dataset.open, 'false')
      })
      await act(async () => emit({ type: 'tool.start', session_id: 'rt-frog', payload: { tool_id: 't1', name: 'chromatic_project_inspect', args: {} } }))
      check('a step under way stays folded', () => assert.ok(!find('.cs-b-wk.live .cs-b-tr')))
      await act(async () => { find('.cs-b-wk.live .cs-b-wk-head').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await settle()
      check('the line opens to what the agent is doing', () => {
        assert.equal(find('.cs-b-wk.live').dataset.open, 'true')
        assert.equal(view.node.querySelectorAll('.cs-b-wk.live .cs-b-tr').length, 1)
      })
      await reply(session({ approved: ['brief'], shown: 'style', review: 4, cards: { style: { options } }, sheet: [{ section: 'Game', text: 'A frog delivers the post', by: 'user' }] }))
      const approve = () => [...view.node.querySelectorAll('.cs-b-pm-review button')].find(button => button.textContent === 'Approve')
      check('the finished turn’s work is hidden again', () => assert.ok(!find('.cs-b-wk')))
      check('a style review shows its versions and waits for a pick', () => {
        assert.equal(find('.cs-b-pm-track [aria-current="step"]').textContent, 'Style')
        assert.deepEqual([...view.node.querySelectorAll('.cs-b-pm-shot b')].map(name => name.textContent), ['ADusk', 'BNoon', 'CNight'])
        assert.equal(approve().disabled, true)
        assert.match(find('.cs-b-pm-sheet').textContent, /A frog delivers the post/)
      })
      await act(async () => { view.node.querySelectorAll('.cs-b-pm-shot')[1].dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await click('Approve', view.node)
      await settle()
      check('Approve records the pick and tells the agent', () => {
        assert.deepEqual(calls.find(call => call.action === 'approve'), { action: 'approve', game: 'fff666fff666', pick: 1, rest: false, review: 4, stage: 'style' })
        assert.equal(sent.at(-1), 'Approved: style (Noon).')
      })
      await reply(plan)
      await act(async () => { view.node.querySelectorAll('.cs-b-pm-shot')[2].dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await click('Skip the rest', view.node)
      check('Skip the rest asks first, naming what is skipped', () => {
        assert.match(find('[role="dialog"]').textContent, /Approve the style and skip the rest\?ArtTitleCoverFirst levelLevels/)
      })
      await click('Skip the rest', find('[role="dialog"]'))
      await settle()
      check('then approves every review left', () => {
        assert.equal(calls.filter(call => call.action === 'approve').at(-1).rest, true)
        assert.equal(sent.at(-1), 'Approved: style (Night). Skip the rest of the reviews and build the game.')
      })

      await reply(session({ approved: STAGES, building: true, tasks: [{ name: 'Pond level', state: 'done' }, { name: 'Post office', state: 'now' }, { name: 'Ending', state: 'next' }] }))
      check('the build shows its list as it goes', () => {
        assert.equal(view.node.querySelector('.cs-b-pm-track [aria-current="step"]').textContent, 'Build')
        assert.match(view.node.textContent, /Pond level.*Post office.*Ending/)
        assert.ok(!view.node.querySelector('.cs-b-pm-review'))
      })

      const before = calls.length
      scenario.games = game({ stages: null })
      await view.close()
      const plain = await mount(page)
      await settle(50)
      check('a game that is not being planned keeps the usual chat', () => {
        assert.ok(!plain.node.querySelector('.cs-b-pm-head'))
        assert.ok(!plain.node.querySelector('.cs-b-plan'))
        assert.match(plain.node.textContent, /Thought/)
        assert.equal(calls.slice(before).some(call => call.action === 'plan'), false)
      })
      await plain.close()
    }
  },
  {
    name: 'page-build-plan-cards',
    body: async ({ act, answered, buildScenario, check, click, dom, emit, holdTimers, key, mount, page, scenario, settle, typeInto }) => {
      holdTimers()
      const STAGES = ['brief', 'style', 'art', 'title', 'cover', 'level', 'levels']
      const session = fields => ({ all: STAGES, approved: [], shown: null, questions: [], building: false, sheet: [], cards: {}, picked: {}, tasks: [], ...fields })
      const brief = {
        title: 'Frog Post', summary: 'A frog carries letters across a pond.', plays: ['Hop between lily pads', 'Deliver every letter before dusk'],
        controls: [{ action: 'Hop', button: 'A' }, { action: 'Move', button: 'D-pad' }], details: [{ name: 'Level 1', text: 'The pond' }]
      }
      const art = (name, kind) => ({ name, kind, path: `/home/u/games/FrogPost/assets/${kind}/${name}.png`, modifiedAt: 1 })
      buildScenario({ selected: 'fff666fff666' })
      const sent = []
      let plan = session({ shown: 'brief', cards: { brief } })
      const publish = () => { scenario.games = answered({ games: [frogPost({ session: { storedId: 'st-frog' }, stages: plan })], device: { hardwareEnabled: false, skipped: true } }) }
      publish()
      scenario.byMethod['session.resume'] = () => ({ session_id: 'rt-frog', running: false, messages: [
        { role: 'user', content: 'a frog delivers the post', timestamp: 1000 }, { role: 'assistant', content: `Here is the brief.\nMEDIA:${art('Frog', 'sprite').path}`, timestamp: 1010 }] })
      scenario.byMethod['plugin.hermretro.asset'] = ({ path }) => ({ ok: true, path, name: path.split('/').at(-1), kind: 'sprite', width: 16, height: 16, versionId: '1', dataUrl: 'data:image/png;base64,AA==' })
      scenario.byMethod['plugin.hermretro.asset_info'] = ({ path }) => ({ ok: true, path, kind: 'sprite', versions: [{ id: '1', current: true }] })
      scenario.byMethod['prompt.submit'] = params => { sent.push(params.text); return { ok: true } }
      scenario.byMethod['plugin.hermretro.build'] = params => (params.action === 'plan' ? { ok: true, plan } : { ok: true })
      scenario.byMethod['plugin.hermretro.assets'] = () => ({ ok: true, assets: [art('Frog', 'sprite'), art('Heron', 'sprite'), art('Pond', 'background')] })

      const view = await mount(page)
      await settle(50)
      const find = selector => view.node.querySelector(selector)

      check('the brief says what will be built and how it plays', () => {
        const card = find('.cs-b-pm-brief')
        assert.match(card.textContent, /Frog PostA frog carries letters across a pond\.How it playsHop between lily padsDeliver every letter before dusk/)
        assert.match(card.textContent, /Level 1The pond/)
      })
      check('its controls name the keyboard, the mouse and the Chromatic', () => {
        const rows = [...find('.cs-b-pm-ctl').querySelectorAll('tbody tr')].map(row => [...row.children].map(cell => cell.textContent))
        assert.deepEqual([...find('.cs-b-pm-ctl').querySelectorAll('th')].map(head => head.textContent), ['', 'Keyboard', 'Chromatic'])
        assert.deepEqual(rows.slice(0, 2), [['Hop', 'Z', 'A'], ['Move', '←↑↓→', 'D-pad']])
        assert.equal(rows[2][0], 'Mouse')
      })
      await click('Approve', view.node)
      await settle()
      check('approving the brief needs no pick', () => assert.equal(sent.at(-1), 'Approved: brief.'))

      plan = session({ approved: ['brief', 'style'], shown: 'art' })
      publish()
      await act(async () => emit({ type: 'message.complete', session_id: 'rt-frog', payload: { text: 'The art is ready.' } }))
      await settle(50)
      const rail = () => Object.fromEntries([...view.node.querySelectorAll('.cs-b-pm-rail [role="tab"]')].map(tab => [tab.firstChild.textContent, tab.lastChild.textContent]))
      const tiles = () => [...view.node.querySelectorAll('.cs-b-pm-tile')].map(tile => tile.textContent)
      const pondNoted = () => Boolean([...view.node.querySelectorAll('.cs-b-pm-tile')].find(tile => tile.textContent === 'Pond')?.querySelector('em[aria-label="Noted"]'))
      check('the art card counts its pieces on a rail', () => {
        assert.deepEqual(rail(), { All: '3', Sprites: '2', Backgrounds: '1', Interface: '0', New: '0', Noted: '0' })
      })
      await click('Backgrounds', view.node)
      check('a category shows its own pieces', () => assert.deepEqual(tiles(), ['Pond']))
      await act(async () => find('.cs-b-pm-tile').click())
      await settle()
      const popup = () => find('.cs-v')
      check('clicking a piece opens the art popup over the whole page body, on that piece, to note it', () => {
        assert.ok(popup().closest('.cs-b-body').contains(find('.cs-b-plan')))
        assert.equal(popup().querySelector('.cs-v-name').textContent, 'Pond')
        assert.deepEqual([...popup().querySelectorAll('.cs-v-list small')].map(node => node.textContent), ['Sprites', 'Backgrounds'])
        assert.equal(popup().querySelector('.cs-v-input').placeholder, 'Note on this piece')
      })
      await typeInto(popup().querySelector('.cs-v-input'), 'More reeds')
      await click('Save note', popup())
      check('a saved note marks its piece in the list and on the card, and Approve becomes Send', () => {
        assert.ok(popup().querySelector('.cs-v-row.on em'))
        assert.equal(rail().Noted, '1')
        assert.ok(pondNoted())
        assert.equal([...view.node.querySelectorAll('.cs-b-pm-review button')].some(button => button.textContent === 'Approve'), false)
      })
      await key('keydown', 'ArrowUp', popup())
      await key('keydown', 'ArrowDown', popup())
      check('the note is there again when its piece comes back', () => assert.equal(popup().querySelector('.cs-v-input').value, 'More reeds'))
      await typeInto(popup().querySelector('.cs-v-input'), '')
      await click('Save note', popup())
      check('saving it empty removes the note', () => {
        assert.equal(rail().Noted, '0')
        assert.equal(pondNoted(), false)
      })
      await typeInto(popup().querySelector('.cs-v-input'), 'More reeds')
      await act(async () => { popup().querySelector('.cs-v-input').form.requestSubmit() })
      await key('keydown', 'Escape', popup())
      check('Escape closes the popup and the note stays', () => {
        assert.ok(!popup())
        assert.ok(dom.window.document.activeElement === find('.cs-b-pm-tile'))
        assert.equal(rail().Noted, '1')
        assert.ok(pondNoted())
      })
      await act(async () => find('button[aria-label="Look closer at Frog.png"]').click())
      await settle()
      check('a picture in the chat opens to note it too while the art is shown', () => assert.equal(popup().querySelector('.cs-v-input').placeholder, 'Note on this piece'))
      await key('keydown', 'Escape', popup())
      await click('Send 1 note', view.node)
      await settle()
      check('the notes go to the agent with each piece’s file', () => {
        assert.equal(sent.at(-1), 'Notes on the art:\n- Pond (/home/u/games/FrogPost/assets/background/Pond.png): More reeds')
      })
      await view.close()
    }
  },
  {
    name: 'page-build-plan-switch',
    body: async ({ act, answered, buildScenario, check, click, dom, holdTimers, mount, page, scenario, settle }) => {
      holdTimers()
      const STAGES = ['brief', 'style', 'art', 'title', 'cover', 'level', 'levels']
      const PIXEL = 'data:image/png;base64,iVBORw0KGgo='
      const session = fields => ({ all: STAGES, approved: [], shown: null, review: 0, questions: [], building: false, sheet: [], cards: {}, picked: {}, tasks: [], ...fields })
      const history = () => [
        { role: 'user', content: 'a frog delivers the post', timestamp: 1000 },
        { role: 'assistant', reasoning: 'A pond needs lily pads.', content: 'Three looks for the pond.', timestamp: 1010 }
      ]
      const frog = frogPost({ session: { storedId: 'st-frog' } })
      const lamp = lamplight()
      buildScenario({ selected: frog.id })
      const plan = session({ shown: 'style', review: 1, cards: { style: { options: [{ name: 'Dusk', image: PIXEL }] } } })
      scenario.games = answered({ games: [{ ...frog, stages: plan }, { ...lamp, stages: plan }], device: { skipped: true } })
      scenario.byMethod['session.resume'] = resumeConversation(history)
      const sent = []
      scenario.byMethod['prompt.submit'] = params => { sent.push(params); return { ok: true } }
      let approve, load
      scenario.byMethod['plugin.hermretro.build'] = params => {
        if (params.action === 'approve') return new Promise(resolve => { approve = resolve })
        if (params.game === lamp.id) return new Promise(resolve => { load = resolve })
        return { ok: true, plan }
      }
      const view = await mount(page)
      await settle(50)
      await act(async () => { view.node.querySelector('.cs-b-pm-shot').click() })
      await click('Approve', view.node)
      await act(async () => { view.node.querySelector('.cs-b-sw').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await act(async () => { [...view.node.querySelectorAll('.cs-b-sw-pop button')].find(node => node.textContent.includes('Lamplight')).click() })
      await settle(50)
      await act(async () => { approve({ ok: true }) })
      await settle()
      await act(async () => { load({ ok: true, plan: session({ questions: ['Where is the lamp?'] }) }) })
      await settle()
      check('a delayed approval reaches its original chat and leaves the selected plan intact', () => {
        assert.deepEqual(sent.map(params => [params.session_id, params.text]), [['rt-of-st-frog', 'Approved: style (Dusk).']])
        assert.match(view.node.textContent, /Where is the lamp/)
      })
    }
  },
  {
    name: 'page-build-contributions',
    body: async ({ act, answered, buildScenario, check, click, dom, mount, page, scenario, settle }) => {
      const game = frogPost({ rom: { sha256: 'w1' }, session: { storedId: 'st-old' }, install: { mode: 'game+source' } })
      buildScenario({ selected: game.id })
      scenario.games = answered({ ok: true, games: [game], device: { hardwareEnabled: false, skipped: true } })
      scenario.gameJobs = answered({ ok: true, jobs: [] })
      scenario.byMethod['session.resume'] = resumeConversation(frogJumpMessages)
      const open = { number: 42, repo: 'author/light', base: 'main', title: 'Slow the beam', state: 'open',
        files: [{ change: 'modified', path: 'src/light.c', added: 2, removed: 1 }], commits: 1, tested: true }
      const merged = { ...open, number: 41, title: 'Light the pier', state: 'merged', mergedAt: '2026-01-02T00:00:00Z' }
      const closed = { ...open, number: 40, title: 'Too fast', state: 'closed', error: 'Could not refresh this closed PR.' }
      const events = [{ kind: 'opened', id: 'one', number: 42 }, { kind: 'comment', id: 'two', number: 42, text: '@author · Try eight seconds' }]
      let draft = { key: 'pinned', summary: { kind: 'pr', title: 'Add lightning', destination: { repo: open.repo, base: 'main', login: 'player', fork: 'player/light' }, files: open.files } }
      let pending = null
      const writes = []
      scenario.byMethod['plugin.hermretro.game_contributions'] = params => {
        assert.equal(params.id, game.id)
        if (params.action === 'confirm') {
          writes.push(params.review)
          if (draft.summary.destination.number) pending = draft.summary.title
          draft = null
          return { ok: true, job: { kind: 'contribution', id: params.requestId, game: game.id, state: 'succeeded', result: pending ? { pending: true } : { number: 43 } } }
        }
        return { ok: true, events, pulls: [open, merged, closed], draft, pending, awaitingConfirmation: Boolean(pending), files: params.local ? ['src/unsent.c'] : null }
      }
      const read = scenario.byMethod['plugin.hermretro.game_contributions']
      scenario.contributions = () => answered(read({ id: game.id }))
      scenario.contributionFiles = answered({ ...read({ id: game.id, local: true }), error: 'Watch interrupted' })
      const chat = await mount(page)
      await settle(80)
      check('review and current feedback appear inline with no automatic submission', () => {
        assert.match(chat.node.textContent, /Slow the beam/)
        assert.match(chat.node.textContent, /Try eight seconds/)
        assert.match(chat.node.textContent, /Create fork player\/light/)
        assert.doesNotMatch(chat.node.textContent, /Light the pier|Too fast/)
        assert.deepEqual(writes, [])
      })
      await click('Open pull request', chat.node)
      await settle()
      assert.deepEqual(writes, ['pinned'])
      draft = { key: 'follow-up', summary: { kind: 'pr', title: 'Adjust the beam', destination: { repo: open.repo, base: 'main', number: 42 }, files: open.files } }
      await chat.rerender()
      await click('Update #42', chat.node)
      await settle()
      await chat.rerender()
      check('a verified push awaiting the PR read is pending without a failure alert or toast', () => {
        assert.match(chat.node.textContent, /Awaiting GitHub confirmation · Adjust the beam/)
        assert.doesNotMatch(chat.node.textContent, /Submission interrupted/)
        assert.ok(!chat.node.querySelector('.cs-pr [role="alert"]'), 'no inline error')
        assert.ok(!scenario.notices.some(n => n.kind === 'error'))
      })
      pending = null
      open.commits = 2
      events.push({ kind: 'updated', id: 'three', number: 42 })
      await chat.rerender()
      await settle()
      check('the next status replaces pending with the updated card without a retry', () => {
        assert.doesNotMatch(chat.node.textContent, /Awaiting GitHub confirmation|Submission interrupted/)
        assert.match(chat.node.textContent, /2 commits/)
        assert.deepEqual(writes, ['pinned', 'follow-up'])
      })
      await act(async () => chat.node.querySelector('[aria-label="Contributions"]').click())
      await settle()
      const modal = dom.window.document.querySelector('.cs-share')
      assert.ok(modal.querySelector('.cs-share-modal .cs-share-header .cs-share-heading'))
      check('open, local work, collapsed merge history and closed PRs stay separate', () => {
        assert.match(modal.textContent, /Watching/)
        assert.match(modal.textContent, /Could not refresh this closed PR/)
        assert.doesNotMatch(modal.textContent, /Reconnecting/)
        assert.match(modal.textContent, /src\/unsent.c/)
        assert.doesNotMatch(modal.textContent, /Watch interrupted/)
        const history = [...modal.querySelectorAll('details')].find(d => d.querySelector('summary').textContent === 'History (1)')
        assert.ok(history && !history.open)
        assert.match(history.textContent, /Light the pier/)
        assert.doesNotMatch(history.textContent, /Too fast|Slow the beam/)
        assert.match(modal.textContent, /Closed \(1\)/)
      })
      await chat.close()
      scenario.contributions = answered({ ok: true, events, pulls: [merged, closed] })
      scenario.contributionFiles = answered({ ok: true, files: null, comparisonCode: 'GITHUB_ACCESS', comparisonError: 'Original source unavailable.' })
      const comparisons = []
      scenario.byMethod['plugin.hermretro.game_inspect'] = params => {
        assert.equal(params.action, 'accounts')
        comparisons.push('choose')
        return { ok: true, accounts: ['reader', 'designer'] }
      }
      scenario.byMethod['plugin.hermretro.game_contributions'] = params => {
        if (!params.account) return read(params)
        assert.equal(params.local, true)
        assert.equal(params.id, game.id)
        comparisons.push(params.account)
        return { ok: true, error: 'Watch interrupted', files: ['art/title.png'] }
      }
      const reopened = await mount(page)
      await settle(80)
      check('no merged or closed contribution stays pinned after reconnect', () => {
        assert.doesNotMatch(reopened.node.textContent, /Slow the beam|Try eight seconds|Light the pier|Too fast/)
      })
      await act(async () => reopened.node.querySelector('[aria-label="Contributions"]').click())
      await settle()
      const history = dom.window.document.querySelector('.cs-share')
      check('can refresh a closed PR and distinguish an unavailable comparison from an empty one', () => {
        assert.match(history.textContent, /Refresh/)
        assert.match(history.textContent, /Original source unavailable/)
        assert.doesNotMatch(history.textContent, /Watching/)
      })
      assert.deepEqual(comparisons, [])
      await click('Use GitHub account', history)
      await settle()
      assert.deepEqual(comparisons, ['choose'])
      await click('@designer', history)
      await settle()
      check('the selected GitHub account is used only for an explicit comparison', () => {
        assert.deepEqual(comparisons, ['choose', 'designer'])
        assert.match(history.textContent, /art\/title.png/)
        assert.doesNotMatch(history.textContent, /Original source unavailable/)
      })
      await reopened.close()

      scenario.contributions = answered({ ok: true, setup: true, events: [], pulls: [] })
      const actions = []
      let accounts = []
      scenario.contributionSetup = { ...answered({ ok: true, gh: true, accounts }), refetch: async () => {
        actions.push('status')
        return answered({ ok: true, gh: true, accounts })
      } }
      scenario.byMethod['plugin.hermretro.game_contributions'] = ({ action }) => {
        if (action) actions.push(action)
        return { ok: true }
      }
      const connecting = await mount(page)
      await settle()
      await click('Check GitHub sign-in', connecting.node)
      await settle()
      check('a signed-out check keeps setup open', () => {
        assert.deepEqual(actions, ['status'])
        assert.match(connecting.node.textContent, /Sign in/)
        assert.doesNotMatch(connecting.node.textContent, /gh auth login/)
      })
      accounts = ['player']
      await click('Check GitHub sign-in', connecting.node)
      await settle()
      check('an active CLI account completes setup', () => assert.deepEqual(actions, ['status', 'status', 'connected']))
      scenario.byMethod['plugin.hermretro.game_share_setup'] = ({ action }) => {
        actions.push(action)
        return { ok: true, signedIn: true }
      }
      actions.length = 0
      await click('Sign in', connecting.node)
      await settle()
      check('Sign in checks the account again and completes setup', () => assert.deepEqual(actions, ['signIn', 'status', 'connected']))
      await connecting.close()
    }
  },
  {
    name: 'page-contribution-rom',
    body: async ({ act, answered, buildScenario, check, dom, mount, page, scenario, settle }) => {
      buildScenario()
      scenario.storage.page = 'games'
      const ready = { id:'abcdabcdabcd', section:'downloaded', title:'Light', source:true, state:'ready', rom:{ sha256:'1' }, install:{ mode:'game+source' } }
      const remix = { ...ready, title:'Remix', id:'123412341234', section:'mine', install:null, imported:true, state:'failed' }
      const source = { ...ready, title:'Source', id:'567856785678', state:'unbuilt', rom:null }
      scenario.games = answered({ ok:true, games:[ready,remix,source], unavailable:[], pending:[] })
      scenario.gameJobs = answered({ ok:true, jobs:[] })
      const shelf = await mount(page)
      await settle()
      for (const game of [ready, remix, source]) {
        const more = dom.window.document.querySelector('[aria-label="More for ' + game.title + '"]')
        await act(async () => more.click())
        await settle()
        check('Build ROM matches the playable state of ' + game.title, () => {
          assert.equal(shelf.node.textContent.includes('Build ROM'), game === source)
        })
        await act(async () => more.click())
      }
      await shelf.close()
    }
  },
  {
    name: 'page-build-plugin-install', liveQueries: ['models'],
    body: async ({ act, answered, buildScenario, check, holdTimers, mount, page, scenario, settle, typeInto, until }) => {
      holdTimers()
      for (const fresh of [true, false]) {
        const game = frogPost()
        const label = fresh ? 'New Game' : 'First edit'
        buildScenario({ selected: fresh ? 'new' : game.id })
        scenario.games = answered({ games: fresh ? [] : [game], pending: [] })
        const choice = { provider: 'relay', model: 'workshop' }
        const offered = { ...choice, providers: [{ slug: 'relay', name: 'Relay', authenticated: true, models: ['workshop'] }] }
        const calls = []
        let catalog = offered
        let ready = Promise.withResolvers()
        scenario.byMethod['model.options'] = () => catalog
        scenario.byMethod['plugin.hermretro.build'] = ({ action }) => {
          calls.push(action)
          return action === 'prepare' ? ready.promise : { ok: true }
        }
        scenario.byMethod['session.create'] = params => {
          calls.push(['create', params.provider, params.model])
          return { session_id: 'live-' + fresh, stored_session_id: 'saved-' + fresh, info: params, messages: [] }
        }
        scenario.byMethod['prompt.submit'] = params => { calls.push(params.text); return { status: 'queued' } }
        const view = await mount(page)
        await settle()
        const box = () => view.node.querySelector(fresh ? '.cs-b-new textarea' : 'textarea[aria-label="Message Hermes"]')
        const send = () => view.node.querySelector(fresh ? '.cs-b-new .cs-b-send' : 'button[aria-label="Send"]')
        const click = async () => {
          await act(async () => { send().click(); send().click() })
          await settle()
        }
        const release = async result => {
          await act(async () => ready.resolve(result))
          await settle()
          ready = Promise.withResolvers()
        }
        await typeInto(box(), 'A little workshop')
        await click()
        check(label + ' waits once before creating a conversation', () => {
          assert.deepEqual(calls, ['prepare'])
          assert.equal(scenario.timeoutByMethod['plugin.hermretro.build'], 45_000)
        })
        await release({ ok: false, code: 'INSTALLING', error: 'Still installing' })
        check(label + ' keeps the draft through installer timeout', () => {
          assert.equal(box().value, 'A little workshop')
          assert.equal(send().disabled, false)
          assert.deepEqual(calls, ['prepare'])
          assert.match(scenario.notices.at(-1).message, /Still installing/)
        })
        const query = scenario.queryClient.getQueryCache().findAll().find(item => item.queryKey[1] === 'models' && item.isActive())
        await click()
        catalog = { providers: [] }
        await release({ ok: true, waited: false })
        check(label + ' retries after timeout with the post-install catalog even if the installer has exited', () => {
          assert.equal(box().value, 'A little workshop')
          assert.equal(send().disabled, true)
          assert.deepEqual(calls, ['prepare', 'prepare'])
        })
        catalog = offered
        await act(async () => query.fetch())
        await until(label + ' offers Send once the catalog has the model again', () => !send().disabled)
        await click()
        await release({ ok: false, code: 'INVALID', error: 'Unknown action.' })
        assert.match(scenario.notices.at(-1).message, /Restart Hermes/)
        await click()
        await release({})
        assert.deepEqual(calls, Array(4).fill('prepare'))
        await click()
        const stale = Promise.withResolvers()
        catalog = stale.promise
        const old = query.fetch().catch(() => {})
        catalog = { providers: [] }
        await release({ ok: true, waited: true })
        stale.resolve(offered)
        await old
        await settle()
        check(label + ' rechecks the provider after the installation', () => {
          assert.equal(box().value, 'A little workshop')
          assert.equal(send().disabled, true)
          assert.deepEqual(calls, Array(5).fill('prepare'))
        })
        catalog = offered
        await act(async () => query.fetch())
        await until(label + ' offers Send once the catalog has the model again', () => !send().disabled)
        await click()
        // The scheduled follow-up may advance the model revision while the installer runs.
        await act(async () => query.fetch())
        await release({ ok: true, waited: true })
        check(label + ' creates, binds and submits exactly once after a successful retry', () => {
          assert.deepEqual(calls, [...Array(6).fill('prepare'), ['create', 'relay', 'workshop'], fresh ? 'start' : 'bind', 'A little workshop'])
        })
        await view.close()
      }
    }
  }
])
