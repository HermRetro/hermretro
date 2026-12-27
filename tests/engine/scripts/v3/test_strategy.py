from .fixture import PortableGame


class Strategy(PortableGame):
    def test_deck_limits_and_missing_card_definitions(self):
        for code, message in [
            ("g.cards.deck()", "card types"),
            ("g.cards.deck(hand=17)", "hand size"),
            ('g.cards.add("air").add("air")', "Duplicate card"),
            ('g.cards.add("air",copies=64).add("spark",copies=65)', "deck capacity"),
            ('g.cards.add("mist",copies=4).deck(capacity=3)', "deck capacity"),
            ('g.cards.add("sand",cost=-1)', "card cost"),
        ]:
            with self.subTest(code=code):
                self.convert("g=Game()\n" + code + "\ng.build()", fails=message)

    def test_production_and_prices_catch_invalid_supply_chains(self):
        start = """g=Game()
g.inventory.add("salt",price=2)
g.market.stall("dock","salt",stock=2,capacity=3)
"""
        for code, reason in [
            ('g.market.stall("mine","iron")', "add iron"),
            ('g.market.stall("town","salt",spread=2)', "greater than"),
            ('g.market.stall("town","salt",scarcity=501)', "last unit"),
            ('g.market.producer("sift",{"pier":1})', "no stall pier"),
            ('g.market.producer("sift",{"dock":1},inputs={"dock":1})', "distinct stalls"),
            ('g.market.producer("sift",{"dock":4})', "integer from 1 to 3"),
        ]:
            with self.subTest(code=code):
                self.convert(start + code + "\ng.build()", fails=reason)
