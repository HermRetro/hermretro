"""Game Boy instrument settings used by the four-channel MOD layout.

Hardware tables from GBT Player, copyright (c) 2009-2020 Antonio Niño Díaz.
SPDX-License-Identifier: MIT. See the GBT Player notice in the engine distribution.
"""

from .data import Voice

# fmt: off
PERIODS = (
    1712,1616,1524,1440,1356,1280,1208,1140,1076,1016,960,907,
    856,808,762,720,678,640,604,570,538,508,480,453,
    428,404,381,360,339,320,302,285,269,254,240,226,
    214,202,190,180,170,160,151,143,135,127,120,113,
    107,101,95,90,85,80,75,71,67,63,60,56,
    53,50,47,45,42,40,37,35,33,31,30,28,
)
FREQUENCIES = (
    44,156,262,363,457,547,631,710,786,854,923,986,
    1046,1102,1155,1205,1253,1297,1339,1379,1417,1452,1486,1517,
    1546,1575,1602,1627,1650,1673,1694,1714,1732,1750,1767,1783,
    1798,1812,1825,1837,1849,1860,1871,1881,1890,1899,1907,1915,
    1923,1930,1936,1943,1949,1954,1959,1964,1969,1974,1978,1982,
    1985,1988,1992,1995,1998,2001,2004,2006,2009,2011,2013,2015,
)
# fmt: on
NOTES = {period: i for i, period in enumerate(PERIODS)}
NOISE = bytes.fromhex("5f4e3e2f2e2c1f0f 6454442400675646")
WAVES = bytes.fromhex(
    "a5d7c9e1bc9a76310cbade601bca0393 f0e1d2c3b4a5968778695a4b3c2d1e0f "
    "fdecdbcab9a897867968574635241302 defedcba9aa987778887655654321012 "
    "abcdefedcba0123edcbabcdefedc3210 ffeeddccbbaa99887766554433221100 "
    "ffffffffffffffff0000000000000000 79bcdeefffeedcb97543211000112345"
) + bytes(128)  # Only the first eight wave shapes are addressable by MOD instruments.


def instruments():
    duties = [1, 2, 3, 0] + [2] * 11
    pulse = [Voice(bytes((0, duty << 6, 240)), 128) for duty in duties]
    wave = [Voice(bytes((0, 32, slot if slot < 7 else slot - 7)), 128) for slot in range(15)]
    noise = [Voice(bytes((240,)), 0)] * 15
    return pulse, wave, noise


def drum(period, instrument):
    if period not in NOTES or not 16 <= instrument <= 31:
        return 90
    control = NOISE[instrument - 16]
    offset = (control & 3) + ((control >> 4) * 4) + 4 - ((NOTES[period] + 1) // 3 - 8)
    divider = (offset & 3) | (4 if offset > 3 else 0)
    shift = (max(0, offset - 4) >> 2) & 15
    # hUGE's noise scale starts with divisors 1/2, 1, 2, 3, then cycles through 4..7.
    code = (shift * 4 + divider) if divider >= 4 else divider
    if code < 60:
        return 63 - code
    # Several divisors round down to the same integer frequency below 5 Hz.
    return {60: 4, 61: 2, 62: 1, 63: 1, 64: 1}.get(code, 90)
