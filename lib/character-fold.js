import _diacriticsMap from 'diacritics-map';
import _nonnormalizedDiacriticsRegexp from './nonnormalized-diacritics-regexp.js';
import _normalizeAndReplaceDiacritics from './normalize-and-replace-diacritics.js';

export default string => _normalizeAndReplaceDiacritics(string.replace(_nonnormalizedDiacriticsRegexp, match => _diacriticsMap[match]));
