import _diacriticsMap from 'diacritics-map';
import _escapeCharacterClass from './escape-character-class.js';
import _normalizeAndReplaceDiacritics from './normalize-and-replace-diacritics.js';

export default new RegExp(`[${_escapeCharacterClass(Object.keys(_diacriticsMap).filter(diacritic => {
    const normalizedAndReplaced = _normalizeAndReplaceDiacritics(diacritic);

    return normalizedAndReplaced !== _diacriticsMap[diacritic] && [
        ...normalizedAndReplaced
    ].some(character => character.codePointAt(0) > 0x7F);
}).join(''))}]`, 'gv');
