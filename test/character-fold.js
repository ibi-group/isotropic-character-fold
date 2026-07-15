import _chai from 'isotropic-dev-dependencies/lib/chai.js';
import _characterFold from '../lib/character-fold.js';
import _test from 'node:test';

_test.describe('characterFold', () => {
    _test.it('should be a function', () => {
        _chai.expect(_characterFold).to.be.a('function');
    });

    _test.it('should replace special characters', () => {
        _chai.expect(_characterFold('ŧęṧᵵṨⓣȑïȵɠ')).to.equal('testString');
    });

    _test.it('should replace combining characters', () => {
        _chai.expect(_characterFold('t̴̷̴͉̝͓̯̳̙̜̙̥̪͎̺͇̉̔ͩ̂̌͗ͥ̚͜ȩ̢̭̜̖͚̻̹̗̭̪̹̮̙̺͇͙̿́̉̿̃͑̀͊ͦ̿̕ͅş̵̧̣̻͉͚̪͖̪̩̰̟̗͓̜͈̲̘͙̏͂͂̑̄͘͝ͅt̷̨̠͓̗͙͙̼̯̗̲̼̯̳̞̺̝͓̺͑̌ͩͯ̅̇͋͒̊̌́́̃̓Sͨ̿ͣ̈͏̡̬͖̣̹̹̩̙͖̮̭̪̻̹ţ̸̫̟̫̭̮̼͇̳̠͇̘̲͕͑̀ͪ͋ͦͦͣ̄̋̕͡r̈́ͮͧ̒̑̔ͫ̑͗̾͒̋̉̐ͤ̚͏̻̘̱į̭̝͇̯̭̗̻̘̼̯̻̓̅͐ͮ̅͆͒̌ͬ̊̊̉ͦ̌ͯ̋̆̃̓͢n̵̛͇̙̱̱̜̦̗̬̝̼̩̯̳̫͖̰̱̊ͦͭ̀̔ͧ̏͑̑͑̇͑̔̾̈͗̔͡g̷̐̒ͯ͌̇ͩ̎͜͏̘̻̫̼̳̤̲̠̝̮̦̦̦͕͎͙̜')).to.equal('testString');
    });

    _test.it('should fold characters that NFKC decomposes into trailing modifiers', () => {
        _chai.expect(_characterFold('Ŀŀŉẚ⁻₋')).to.equal('Llna--');
    });

    _test.it('should fold long s with dot above to s', () => {
        _chai.expect(_characterFold('ẛ')).to.equal('s');
    });
});
