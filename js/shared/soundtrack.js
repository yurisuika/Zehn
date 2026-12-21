import { FIND, STORE, TOGGLE, CREATE, MOVE } from '../lib/util.js';

/* CREATE MISSING SLIDER HANDLE (SUCH AS SOUNDTRACK) ---------------------------------------------------------------- */

FIND.findRootsAndTargets('.lOrYsgAQ7xY-.SliderControlPanelGroup', '.HsioiS8tolM-.SliderControl', (root, target) => {
  if (!target.querySelector("._0-HS3A7ajm4-.SliderHandleContainer")) {
    const CONTAINER = document.createElement('div');
    const HANDLE = document.createElement('div');

    CONTAINER.classList.add("_0-HS3A7ajm4-", "SliderHandleContainer");
    HANDLE.classList.add("_1MCEBwX9aDk-", "SliderHandle");

    CONTAINER.appendChild(HANDLE);
    target.appendChild(CONTAINER);
  }
});