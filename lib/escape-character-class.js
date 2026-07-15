export default string => string.replace(/[!#$%&\(\)*+,\-.\/:;<=>?@\[\\\]^`\{\|\}~]/gv, '\\$&');
