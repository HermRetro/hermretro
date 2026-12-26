/* Positive control. A counter that never fires must not pass the suite. */
#include <gb/gb.h>
#include <gb/cgb.h>

void main(void) {
    disable_interrupts();
    while (LY_REG != 32) {}
    LCDC_REG &= 0x7F;
    LCDC_REG |= 0x80;
    *(volatile uint8_t *)0xA000 = 1;
    HDMA1_REG = 0xC0;
    HDMA2_REG = HDMA3_REG = HDMA4_REG = 0;
    HDMA5_REG = 63;
    for (;;) {
        *(volatile uint8_t *)0x8000 = 1;
        *(volatile uint8_t *)0xFE00 = 2;
        BCPD_REG = 3;
    }
}
