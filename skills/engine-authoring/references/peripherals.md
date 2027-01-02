# Experimental peripherals

These APIs run on the cartridge. The paired tests use SameBoy. Device timing,
cable behavior, physical infrared range and real paper output still need hardware
qualification. Keep a single-player path and handle an absent accessory.

## Link cable

```python
g.use("link",timeout=180)
g.on("pressed & J_B","hr_exchange(LINK_GUEST,12,score)")
g.on("pressed & J_A","hr_exchange(LINK_HOST,12,score)")
g.on("link_state==LINK_RECEIVED","other=link_value; hr_link_cancel()")
```

Declare score and other as game fields. Start the guest first. Use the same byte
channel on both machines. Both send an unsigned 16-bit value. Starting while
busy returns zero. Check LINK_TIMEOUT, LINK_INVALID and LINK_MISMATCH before
trying again. Only read link_value on LINK_RECEIVED. Cancel clears link_state.
Keep irreversible game actions separate. This exchange alone cannot guarantee
that both machines saved a trade.

## Studio cable

```python
from hermretro import Game
g=Game(score=7,peer=0)
trade=g.link.transfer("score","peer")
g.controls(a=g.link.host()+";"+trade,b=g.link.join()+";"+trade,select=g.link.close())
g.check("waiting","a:6 -:6",cable_state=1)
g.build()
```

Choose the host first. The joiner supplies the first clock. Pass two lists for
1–16 fields each. Keep both ends the same size. On a host, overlapping send and
receive fields echo the incoming value. Only consume results at
`cable_state==CABLE_RECEIVED`. Handle CABLE_TIMEOUT, CABLE_INVALID and
CABLE_MISMATCH. Close to cancel. This protocol has no checksum or final
acknowledgment. Reserve a single serial plugin per cartridge.

## Infrared

Use `g.use("infrared")` in a color game. On the receiver call hr_ir_listen(1)
and allow a frame to warm up. On the sender call hr_ir_pulse(). It shuts off
after two timer ticks. Check ir_seen for a newly detected pulse or ir_events
for a running count. Call hr_ir_off() to stop listening. This reserves the
timer interrupt. Ambient light can interfere.

## Printer

```python
ticket = g.printer.image("ticket","assets/ticket.png")
g.on("pressed & J_A",ticket)
g.on("pressed & J_B","hr_cancel_print()")
```

Use 160 pixels across and 16–144 high in multiples of 16. Indexed rows work
too, from 0 for white to 3 for black. PNGs map to four grays. The printer
shares the serial port with link games, so select one. Start a transfer once.
Watch print_state for PRINT_BUSY, PRINT_DONE, PRINT_MISSING, PRINT_ERROR,
PRINT_TIMEOUT or PRINT_CANCELLED. Cancelling stops the transfer. Paper already
sent to the printer cannot be recalled.

### Print the current picture

```python
from hermretro import Game
g=Game()
g.room("postcard")
g.controls(a=g.printer.capture(margin=4))
g.check("absent","a:6 -:90",print_state=5)
g.build()
```

A capture holds the frame until completion, B or an error. It reads a single tile
layer without sprites or color palettes, starting at the camera's whole tile.
For two rows of window tiles use `g.printer.capture("overlay",y=1,height=2)`.
Choose even heights and 0–15 units of trailing feed. Use `invert=True` for dark paper.
