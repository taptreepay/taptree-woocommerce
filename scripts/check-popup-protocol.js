/**
 * Fails the build when the popup script speaks another protocol than the TapTree Checkout.
 *
 * zoid keys its messages by the exact post-robot version bundled inside it. With two different
 * versions the shop never answers the popup, and nobody can pay on a computer. The checkout service
 * checks the same value in `test/popup-protocol.test.ts`: change both together, and release the
 * checkout first.
 */
const fs = require('fs');
const path = require('path');

const POPUP_PROTOCOL = '11_0_1';

const bundle = fs.readFileSync(
  path.resolve(__dirname, '../assets/js/modal.bundle.js'),
  'utf8'
);
const versions = [
  ...new Set(
    [...bundle.matchAll(/__post_robot_(\d+_\d+_\d+)__/g)].map((m) => m[1])
  ),
];

if (versions.length !== 1 || versions[0] !== POPUP_PROTOCOL) {
  console.error(
    `Popup protocol mismatch: checkout speaks ${POPUP_PROTOCOL}, this bundle ${versions.join(', ') || 'none'}.`
  );
  process.exit(1);
}
console.log(`Popup protocol ${POPUP_PROTOCOL} matches the checkout.`);
