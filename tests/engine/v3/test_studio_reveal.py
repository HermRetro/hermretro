"""Order scene startup steps without changing the source events."""

from .studio_fixture import IMPORT, SCENE, StudioFixture


def event(name, **args):
    return dict(command="EVENT_" + name, args=args)


class StudioReveal(StudioFixture):
    def test_reveal_before_custom_action_ignores_comments_and_deferred_input(self):
        self.change(
            "project/scripts/talk.gbsres",
            _resourceType="script",
            id="talk",
            script=[event("SET_TRUE", variable="1"), event("WAIT", units="frames", frames=6)],
        )
        self.change(
            SCENE,
            autoFadeSpeed="3",
            script=[
                event("FADE_IN", __comment=True, speed=5),
                {**event("SET_INPUT_SCRIPT", input=["a"]), "children": {"true": [event("WAIT", frames=10)]}},
                event("SET_TRUE", variable="0"),
                event("CALL_CUSTOM_EVENT", customEventId="talk"),
            ],
        )
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert p.report()["ready"],p.report()
assert len(p.events("FADE_IN"))==1
g=p.game()
intro=next(t for t in g.tasks.items.values() if t.start and t.locked)
steps=str(intro.steps)
assert steps.index(p.name("variable","0"))<steps.index("HR_FADE_CLEAR,3")<steps.index(p.name("variable","1")),steps
assert steps.count("hr_screen_fade")==1,steps
g.build()"""
        )

    def test_manual_reveal_and_empty_scene_default(self):
        for speed in [1, None]:
            with self.subTest(speed=speed):
                self.change(SCENE, autoFadeSpeed=speed, script=[event("FADE_IN", speed=4), event("WAIT", frames=2)])
                self.convert(
                    IMPORT
                    + """p=StudioProject("source")
g=p.game()
steps=str(next(iter(g.tasks.items.values())).steps)
assert steps.count("hr_screen_fade")==1 and "HR_FADE_CLEAR,4" in steps,steps
g.build()"""
                )

        self.change(SCENE, autoFadeSpeed=None, script=[])
        self.convert(
            IMPORT
            + """g=StudioProject("source").game()
steps=str(next(iter(g.tasks.items.values())).steps)
assert "HR_FADE_CLEAR,2" in steps,steps
g.build()"""
        )

    def test_invalid_speed_stops_at_the_owning_scene_or_pop(self):
        self.change(SCENE, autoFadeSpeed=7)
        self.convert(IMPORT + 'StudioProject("source").game()', fails="autoFadeSpeed")
        self.change(SCENE, autoFadeSpeed=0, script=[event("SCENE_POP_STATE", fadeSpeed=True)])
        self.convert(
            IMPORT
            + """p=StudioProject("source")
assert not p.report()["ready"] and ".script[0]" in p.report()["unsupported"][0]["at"],p.report()
Game().build()"""
        )
