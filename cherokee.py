# -*- coding: utf-8 -*-
#!/usr/bin/env python
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.
#

from allCherokeeFonts import all_cherokee_unicode_fonts

import base

import transliterate
import transrule_chr

import json
import logging
import os
import urllib


Language = 'Cherokee'
Language_native = 'ᏣᎳᎩ'
LanguageTag = 'chr'
LanguageCode = 'chr'

# Handling Cherokee and other language codes for testing font and conversions.

encoding_font_list = [
    {
      'font_path': '/fonts/Cherokee/CherokeeOLD.ttf',
      'font_name': 'Cherokee_Old',
      'display_name': 'Cherokee Old',
    },
]

unicode_font_list = [
    {'family': 'NotoSansCherokeePlus',
     'longName': 'Noto Sans Cherokee Plus Numeral PUA',
     'source': '/fonts/Cherokee/NotoSansCherokeePlus.ttf'
    },
    {'family': 'NotoSansCherokee',
     'longName': 'Noto Sans Cherokee',
     'source': '/fonts/Cherokee/NotoSansCherokee-Regular.ttf'
    },
]

for f in all_cherokee_unicode_fonts:
    unicode_font_list.append(f)



class langInfo:
  def __init__(self):
    self.LanguageCode = 'chr'
    self.Language = 'Cherokee'
    self.Language_native = 'ᏣᎳᎩ'
    self.unicodeChars = [chr(x) for x in range(0x13a0, 0x13fd)]
    self.unicodeChars.extend([chr(x) for x in range(0xab70, 0xabbf)])
    self.unicode_font_list = unicode_font_list
    self.encoding_font_list = encoding_font_list

    self.unicodeCombiningChars = []
    self.diacritic_list = []
    # lower case only
    self.fillChars = self.unicodeChars

    self.allFonts = True

    self.kb_list = [
      {'shortName':  'chr_phone',
       'fontFamily': 'NotoSansCherokeePlus',
       'longName': 'Cherokee Phonetic',
       'instructions':
       'New: How to type PUA numerals: 0-9, ]0-]9 /0-/9 p0-p6'
       },
      {'shortName':  'chr',
       'longName': 'Cherokee',
       'fontFamily': 'NotoSansCherokeePlus',
       },
    ]
    self.lang_list = ['chr']
    self.links = [
        {'linkText': 'Keyboard',
         'ref': '/langbase/chr/'
         },
        {'linkText': 'Phonetic table',
         'ref': '/' + LanguageCode + '/phonetickb/'
         },
        {'linkText': 'Converter',
         'ref': '/convert/' + LanguageCode
         },
        {'linkText': 'Font conversion summary',
         'ref': '/encodingRules/' + LanguageCode
         },
        {'linkText': 'Convert to Latin',
         'ref': '/chr/convertToLatin/'
         },
        {'linkText': 'Resources',
         'ref': '/downloads/' + LanguageCode
         },
        {'linkText': 'Unicode Cherokee',
         'ref': 'http://unicode.org/charts/PDF/U13A0.pdf'
         },
        {'linkText': 'Unicode Supplement',
         'ref': 'http://unicode.org/charts/PDF/UAB70.pdf'
         },
        {'linkText': "How to count in Cherokee",
         'ref': 'https://www.languagesandnumbers.com/how-to-count-in-cherokee/en/chr/#numbers-in-full'
         },
        {'linkText': 'Calendar',
         'ref': '/chr/calendar/'
         },
        {'linkText': 'Word search',
         'ref': '/wordsearch/' + LanguageCode + '/'
         },
    ]


    self.text_functions = 'js/chr.js'

    self.dictionaryLang1 = self.LanguageCode
    self.dictionaryLang2 = 'en'
    self.kb1 = ''
    self.kb2 = ''

    self.dictionaryNData = [
      {'langName': self.Language, 'langNative': '',
       'languageCode': self.LanguageCode,
       'kbShortName': 'chr_phone', 'kbLongName': 'Cherokee Phonetic',
       'font': {'family': self.unicode_font_list[0]['family'],
                'longName': self.unicode_font_list[0]['longName'],
                'source': self.unicode_font_list[0]['source'],
                },
       'direction': 'ltr',
       },
      {'langName': 'English', 'langNative': 'English',
       'languageCode': 'en',
       'kbShortName': 'en', 'kbLongName': 'English',
       'font': {'family': 'Latin',
                'longName': 'Noto Sans',
                'source': '/fonts/NotoSans-Regular.ttf'
                },
       'direction': 'ltr',
       'helptext': 'Instructions',
       },
    ]
    self.weekDays = [
      "ᏍᎬ",
      "ᏅᎯ",
      "ᏔᎵ",
      "ᏦᎢ",
      "ᏅᎩ",
      "ᏧᎾ",
      "ᏕᎾ",
    ]
    self.months = [
      "ᎤᏃᎸᏔᏅ",
      "ᎧᎦᎵ",
      "ᎠᏅᏱ",
      "ᎧᏬᏂ",
      "ᎠᏂᏍᎬᏘ",
      "ᏕᎭᎷᏱ",
      "ᎫᏰᏉᏂ",
      "ᎦᎶᏂ",
      "ᏚᎵᏍᏗ",
      "ᏚᏂᏅᏗ",
      "ᏅᏓᏕᏆ",
      "ᎥᏍᎩᏱ",
    ]

langInstance = langInfo()

