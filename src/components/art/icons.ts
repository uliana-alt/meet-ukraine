/**
 * Small drawings for tiles, 120 by 120. Lines take the colour of the text;
 * the class `a` is the accent and `f` is filled.
 */
export const iconNames = [
  'kerosene',
  'postcode',
  'kidneys',
  'reference',
  'orbit-weld',
  'tissue',
  'mask',
  'branches',
  'passport',
  'helicopter',
  'syringe',
  'dish',
  'hard-disk',
  'ray-tube',
  'moon-route',
  'light-disc',
  'bridge',
  'rocket',
  'heart',
  'computer',
  'sea-drone',
] as const;
export type IconName = (typeof iconNames)[number];

export const icons: Record<IconName, string> = {
  kerosene:
    '<path d="M42 108H78M48 108L52 92H68L72 108M38 78H82L76 92H44ZM50 78V70H70V78M50 70C40 52 54 44 53 18H67C66 44 80 52 70 70"/><path class="a f" d="M60 40C67 50 68 56 60 65C52 56 53 50 60 40Z"/>',
  postcode:
    '<path d="M12 26H108V94H12ZM12 28L60 60L108 28"/><path class="a" d="M24 74H34V84H24ZM40 74H50V84H40ZM56 74H66V84H56ZM72 74H82V84H72ZM88 74H98V84H88Z"/>',
  kidneys:
    '<path d="M46 26C24 16 8 40 14 66C20 92 44 98 48 80C50 70 38 66 38 56S54 40 46 26Z"/><path class="a f" d="M74 26C96 16 112 40 106 66C100 92 76 98 72 80C70 70 82 66 82 56S66 40 74 26Z"/><path d="M44 106C54 112 66 112 76 106M70 101L77 106L71 113"/>',
  reference:
    '<path d="M10 72H110V100H10ZM35 72V100M60 72V100M85 72V100"/><path class="a" d="M22 66C22 20 97 14 97 62M88 52L97 63L107 53"/><circle class="a f" cx="22" cy="86" r="5"/>',
  'orbit-weld':
    '<path d="M10 88H54M66 88H110M88 20L66 66M98 25L73 70L62 76L64 63"/><path class="a" d="M60 82V96M50 78L42 70M52 98L44 106M70 98L78 106"/><circle class="f" cx="22" cy="24" r="3"/><circle class="f" cx="46" cy="42" r="2.500"/><circle class="f" cx="106" cy="54" r="2.500"/>',
  tissue:
    '<path d="M10 46C24 40 38 50 54 46V78C38 82 24 72 10 78M110 46C96 40 82 50 66 46V78C82 82 96 72 110 78"/><path class="a" d="M60 36L54 50L66 60L54 70L60 86"/><path d="M60 8V24M60 98V114"/>',
  mask: '<circle cx="60" cy="66" r="36"/><path class="a f" d="M30 48C10 50 12 14 24 12C38 14 42 28 42 36ZM90 48C110 50 108 14 96 12C82 14 78 28 78 36Z"/><circle class="f" cx="47" cy="60" r="4"/><circle class="f" cx="73" cy="60" r="4"/><path class="a f" d="M53 70H67L60 78Z"/><path d="M46 84C54 92 66 92 74 84"/>',
  branches:
    '<path d="M36 30V90M84 50C84 74 36 62 36 84"/><circle class="f" cx="36" cy="22" r="9"/><circle class="f" cx="36" cy="98" r="9"/><circle class="a f" cx="84" cy="42" r="9"/>',
  passport:
    '<rect x="32" y="8" width="56" height="104" rx="9"/><circle class="a f" cx="60" cy="42" r="10"/><path class="a f" d="M42 70C42 52 78 52 78 70Z"/><path d="M44 82H76M44 94H66"/>',
  helicopter:
    '<path d="M10 24H98M54 24V38M30 62C30 44 44 38 58 38C76 38 78 50 88 53L112 56V62L84 68C78 80 66 84 54 84C40 84 30 76 30 62ZM112 44V72M44 84V96M68 82V96M34 98H80"/><path class="a f" d="M36 60C37 50 44 46 53 46V62H36Z"/>',
  syringe:
    '<path d="M44 58L62 40L88 66L70 84ZM53 49L79 75M75 53L94 34M86 26L102 42M57 71L20 108"/><path class="a f" d="M52 62L62 52L78 68L70 77L66 76Z"/>',
  dish: '<circle cx="60" cy="60" r="48"/><circle class="a" cx="68" cy="66" r="22"/><circle class="a f" cx="68" cy="66" r="7"/><g class="f"><circle cx="38" cy="40" r="4"/><circle cx="56" cy="28" r="4"/><circle cx="30" cy="60" r="4"/><circle cx="36" cy="80" r="4"/><circle cx="78" cy="32" r="4"/><circle cx="54" cy="96" r="4"/></g>',
  'hard-disk':
    '<rect x="18" y="8" width="84" height="104" rx="8"/><circle cx="60" cy="50" r="32"/><circle cx="60" cy="50" r="6"/><path class="a" d="M88 98L66 64"/><circle class="a f" cx="88" cy="98" r="6"/><path class="a f" d="M60 58L70 58L70 68Z"/>',
  'ray-tube':
    '<path d="M40 14C18 22 20 58 38 72V88H62V72C80 58 82 22 60 14ZM50 14V4M42 88V102M58 88V102M36 38L62 48M50 72V44"/><path class="a" d="M84 28L104 18M88 46H112M84 62L104 74"/>',
  'moon-route':
    '<circle cx="30" cy="92" r="20"/><circle class="a f" cx="90" cy="28" r="13"/><path d="M38 70C40 30 70 6 98 8C120 14 112 48 90 48C74 48 66 34 72 22" stroke-dasharray="7 6"/><path class="f" d="M50 34L62 32L56 43Z"/>',
  'light-disc':
    '<circle cx="54" cy="66" r="44"/><circle cx="54" cy="66" r="10"/><path d="M54 40A26 26 0 0 0 28 66M54 92A26 26 0 0 0 80 66"/><path class="a" d="M110 8L76 44"/><circle class="a f" cx="75" cy="45" r="5"/>',
  bridge:
    '<path d="M6 48H114M6 58H114M26 58V94M60 58V94M94 58V94M18 94H34M52 94H68M86 94H102"/><path class="a" d="M26 58C34 72 52 72 60 58C68 72 86 72 94 58"/><path d="M6 108C16 102 26 114 36 108S56 102 66 108S86 114 96 108S110 104 114 108"/>',
  rocket:
    '<path d="M60 8C76 24 78 46 76 78H44C42 46 44 24 60 8ZM44 58L28 80V92L45 84M76 58L92 80V92L75 84"/><circle cx="60" cy="42" r="8"/><path class="a f" d="M50 86H70L60 114Z"/>',
  heart:
    '<path d="M60 104C24 78 10 60 14 38C18 16 48 12 60 34C72 12 102 16 106 38C110 60 96 78 60 104Z"/><path class="a" d="M22 58H42L50 42L62 76L70 58H98"/>',
  computer:
    '<path d="M10 14H46V106H10ZM74 14H110V106H74ZM46 84H74M46 94H74M18 88H38M18 96H38M82 88H102M82 96H102"/><path d="M20 72V38C20 26 36 26 36 38V72ZM84 72V38C84 26 100 26 100 38V72Z"/><path class="a" d="M28 70V44M92 70V44M50 34L60 24L70 34M60 24V60"/>',
  'sea-drone':
    '<path d="M8 66H112L96 88H28ZM40 66L48 52H74L80 66M58 52V28"/><circle class="a f" cx="58" cy="24" r="6"/><path class="a" d="M42 26C42 6 74 6 74 26"/><path d="M6 104C16 98 26 110 36 104S56 98 66 104S86 110 96 104S110 100 114 104"/>',
};
