import './style.css';

import { $ } from './lib/dom.js';
import { mountLookup } from './levels/lookup.js';
import { mountPorts } from './levels/ports.js';
import { mountFlood } from './levels/flood.js';
import { mountMyths } from './levels/myths.js';
import { mountVpn } from './levels/vpn.js';

mountLookup($('#toy-lookup'));
mountPorts($('#toy-ports'));
mountFlood($('#toy-flood'));
mountMyths($('#toy-myths'));
mountVpn($('#toy-vpn'));
