// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS-IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

// Implements Eastern Pwo keyboard based on Leke script PUA font
// TODO: Provisional use of Unicode U+11b90... for pre-Unicode Leke font

var KJP_LEKE_PLONE_2_LAYOUT = {
  'id': 'kjp_leke_plone_2',
  'title': "Eastern Pwo Leke Plone 2",
  'mappings': {
    '': {
      '': '`{{\uD806\uDFB1}}{{\uD806\uDFB2}}{{\uD806\uDFB3}}{{\uD806\uDFB4}}{{\uD806\uDFB5}}{{\uD806\uDFB6}}{{\uD806\uDFB7}}{{\uD806\uDFB8}}{{\uD806\uDFB9}}{{\uD806\uDFB0}}-=' +
          '{{\uD806\udf98}}{{\uD806\udf86}}{{\uD806\udf85}}{{\uD806\udf83}}{{\uD806\udf96}}{{\uD806\udf8A}}' +
            '{{\uD806\udf80}}{{\uD806\udf91}}{{\uD806\udf90}}{{\uD806\udf92}}{{}}{{\uD806\udfba}}\\' +
          '{{\uD806\udfA4}}{{\uD806\udfA1}}{{\uD806\udfA0}}{{\uD806\udfA8}}{{\uD806\udf9C}}{{\uD806\udf9E}}' +
            '{{\uD806\udfAD}}{{\uD806\udfA2}}{{\uD806\udf9F}}-\u201c' +
          '{{\uD806\udf8B}}{{\uD806\udf87}}{{\uD806\udf8E}}{{\uD806\udf8F}}{{\uD806\udf97}}{{\uD806\udf88}}{{\uD806\udf8C}}-=/'
    },
    's, sc': {
      '': '~!@#$%^&*()\u00D7+' +
          '{{⸰⸰⸰}}{{\uD806\udf93}}{{\uD806\udf89}}{{\uD806\udf84}}{{\uD806\udf81}}{{\uD806\udf8D}}{{\uD806\udf82}}' +
            '{{\uD806\udf94}}{{\uD806\udf95}}{{\uD806\udfAE}}{}|' +
          '{{\uD806\udfA9}}{{\uD806\udfAA}}{{\uD806\udfAB}}{{\uD806\udfA7}}{{\uD806\udfA6}}{{\uD806\udf9D}}' +
            '{{\uD806\udfAC}}{{\uD806\udfA3}}{{\uD806\udfA5}}=\u201d' +
          '{{S||\uD806\udfA3 \uD806\udf9E||\uD806\udfA3\uD806\udf9E}}{{S||\uD806\udfA9  \uD806\udf9e||\uD806\udfA9\uD806\udf9e}}' +
            '{{}}{{}}{{}}{{}}{{}},.?'
    },
    'c': {
      '': '`1234567890-=' +
          'qwertyuiop[]\\' +
          'asdfghjkl;\'' +
          'zxcvbnm,./'
    },    'l,cl': {
      '': '`1234567890-=' +
          'QWERTYUIOP[]\\' +
          'ASDFGHJKL;\'' +
          'ZXCVBNM,./'
    },
    'sl,scl': {
      '': '~!@#$%^&*()_+' +
          'qwertyuiop{}|' +
          'asdfghjkl:"' +
          'zxcvbnm<>?'
    }
  },
  'transform' : {
    // NEW 13-Aug-2018.
    // Reorder e-vowel + medial ra after consonant.
    '\u200c([\u1031\u1084])\u103c': '\u200c\u103c$1',
    '\u200c\u103c([\u1031\u1084])\u001d?([\u1000-\u102a\u103f\u104e])': '$2\u103c$1',

    // Reorder medial ra after consonant.
    '\u103c([\u1000-\u102a\u103f\u104e])': '$1\u103c',

    // Reorder vowel E after consonant
    '\u200c\u1031([\u1000-\u102a\u103f\u104e])': '$1\u1031',

    // Keep E after medials
    '([\u103c-\u103e]*([\u1031\u1084]))\u001d\u103b': '\u103b$1$2',
    '([\u103b]*)([\u103d-\u103e]*)\u1031\u001d\u103c': '$1\u103c$2\u1031',
    '([\u103b\u103c]*)([\u103e]*)\u1031\u001d\u103d': '$1\u103d$2\u1031',
    '([\u103b-\u103d]*)\u1031\u001d\u103e': '$1\u103e\u1031',

    // Reorder medials without E vowel
    '([\u103c-\u103e]+)\u001d?\u103b': '\u103b$1',
    '([\u103b]*)([\u103d-\u103e]+)\u001d?\u103c': '$1\u103c$2',
    '([\u103b\u103c]*)([\u103e]+)\u001d?\u103d': '$1\u103d$2',

    // Move E after kinzi in steps.
    '\u1004\u1031\u001d\u103a': '\u1004\u103a\u1031',
    '\u1004\u103a\u1031\u001d\u1039': '\u1004\u103a\u1039\u1031',
    '\u1004\u103a\u1039\u1031\u001d([\u1000-\u102a\u103f\u104e])':
    '\u1004\u103a\u1039$1\u1031',

    // Move E after subscripted consonant in two steps.
    '([\u1000-\u102a\u103f\u104e])\u1031\u001d\u1039': '$1\u1039\u1031',
    '\u1039\u1031\u001d([\u1000-\u1019\u101c\u101e\u1020\u1021])' :
    '\u1039$1\u1031',

    // Move vowel anusvara relative to vowel signs
    '\u1036([\u102d|\u102e\u1030|\u102f|\u1030])': '$1\u1036',

    // Move vowel anusvara relative to medials signs
    '\u1036([\u103b|\u103c\u103d|\u103e])': '$1\u1036'
  }
};

// Load the layout and inform the keyboard to switch layout if necessary.
google.elements.keyboard.loadme(KJP_LEKE_PLONE_2_LAYOUT);
kjp_leke_plone_2 = KJP_LEKE_PLONE_2_LAYOUT;