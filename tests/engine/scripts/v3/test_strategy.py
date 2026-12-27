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
