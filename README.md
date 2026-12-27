# MK Amazfit storage 1

Aplikácia pre Amazfit Active 2 NFC (Square), Zepp OS 3.0+ (appId 1058321).

Ukazuje voľné miesto, celkovú kapacitu a koľko zaberá systém, aplikácie, ciferníky a hudba.
Údaje dáva `getDiskInfo` z `@zos/device`; po adresároch celých hodiniek appka chodiť nemôže.

Stav: na hodinkách ešte neoverené.

## Spustenie

    zeus preview

## Testy

    node --test test/disk.test.mjs
