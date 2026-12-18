const LOGO = Buffer.from(
  "ceed6666cc0d000b03730083000c000d0008111f8889000edccc6ee6ddddd999bbbb67636e0eecccdddc999fbbb9333e",
  "hex",
);

/** A ROM the boot ROM would take: the logo, a title and its header checksum. */
export function rom(title = "TEST") {
  const bytes = Buffer.alloc(0x8000);
  LOGO.copy(bytes, 0x104);
  bytes.write(title, 0x134, "ascii");
  let checksum = 0;
  for (let index = 0x134; index <= 0x14c; index += 1) checksum = (checksum - bytes[index] - 1) & 0xff;
  bytes[0x14d] = checksum;
  return bytes;
}
