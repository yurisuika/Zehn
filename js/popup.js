import './shared/base.js';
import './shared/glyph.js';
import './shared/slider.js';
import './shared/spinner.js';
import './shared/switch.js';
import './shared/context.js';
import './shared/pagelist.js';
import { FIND, STORE, TOGGLE, CREATE, MOVE } from './lib/util.js';
import REVEAL from './lib/reveal.js';

/* WRAP FRIEND PICKER CLOSE SVG ------------------------------------------------------------------------------------- */

CREATE.createContainer('.FriendPicker', '.FriendPicker_ChosenFriend .SVGIcon_X_Line', ['.zehnBlurWrapper']);

/* MOVE SCREENSHOT ELEMENTS ----------------------------------------------------------------------------------------- */

MOVE.moveElement('.ud7CNjXN20U-', '.nCoYldoFN5w-', [
  '.c3hFAzrBO8E-' // SCREENSHOT CAPTION
]);
MOVE.moveElement('.ud7CNjXN20U-', '._26fh2dCQRNs-', [
  '.O3vM9Si6PLI-' // ARTWORK DESCRIPTION
]);

/* MOVE NOTES DELETE BUTTON ----------------------------------------------------------------------------------------- */

MOVE.moveElement('.Zb5eJWEsiSs-', '.sV-VHki-2o0-', [
  '.OEdv4TCAhEw- .tool-tip-source' // NOTES DELETE
], { shouldObserve: true, placement: 'prepend' });

/* ADD ICON ELEMENTS TO CLOCK BUTTONS-------------------------------------------------------------------------------- */

CREATE.createIconTextContainer('.Kpr1I0UjeI8-', '._6zj1EJeADnw-', ['.zehnClock'], ['.zehnIcon']);

/* MOVE BROWSER TABS INTO TITLEBAR ---------------------------------------------------------------------------------- */

MOVE.moveElement('._1UJDmU3N-pkv7oTJ_Zf9nK', '.TabbedPopupBrowser .TitleBar.title-area', [
  '.bJe5vGhEE30-' // BROWSER TABS
], { placement: 'prepend' });
MOVE.moveElement('._1UJDmU3N-pkv7oTJ_Zf9nK', '.OverlayBrowser_Browser .TitleBar.title-area', [
  '.bJe5vGhEE30-' // BROWSER TABS
], { placement: 'prepend' });

/* ADD ICON ELEMENTS TO GROUP CHAT SETTINGS PAGELIST ---------------------------------------------------------------- */

CREATE.createIconTextContainer('.LegacyPopup', '.GW0ArmTPqBI-', ['.zehnPagelist'], ['.zehnIcon']);

/* WRAP LEAVE GROUP CHAT TEXT --------------------------------------------------------------------------------------- */

CREATE.createTextWrapper('.LegacyPopup', '._37Np8Tty-3A-', ['.zehnLeave']);

/* NOTIFICATION SETTINGS MOVE INTO TITLEBAR ------------------------------------------------------------------------- */

MOVE.moveElement('.LegacyPopup', '.ChatRoomNotificationSettingsDialog > .DialogContent_InnerWidth > form > .DialogHeader', [
  '.ChatRoomNotificationSettingsDialog > .DialogContent_InnerWidth > form > .DialogLabel._DialogLayout' // CHAT ROOM NAME
]);










/* REVEAL MEDIA CONTROLBAR ------------------------------------------------------------------------------------------ */

REVEAL.addRevealClass('.rsRuk1J11Tk-', [
  '.DC-f4I-fz5I-.Jas3Hp3fn2A-.niFxGOEOod0-', // BUTTONS
  '.VaFyiTEL6FQ-' // SEARCH
]);

REVEAL.revealInner('.ASeGpOxEMuk-');

/* REVEAL MEDIA PHASELIST ------------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('.R1WSk6o4kqI-', [
  '.sGzirgkJ0pI-' // BUTTONS
], [
  'zehnRevealBorderOnly'
]);

REVEAL.revealSelf('.sGzirgkJ0pI-', 300);

/* REVEAL CLOCK/TIMER ----------------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('.J9eok4bFebo-', [
  '.DialogButton' // BUTTONS
]);

REVEAL.revealInner('.J9eok4bFebo-');

/* REVEAL BROWSER URL BAR ------------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('._2Yu5V-q6G-I-', [
  '._950jsipmLZs- .DialogInput_Wrapper', // INPUT WRAPPER
  '._950jsipmLZs-:not(:has(input))' // NO INPUT
], [
  'zehnRevealBorderOnly'
]);

REVEAL.addRevealClass('._2Yu5V-q6G-I-', [
  '.HHoawg0Vg0w-.YXmLEa-EW6U-', // BUTTONS
  '.extensions-bar-container .extension-button' // EXTENDIUM
]);

REVEAL.revealInner('._2Yu5V-q6G-I-');

/* REVEAL BROWSER TABS ---------------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('._6J4IoMdn1MI-', [
  '.bJe5vGhEE30-' // TAB CONTAINER
], [
  'zehnRevealBackgroundOnly'
]);

REVEAL.revealSelf('.bJe5vGhEE30-');

/* REVEAL SERVERS --------------------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('.Vv1AjynMxqM-', [
  '.DialogButton' // FOOTER BUTTONS
]);

REVEAL.revealInner('.Vv1AjynMxqM-');

/* REVEAL GROUP CHAT SETTINGS --------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('.WGEaJmueUJc-', [
  '.GW0ArmTPqBI-', // LIST ENTRY
  '._37Np8Tty-3A-' // LEAVE
], [
  'zehnRevealBackgroundOnly',
  'zehnRevealRipple'
]);

REVEAL.revealInner('.WGEaJmueUJc-');

/* REVEAL EXTENDIUM PANELS ------------------------------------------------------------------------------------------ */

REVEAL.addRevealClass('.extension-manager-popup', [
  '.extension-card' // EXTENSION CARD
], [
  'zehnRevealBorderOnly'
]);

REVEAL.revealSelf('.extension-card', 300);