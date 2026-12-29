from hermretro import Game

g = Game(s0=7, s1=12, r0=3, r1=4)
g.use("cable", timeout=48)
send = ["v" + str(i) for i in range(16)]
take = ["w" + str(i) for i in range(16)]
g.state(**{k: i * 1777 - 19722 for i, k in enumerate(send)}, **dict.fromkeys(take, 0))
exchange = g.link.transfer(["s0", "s1"], ["r0", "r1"])
large = g.link.transfer(send, take)
echo = g.link.transfer("s0", "s0")
g.controls(
    a="s0=16952;s1=-471;" + g.link.join() + ";" + exchange,
    b="s0=-385;s1=100;" + g.link.host() + ";" + exchange,
    left=g.link.join() + ";" + large,
    right=g.link.host() + ";" + large,
    up="s0=121;" + g.link.join() + ";" + echo,
    down=g.link.host() + ";" + echo,
    select=g.link.close(),
    start=exchange,
)
g.test("absent", "b:6 -:10", sync=True).expect(cable_state=1).then("-:50", cable_state=3, r0=3, r1=4)
g.check("closed", "b:5 select:6 -:8", cable_state=0, cable_role=0, r0=3, r1=4)
g.check("idle", "start:8 -:18", cable_state=0, r0=3, r1=4)
g.build()
