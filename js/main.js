// Boot: load content, register screens, start the router
import { CONTENT } from './content.js';
import { state, completeStop, setTagName, reset } from './state.js';
import { route, start, go } from './router.js';

import splash from './screens/splash.js';
import home from './screens/home.js';
import persona from './screens/persona.js';
import map from './screens/map.js';
import stopGo from './screens/stopGo.js';
import stopAr from './screens/stopAr.js';
import making from './screens/making.js';
import makingTag from './screens/makingTag.js';
import recap from './screens/recap.js';
import after from './screens/after.js';

route('/', splash);
route('/home', home);
route('/persona', persona);
route('/map', map);
route('/stop/:id/go', stopGo);
route('/stop/:id/ar', stopAr);
route('/making', making);
route('/making/tag', makingTag);
route('/recap', recap);
route('/after', after);

start(document.getElementById('app'), {
  content: CONTENT, state, go, completeStop, setTagName, reset
});
