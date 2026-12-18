import './shared/base.js';
import './shared/slider.js';
import './shared/soundtrack.js';
import './shared/spinner.js';
import './shared/switch.js';
import './shared/context.js';
import './shared/pagelist.js';
import { CURRENT_LANG, LOCALIZATION_JSON } from './shared/data.js';
import { FIND, STORE, TOGGLE, CREATE, MOVE } from './lib/util.js';
import LOCALIZATION from './lib/localization.js';
import REVEAL from './lib/reveal.js';
import WAIFU from './lib/waifu.js';
import SECRET from './lib/secret.js';

/* ADJUST WIDTH OF GAME FILTERS BASED ON SIDEBAR WIDTH -------------------------------------------------------------- */

FIND.handleOnMutation('.-HhHG-lwjG4-', '.FUKKf8hvFls-', (root, target) => {
  const SIDEBAR = root.querySelector('.uht8-6ZJUF0-');

  if (SIDEBAR) {
    var filterWidth = window.innerWidth - SIDEBAR.offsetWidth;
    target.style.width = `${filterWidth}px`;
  }
}, { shouldObserveTarget: false, shouldDisconnect: false, shouldAddAttributeFilter: false });

/* TOGGLE NAVBAR BACKGROUND CLASSES BASED ON WHAT LIBRARY PAGE IS OPEN ---------------------------------------------- */

TOGGLE.toggleClassWithPresence('.-HhHG-lwjG4-', '.sVA9AvgOey4-', '.P2OaKYhATRA-', 'zehnConsoleOpened');
TOGGLE.toggleClassWithPresence('.-HhHG-lwjG4-', '.sVA9AvgOey4-', '.kBw3oxuz7a0-', 'zehnDownloadsOpened');
TOGGLE.toggleClassWithPresence('.-HhHG-lwjG4-', '.sVA9AvgOey4-', '.MillenniumSettings', 'zehnMillenniumOpened');
TOGGLE.toggleClassWithPresence('.-HhHG-lwjG4-', '.sVA9AvgOey4-', '.Lh7dHPO6x9M-', 'zehnStickyHeader');
TOGGLE.toggleClassWithPresence('.-HhHG-lwjG4-', '.sVA9AvgOey4-', '._3WJCt_OkjPA6npxOtguSt5', 'zehnLibraryOpened');

/* TOGGLE GAME PAGE CLASSES BASED ON WHAT SECTIONS ARE AVAILABLE ---------------------------------------------------- */

TOGGLE.toggleClassWithPresence('.-HhHG-lwjG4-', '._5vCM-W9orgY-', '#zehnGameActivity' , 'zehnWithActivity');
TOGGLE.toggleClassWithPresence('.-HhHG-lwjG4-', '._5vCM-W9orgY-', '#zehnGameCommunity' , 'zehnWithCommunity');
TOGGLE.toggleClassWithPresence('.-HhHG-lwjG4-', '._5vCM-W9orgY-', '#zehnGameDetails' , 'zehnWithDetails');

/* TOGGLE ROOT MENU ------------------------------------------------------------------------------------------------- */

CREATE.createButton('.-HhHG-lwjG4-', '.d6lC1DgobB8-', ['#zehnToggleNavigation', '.zehnButton'], (root, target, button) => {
  const ROOT_MENUS = document.querySelector('.sVA9AvgOey4-');
  ROOT_MENUS.classList.toggle('zehnMenuOpened', !button.classList.contains('zehnToggled'));
  button.classList.toggle('zehnToggled');
}, { placement: 'prepend' });

FIND.findRootsAndTargets('.-HhHG-lwjG4-', '.XE0-5ReyAJc-', (root, target) => {
  const ROOT_MENUS = document.querySelector('.sVA9AvgOey4-');
  const BTN_NAV = document.getElementById('zehnToggleNavigation');

  target.addEventListener('click', (e) => {
    ROOT_MENUS.classList.contains('zehnMenuOpened') && ROOT_MENUS.classList.remove('zehnMenuOpened');
    BTN_NAV.classList.contains('zehnToggled') && BTN_NAV.classList.remove('zehnToggled');
  });
});

/* TOGGLE LIBRARY SEARCH SECTION ------------------------------------------------------------------------------------ */

let localTooltipSidebarSearch = await LOCALIZATION.localize(LOCALIZATION_JSON, CURRENT_LANG, "Tooltip_Sidebar_Search");
TOGGLE.checkButtonToggle('.-HhHG-lwjG4-', '#zehnToggleSidebarSearch', 'zehnSearchOpened');
CREATE.createTooltipButton('.-HhHG-lwjG4-', '.M0pBDlYp5GI-', ['#zehnToggleSidebarSearch', '.zehnButton', '.zehnReveal'], (root, target, button) => {
  TOGGLE.addRootClassOnToggle(root, target, button, 'zehnSearchOpened');
}, { placement: 'prepend', activeTooltipText: localTooltipSidebarSearch, inactiveTooltipText: localTooltipSidebarSearch });

/* TOGGLE LIBRARY WHAT'S NEW SECTION -------------------------------------------------------------------------------- */

TOGGLE.checkButtonToggle('.-HhHG-lwjG4-', '#zehnToggleWhatsNew', 'zehnWhatsNewCollapsed');
CREATE.createButton('.-HhHG-lwjG4-', '.tnPNdVoAYFw-', ['#zehnToggleWhatsNew', '.zehnButton'], (root, target, button) => {
  TOGGLE.addRootClassOnToggle(root, target, button, 'zehnWhatsNewCollapsed');
}, { placement: 'after' });

/* ID GAME PAGE SECTIONS -------------------------------------------------------------------------------------------- */

FIND.findRootsAndTargets('.-HhHG-lwjG4-', '.HXrEg6CEJKI-', (root, target) => {
  const FEATURED = target.querySelector('._55I3oyLe33U- .r-tPXWVPjIQ-:nth-of-type(1)');
  const ACTIVITY = target.querySelector('._55I3oyLe33U- .r-tPXWVPjIQ-:nth-of-type(2)');
  const COMMUNITY = target.querySelector('._55I3oyLe33U- .r-tPXWVPjIQ-:nth-of-type(3)');
  const DETAILS = target.querySelector('.LcjeGTqjtIs-');

  if (FEATURED) {
    if (FEATURED.id != 'zehnGameFeatured') {
      FEATURED.id = 'zehnGameFeatured';
    }
  }

  if (ACTIVITY) {
    if (ACTIVITY.id != 'zehnGameActivity') {
      ACTIVITY.id = 'zehnGameActivity';
    }
  }

  if (COMMUNITY) {
    if (COMMUNITY.id != 'zehnGameCommunity') {
      COMMUNITY.id = 'zehnGameCommunity';
    }
  }

  if (DETAILS) {
    if (DETAILS.id != 'zehnGameDetails') {
      DETAILS.id = 'zehnGameDetails';
      DETAILS.classList.add('zehnDisplayed');
      target.id = 'zehnDetailsDisplayed';
    }
  }
});

/* CHECK GAME DETAILS PANELS FOR WRAPPER ---------------------------------------------------------------------------- */

FIND.findRootsAndTargets('.-HhHG-lwjG4-', '#zehnGameDetails', (root, target) => {
  const WIDTH = target.clientWidth;
  if (target.dataset.width != WIDTH) {
    target.dataset.width = WIDTH;

    Array.from(target.children).forEach((panel) => {
      if (!panel.classList.contains('r-tPXWVPjIQ-')) {
        const WRAPPER = document.createElement('div');
        WRAPPER.classList.add('r-tPXWVPjIQ-');
        target.prepend(WRAPPER);
        WRAPPER.append(panel);
      }

      if (panel.children.length == 0) {
        target.append(panel);
      }
    });
  }
});

/* TOGGLE GAME PAGE CONTENT ----------------------------------------------------------------------------------------- */

function togglePage(root, target, button) {
  const BTN_ACTIVITY = target.querySelector('.zehnToggleActivity');
  const BTN_COMMUNITY = target.querySelector('.zehnToggleCommunity');
  const BTN_DETAILS = target.querySelector('.zehnToggleDetails');
  const BUTTONS = [BTN_ACTIVITY, BTN_COMMUNITY, BTN_DETAILS];

  if (BTN_ACTIVITY && BTN_COMMUNITY && BTN_DETAILS) {
    const CONTAINER = root.querySelector('.HXrEg6CEJKI-');
    const FEATURED = document.getElementById('zehnGameFeatured');
    const ACTIVITY = document.getElementById('zehnGameActivity');
    const COMMUNITY = document.getElementById('zehnGameCommunity');
    const DETAILS = document.getElementById('zehnGameDetails');
    const PAGES = [FEATURED, ACTIVITY, COMMUNITY, DETAILS];

    PAGES.forEach((page) => {
      if (button == BTN_ACTIVITY) {
        if (page && (page == FEATURED || page == ACTIVITY)) {
          page.classList.add('zehnDisplayed');
          CONTAINER.id = 'zehnActivityDisplayed';
        } else if (page) {
          page.classList.remove('zehnDisplayed');
        }
      } else if (button == BTN_COMMUNITY) {
        if (page && (page == COMMUNITY)) {
          page.classList.add('zehnDisplayed');
          CONTAINER.id = 'zehnCommunityDisplayed';
        } else if (page) {
          page.classList.remove('zehnDisplayed');
        }
      } else if (button == BTN_DETAILS) {
        if (page && (page == DETAILS)) {
          page.classList.add('zehnDisplayed');
          CONTAINER.id = 'zehnDetailsDisplayed';
        } else if (page) {
          page.classList.remove('zehnDisplayed');
        }
      }
    });

    BUTTONS.forEach((element) => {
      if (element == button) {
        element.classList.add('zehnToggled');
      } else {
        element.classList.remove('zehnToggled');
      }
    });
  }
};

let localTooltipGameActivity = await LOCALIZATION.localize(LOCALIZATION_JSON, CURRENT_LANG, "Tooltip_Game_Activity");
let localTooltipGameCommunity = await LOCALIZATION.localize(LOCALIZATION_JSON, CURRENT_LANG, "Tooltip_Game_Community");
let localTooltipGameDetails = await LOCALIZATION.localize(LOCALIZATION_JSON, CURRENT_LANG, "Tooltip_Game_Details");
CREATE.createTooltipButton('.-HhHG-lwjG4-', '._6Skb7ujdQCY-.Aq5NYlWgszU- .gEMzlQsynR0-', ['.zehnToggleDetails', '.zehnButton', '.zehnReveal', '.zehnToggled'], togglePage, { placement: 'prepend', activeTooltipText: localTooltipGameDetails, inactiveTooltipText: localTooltipGameDetails }); // STICKY DETAILS
CREATE.createTooltipButton('.-HhHG-lwjG4-', '._3VQUewWB8g6Z5qB4C7dGFr.Rt1W3uXgXFk- .gEMzlQsynR0-', ['.zehnToggleDetails', '.zehnButton', '.zehnReveal', '.zehnToggled'], togglePage, { placement: 'prepend', activeTooltipText: localTooltipGameDetails, inactiveTooltipText: localTooltipGameDetails }); // DETAILS
CREATE.createTooltipButton('.-HhHG-lwjG4-', '._6Skb7ujdQCY-.Aq5NYlWgszU- .gEMzlQsynR0-', ['.zehnToggleCommunity', '.zehnButton', '.zehnReveal'], togglePage, { placement: 'prepend', activeTooltipText: localTooltipGameCommunity, inactiveTooltipText: localTooltipGameCommunity }); // STICKY COMMUNITY
CREATE.createTooltipButton('.-HhHG-lwjG4-', '._3VQUewWB8g6Z5qB4C7dGFr.Rt1W3uXgXFk- .gEMzlQsynR0-', ['.zehnToggleCommunity', '.zehnButton', '.zehnReveal'], togglePage, { placement: 'prepend', activeTooltipText: localTooltipGameCommunity, inactiveTooltipText: localTooltipGameCommunity }); // COMMUNITY
CREATE.createTooltipButton('.-HhHG-lwjG4-', '._6Skb7ujdQCY-.Aq5NYlWgszU- .gEMzlQsynR0-', ['.zehnToggleActivity', '.zehnButton', '.zehnReveal'], togglePage, { placement: 'prepend', activeTooltipText: localTooltipGameActivity, inactiveTooltipText: localTooltipGameActivity }); // STICKY ACTIVITY
CREATE.createTooltipButton('.-HhHG-lwjG4-', '._3VQUewWB8g6Z5qB4C7dGFr.Rt1W3uXgXFk- .gEMzlQsynR0-', ['.zehnToggleActivity', '.zehnButton', '.zehnReveal'], togglePage, { placement: 'prepend', activeTooltipText: localTooltipGameActivity, inactiveTooltipText: localTooltipGameActivity }); // ACTIVITY

/* WRAP NAVIGATION CONTROLS FOR BACKGROUND -------------------------------------------------------------------------- */

CREATE.createContainer('.TeJUR2Ktcfk-', '.TeJUR2Ktcfk->.qMSrq2IijdQ-:nth-child(2)', ['#zehnForwardsWrapper']);
CREATE.createContainer('.TeJUR2Ktcfk-', '.TeJUR2Ktcfk->.qMSrq2IijdQ-', ['#zehnBackwardsWrapper']);

/* MOVE VANILLA BUTTONS INTO NAVBAR ---------------------------------------------------------------------------------- */

MOVE.moveElement('.-HhHG-lwjG4-', '.lTKivHuJlDM-', [
  '.sefPSwJDinI-', // DOWNLOADS
  '.HlivdmRReCw-', // ADD GAME
  '.h6ztqgqtW-M-' // FRIENDS
]);

/* TOGGLE THEATER MODE AKA REMOVE LIBRARY SIDEBAR ------------------------------------------------------------------- */

let localTooltipTheaterModeEnter = await LOCALIZATION.localize(LOCALIZATION_JSON, CURRENT_LANG, "Tooltip_Theater_Mode_Enter");
let localTooltipTheaterModeExit = await LOCALIZATION.localize(LOCALIZATION_JSON, CURRENT_LANG, "Tooltip_Theater_Mode_Exit");
TOGGLE.checkButtonToggle('.-HhHG-lwjG4-', '#zehnToggleTheaterMode', 'zehnTheaterMode');
CREATE.createTooltipButton('.-HhHG-lwjG4-', '.lTKivHuJlDM-.vhl-71y9Fbg-', ['#zehnToggleTheaterMode', '.zehnButton'], (root, target, button) => {
  TOGGLE.addRootClassOnToggle(root, target, button, 'zehnTheaterMode');
}, { activeTooltipText: localTooltipTheaterModeExit, inactiveTooltipText: localTooltipTheaterModeEnter });

/* TOGGLE NAVBAR EXPANSION ------------------------------------------------------------------------------------------ */

let localTooltipNavbarCollapse = await LOCALIZATION.localize(LOCALIZATION_JSON, CURRENT_LANG, "Tooltip_Navbar_Collapse");
let localTooltipNavbarExpand = await LOCALIZATION.localize(LOCALIZATION_JSON, CURRENT_LANG, "Tooltip_Navbar_Expand");
TOGGLE.checkButtonToggle('.-HhHG-lwjG4-', '#zehnToggleExpandedNavbar', 'zehnExpandedNavbar');
CREATE.createTooltipButton('.-HhHG-lwjG4-', '.lTKivHuJlDM-.vhl-71y9Fbg-', ['#zehnToggleExpandedNavbar', '.zehnButton'], (root, target, button) => {
  TOGGLE.addRootClassOnToggle(root, target, button, 'zehnExpandedNavbar');
}, { activeTooltipText: localTooltipNavbarCollapse, inactiveTooltipText: localTooltipNavbarExpand });

/* MOVE LIBRARY SIDEBAR BUTTONS ------------------------------------------------------------------------------------- */

MOVE.moveElement('.-HhHG-lwjG4-', '.jMO7czlJARs-', [
  '.RcfQhG7l5pc-' // SIDEBAR BUTTON CATEGORIES
]);
MOVE.moveElement('.-HhHG-lwjG4-', '.M0pBDlYp5GI-', [
  '._3xhtNXCYjsk-', // SIDEBAR BUTTON LIBRARY
  '._2CEKFex6JMsAse2lqMMjUp', // SIDEBAR BUTTON COLLECTIONS
  '.-yCjeuJalIE- ._7U251swWt7s-' // FILTER CONTROLS
]);

/* CLOSE MILLENNIUM SETTINGS ---------------------------------------------------------------------------------------- */

CREATE.createButton('.-HhHG-lwjG4-', '.MillenniumSettings', ['.title-area-icon', '.closeButton', '.windowControlButton'], (root, target, button) => {
  target.style.display = `none`;
});

FIND.findRootsAndTargets('.-HhHG-lwjG4-', '.MillenniumSettings', (root, millenniumSettings) => {
  const CH = new BroadcastChannel('millennium-settings-sync');

  CH.onmessage = (event) => {
    const { type: TYPE, style: STYLE } = event.data || {};
    if (TYPE !== 'APPLY_STYLE') return;

    Object.assign(millenniumSettings.style, STYLE);
  };
});

/* DISABLE BUTTON IF THERE IS NO LINKS PANEL ------------------------------------------------------------------------ */

TOGGLE.toggleClassWithPresence('.-HhHG-lwjG4-', '._5vCM-W9orgY-', '.pPDrGEY0Zu4-.dK5e9X-GnA8-' , 'zehnWithGameLinks');

/* TOGGLE GAME LINKS ------------------------------------------------------------------------------------------------ */

TOGGLE.checkButtonToggle('._5vCM-W9orgY-', '.zehnToggleGameLinks', 'zehnGameLinksExpanded');

function toggleLinks(root, target, button) {
  TOGGLE.addRootClassOnToggle(root, target, button, 'zehnGameLinksExpanded');
  root.querySelectorAll('.zehnToggleGameLinks').forEach(linkButton => {
    linkButton.classList.toggle('zehnToggled', root.classList.contains('zehnGameLinksExpanded'));
  });
};

let localTooltipGameLinksCollapse = await LOCALIZATION.localize(LOCALIZATION_JSON, CURRENT_LANG, "Tooltip_Game_Links_Collapse");
let localTooltipGameLinksExpand = await LOCALIZATION.localize(LOCALIZATION_JSON, CURRENT_LANG, "Tooltip_Game_Links_Expand");
CREATE.createTooltipButton('._5vCM-W9orgY-', '._6Skb7ujdQCY-.Aq5NYlWgszU- .gEMzlQsynR0-', ['.zehnToggleGameLinks', '.zehnButton', '.zehnReveal'], toggleLinks, { activeTooltipText: localTooltipGameLinksCollapse, inactiveTooltipText: localTooltipGameLinksExpand }); // STICKY PLAYBAR
CREATE.createTooltipButton('._5vCM-W9orgY-', '._3VQUewWB8g6Z5qB4C7dGFr.Rt1W3uXgXFk- .gEMzlQsynR0-', ['.zehnToggleGameLinks', '.zehnButton', '.zehnReveal'], toggleLinks, { activeTooltipText: localTooltipGameLinksCollapse, inactiveTooltipText: localTooltipGameLinksExpand }); // PLAYBAR

/* WRAP LOAD MORE --------------------------------------------------------------------------------------------------- */

CREATE.createTextContainer('._7Ul8rpgfZss-', '.mbkXtfckgi4-', ['.zehnNews']);
CREATE.createTextContainer('._7Ul8rpgfZss-', '.Q-Dm9chvlNI-', ['.zehnLoad']);

/* ADD PLAY ICON INTO CONTAINER ------------------------------------------------------------------------------------- */

CREATE.createIconContainer('.-HhHG-lwjG4-', '.qACQV8L5xV0-', ['.zehnPlayWrapper'], ['.zehnIcon']);

/* WRAP ALL COLLECTIONS HEADER AND LIST ----------------------------------------------------------------------------- */

CREATE.createWrapper('.LmpzkV3uH7w-', '.v-FPNUwrkrc-', ['#zehnCollectionsWrapper']);










/* REVEAL SIDEBAR --------------------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('._74kpZ34FrZw-', [
  '.n7fIWmm1pdM-', // SCROLL UP
  '._3xhtNXCYjsk- .B9s47JCLQwQ-', // LIBRARY
  '._2CEKFex6JMsAse2lqMMjUp .B9s47JCLQwQ-', // COLLECTIONS
  '._7U251swWt7s-' // FILTERS (LINUX, SORT BY, READY TO PLAY)
]);

REVEAL.revealInner('._74kpZ34FrZw-');

/* REVEAL SIDEBAR SHOW ALL ------------------------------------------------------------------------------------------ */

REVEAL.addRevealClass('.jsz9DAW75D8-', [
  '.-zQRKzr7GAY-' // BUTTON
]);

REVEAL.revealSelf('.-zQRKzr7GAY-');

/* REVEAL SIDEBAR GAME LIST ----------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('.ReactVirtualized__Grid__innerScrollContainer', [
  'div[role="gridcell"]' // LIST ENTRY
], [
  'zehnRevealBackgroundOnly',
  'zehnRevealRipple'
]);

REVEAL.revealSelf('.ReactVirtualized__Grid__innerScrollContainer>div[role="gridcell"]');

/* REVEAL PLAYBAR --------------------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('.NSmu54j2n44-', [
  '.KdVXoRuMVqo-.ucMtLnTJ6s4-', // PLAY
  '.HAmKIz4fv-I-.ucMtLnTJ6s4-', // MENU
  '.zehnButton#zehnToggleActivity', // ACTIVITY
  '.zehnButton#zehnToggleCommunity', // COMMUNITY
  '.zehnButton#zehnToggleDetails', // DETAILS
  '._97yCnK7DYb8- ._9bDYflwE-1c-', // SETTINGS
  '._9bDYflwE-1c-.a2fZdFfqFXY-', // CONTROLLER
  '._9bDYflwE-1c-', // INFO / SCROLL UP
  '._5cKft2zKqVk-' // FAVORITE
]);

REVEAL.revealInner('.NSmu54j2n44-');

/* REVEAL SOUNDTRACK ------------------------------------------------------------------------------------------------ */

REVEAL.addRevealClass('.oeghmCoSTd8- ._9YvVz7GHUz0-', [
  '.GfSeFdoQN7U-' // BUTTONS
]);

REVEAL.revealInner('.oeghmCoSTd8- ._9YvVz7GHUz0-');

/* REVEAL URL BAR LIBRARY ------------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('._2qaCGzBcyVI-', [
  '.g3QfAAQoQkU-' // LIBRARY FAKE INPUT WRAPPER
], [
  'zehnRevealBorderOnly'
]);

REVEAL.addRevealClass('._2qaCGzBcyVI-', [
  '.gQ1eYGQmceY-', // BUTTONS
  '.extensions-bar-container .extension-button' // EXTENDIUM
]);

REVEAL.revealInner('._2qaCGzBcyVI-');

/* REVEAL LIBRARY PANELS -------------------------------------------------------------------------------------------- */

REVEAL.addRevealClass('._3lDczhulqraStjCitLYJ1K.v-FPNUwrkrc-', [
  '#zehnCollectionsWrapper' // ALL COLLECTIONS
], [
  'zehnRevealBorderOnly'
]);

REVEAL.revealSelf('#zehnCollectionsWrapper', { maskSize: 300,  requiresContentModePanel: true });

REVEAL.addRevealClass('._3lDczhulqraStjCitLYJ1K.CZvESCz35WQ-', [
  '.eEyAzyXoyfA-' // COLLECTION
], [
  'zehnRevealBorderOnly'
]);

REVEAL.revealSelf('.eEyAzyXoyfA-', { maskSize: 300,  requiresContentModePanel: true });

REVEAL.addRevealClass('._3lDczhulqraStjCitLYJ1K.td8i5i5b0Hw-', [
  '.J0tG1UwH-N8-', // SHOWCASES
  '.txLryFC2Jig-', // WHAT'S NEW
  '.E7wIk29vQGI-', // ADD SHELF
  '.dzZOiDJAYR4-' // DONE
], [
  'zehnRevealBorderOnly'
]);

REVEAL.revealSelf('.J0tG1UwH-N8-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.txLryFC2Jig-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.E7wIk29vQGI-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.dzZOiDJAYR4-', { maskSize: 300,  requiresContentModePanel: true });

REVEAL.addRevealClass('.PROq4LY5wsU-', [
  '.qydqUDB15Ng-:not(.siWAbdBaY88-)' // DOWNLOADS
], [
  'zehnRevealBorderOnly'
]);

REVEAL.revealSelf('.qydqUDB15Ng-:not(.siWAbdBaY88-)', { maskSize: 300,  requiresContentModePanel: true });

REVEAL.addRevealClass('.e7kJUePEtDg-.Rj-AgYx4Awo-', [
  '.e7kJUePEtDg- .LcjeGTqjtIs- .r-tPXWVPjIQ-', // DETAIL
  '.e7kJUePEtDg- .kfyQ13Ys17s- .bahuH5nU7yw-', // SPOTLIGHT (POST GAME)
  '#zehnGameFeatured .pPDrGEY0Zu4-.zt9a8XZk-Pw-', // FEATURED ACTIVITY
  '._4kRDxEI2EMY- ._1Xf7shL-iHY-', // INFO PANEL
  '.pPDrGEY0Zu4-.dK5e9X-GnA8- .EbDIB4Z1fD4-.zWuReAvfrRg-', // GAME LINKS
  '._1JDD6aSSwCc-', // FRAME RATE DATA
  '.TDiW6NuDzJQ-', // NEW DLC
  '.VPekLemH2tw-', // DEMO
  '.uSPWpZWGB-M-', // UPDATE REVEAL
  '.gBdJVA30Ado-', // COMMUNITY CONTENT
  '.zehnNews', // VIEW LATEST NEWS
  '.oFIS05jaupg-.Mxxx6HdqW6Q-.jRZeqtrOngw-', // ADD TO FEED
  '.BGEtRLmyj4E-', // ACTIVITY SECTION
  '.zehnLoad', // LOAD MORE
  '._7Ul8rpgfZss-._2dnxv1f3olKbOSmfSFezvJ', // OFFLINE MODE
  '._7Ul8rpgfZss-._1TGl52GwsFQg3CXUYvThP-', // NON STEAM GAME
  '.htWNfomNmC8-', // NO ACTIVITY
  '._5atyWeN2Qw4-', // LOADING
  '.zt9a8XZk-Pw- .QSzEGEIcc1s-', // EMD OF FEED
  '.Tiqk0vlNIMw-' // NO CONTENT
], [
  'zehnRevealBorderOnly'
]);

REVEAL.revealSelf('.e7kJUePEtDg- .LcjeGTqjtIs- .r-tPXWVPjIQ-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.e7kJUePEtDg- .kfyQ13Ys17s- .bahuH5nU7yw-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('#zehnGameFeatured .pPDrGEY0Zu4-.zt9a8XZk-Pw-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('._4kRDxEI2EMY- ._1Xf7shL-iHY-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.pPDrGEY0Zu4-.dK5e9X-GnA8- .EbDIB4Z1fD4-.zWuReAvfrRg-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('._1JDD6aSSwCc-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.TDiW6NuDzJQ-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.VPekLemH2tw-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.uSPWpZWGB-M-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.gBdJVA30Ado-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.zehnNews', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.oFIS05jaupg-.Mxxx6HdqW6Q-.jRZeqtrOngw-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.BGEtRLmyj4E-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.zehnLoad', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('._7Ul8rpgfZss-._2dnxv1f3olKbOSmfSFezvJ', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('._7Ul8rpgfZss-._1TGl52GwsFQg3CXUYvThP-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.htWNfomNmC8-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('._5atyWeN2Qw4-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.zt9a8XZk-Pw- .QSzEGEIcc1s-', { maskSize: 300,  requiresContentModePanel: true });
REVEAL.revealSelf('.Tiqk0vlNIMw-', { maskSize: 300,  requiresContentModePanel: true });










/* WAIFU DESU ------------------------------------------------------------------------------------------------------- */

WAIFU.findWaifu('.sLdtmSh8EWA-');










/* SUPER SECRET DO NOT LOOK ----------------------------------------------------------------------------------------- */

SECRET.discover('.WNvEFTxTLLs-');