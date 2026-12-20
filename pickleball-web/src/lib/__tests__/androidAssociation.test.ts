import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

// Public Play signing certificate from generated APKs for version 21.
const play = '0D:D3:29:DA:6F:C1:89:31:6D:6A:B5:96:87:15:1A:95:26:20:68:6C:72:61:87:1B:CF:6C:95:A0:21:73:D7:51';
const local = 'C4:EB:CF:E3:EB:DF:25:CC:A8:C2:5C:33:8C:21:54:5A:E7:37:0F:EE:C1:7A:61:CD:C0:3B:7E:75:01:1A:81:26';

it.each([
  ['public', 'com.bookadink.app', [local, play]],
  ['../docs/staging-links', 'com.bookadink.app.staging', [local]],
] as const)('limits Android link handling in %s to the intended package and signers', (root, packageName, fingerprints) => {
  const links = JSON.parse(readFileSync(root + '/.well-known/assetlinks.json', 'utf8'));
  expect(links).toEqual([{
    relation: ['delegate_permission/common.handle_all_urls'],
    target: {
      namespace: 'android_app',
      package_name: packageName,
      sha256_cert_fingerprints: fingerprints,
    },
  }]);
});
