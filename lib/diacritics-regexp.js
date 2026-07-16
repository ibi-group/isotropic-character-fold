import _diacriticsMap from 'diacritics-map';
import _escapeCharacterClass from './escape-character-class.js';

export default new RegExp(`[\\p{Nonspacing_Mark}${_escapeCharacterClass(Object.keys(_diacriticsMap).join(''))}]`, 'gv');
