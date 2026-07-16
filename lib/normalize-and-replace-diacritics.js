import _diacriticsMap from 'diacritics-map';
import _diacriticsRegexp from './diacritics-regexp.js';

export default string => string.normalize('NFKC').replace(_diacriticsRegexp, match => _diacriticsMap[match] || '');
