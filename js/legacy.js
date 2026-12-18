import './shared/base.js';
import './shared/slider.js';
import './shared/spinner.js';
import './shared/switch.js';
import './shared/context.js';
import './shared/pagelist.js';
import { FIND, STORE, TOGGLE, CREATE, MOVE } from './lib/util.js';
import REVEAL from './lib/reveal.js';

/* ADD ICON ELEMENTS TO GROUP CHAT SETTINGS PAGELIST ---------------------------------------------------------------- */

CREATE.createIconTextContainer('.LegacyPopup', '.GW0ArmTPqBI-', ['.zehnPagelist'], ['.zehnIcon']);

/* WRAP LEAVE GROUP CHAT TEXT --------------------------------------------------------------------------------------- */

CREATE.createTextWrapper('.LegacyPopup', '._37Np8Tty-3A-', ['.zehnLeave']);

/* NOTIFICATION SETTINGS MOVE INTO TITLEBAR ------------------------------------------------------------------------- */

MOVE.moveElement('.LegacyPopup', '.ChatRoomNotificationSettingsDialog > .DialogContent_InnerWidth > form > .DialogHeader', [
  '.ChatRoomNotificationSettingsDialog > .DialogContent_InnerWidth > form > .DialogLabel._DialogLayout' // CHAT ROOM NAME
]);










/* REVEAL GROUP CHAT SETTINGS --------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('.WGEaJmueUJc-', [
  '.GW0ArmTPqBI-', // LIST ENTRY
  '._37Np8Tty-3A-' // LEAVE
], [
  'zehnRevealBackgroundOnly',
  'zehnRevealRipple'
]);

REVEAL.revealInner('.WGEaJmueUJc-');