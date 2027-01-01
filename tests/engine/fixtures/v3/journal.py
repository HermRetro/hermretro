"""Run from a copied V3 project. Return one boot's result at CC00 for the external bus probe."""

import sys

from hermretro import Game

version = int(sys.argv[1])
field = "coins" if version == 1 else "pearls"
g = Game("Battery", **{field: 0})
g.use("drift")
g.save.enable(slots=3, version=version).blob("bag", 32)
if version == 2:
    g.save.migrate(1, rename={"coins": "pearls"}, after="pearls+=10")
g.native(f"""
if (ticks==3) {{
    volatile uint8_t *reply=(volatile uint8_t*)0xcc00u;
    reply[0]=0x57;
    reply[1]=hr_restore(0);
    reply[2]={field};
    reply[3]=bag[31];
    reply[4]=hrp_drift_x;
    if (held & J_A) {{
        ++{field};
        bag[31]={field};
        hrp_drift_x={field}+20;
        hr_store(0);
    }}
    if (held & J_RIGHT) {{
        {field}=75;
        hr_store(1);
    }}
    if (held & J_LEFT) {{
        int16_t preview=-1;
        reply[7]=hr_peek(0,SAVED_{field},&preview);
        reply[8]=preview;
        reply[9]={field};
    }}
    if (held & J_DOWN) {{
        reply[7]=hr_restore(1);
        reply[8]={field};
    }}
    if (held & J_SELECT) reply[7]=hr_erase(0);
    reply[5]=save_error;
    reply[6]=0x5a;
}}
""")
g.build()
