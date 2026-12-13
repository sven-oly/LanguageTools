# -*- coding: utf-8 -*-
# !/usr/bin/env python

#import games


# Reference to Chicken Scratch fong:
#  https://www.fontspace.com/plone-ware-shar-mla-font-f21708

class langInfo:
    def __init__(self):
        self.LanguageCode = 'kjp'
        self.Language = 'Eastern Pwo / Phlou'
        self.Language_native = 'ဖၠုံ, ဖၠုံယှိုဝ်'
        self.script_code = 'Leke',
        self.test_data = u''

        self.insert_text = ''
        self.diacritic_list = []
        self.base_consonant = ' '
        self.baseHexUTF16 = ''
        self.lang_list = ['kjp']
        self.kb_list = [
            {'shortName': 'kjp_leke_pua',
             'fontFamily': 'Leke-UniRef',
             'longName': 'Eastern Pwo Leke (PUA)',
             'instructions':
                 'Private Use Area: pre-Unicode'
             },
            {'shortName': 'kjp_plone_ware',
             'fontFamily': 'PloneWareSharMla-1MxL',
             'longName': 'Plone Ware Shar Mla',
             'instructions':
                 'ASCII encoding: pre-Unicode. Designed by Chicken Scratch Script',
             },
        ]
        self.text_functions = ''
        self.links = [
            {
                'linkText': 'Resources',
                'ref': '/downloads/' + self.LanguageCode
             },
            {'linkText': 'Keyboard conversions',
             'ref': '/kbtransforms/%s' % self.LanguageCode,
             },
            {
                'linkText': 'Wikipedia page',
                'ref': 'https://en.wikipedia.org/wiki/Eastern_Pwo_language',
             },
            {
                'linkText': 'Leke script',
                'ref': 'https://en.wikipedia.org/wiki/Leke_script',
            },
            {
                'linkText': 'Leke Unicode proposal',
                'ref': 'https://www.unicode.org/wg2/docs/n4438.pdf',
            },
        ]
        self.text_file_list = []
        self.unicode_font_list = [
            {
                'family': 'Leke-UniRef',
                'longName': 'Leke UniRef2P7',
                'source': '/fonts/eastern_pwo/LEKE-UniRef2P7.ttf',
           },
            {
                'family': 'PloneWareSharMla',
                'longName': 'Plone Ware Shar Mla',
                'source': '/fonts/eastern_pwo/PloneWareSharMla-1Mxl.ttf',
            },
        ]

        self.encoding_font_list =[
            {
                'font_path': '/fonts/eastern_pwo/LEKE-UniRef2P7.ttf',
                'font_name': 'Leke-UniRef',
                'display_name': 'Leke UniRef2P7',
            },
            {
                'font_path': '/fonts/eastern_pwo/PloneWareSharMla-1Mxl.ttf',
                'font_name': 'PloneWareSharMla-1MxL',
                'display_name': 'Plone Ware Shar Mla',
                'source': 'link: https://www.fontspace.com/plone-ware-shar-mla-font-f21708',
            }
        ]
        self.unicode_database = ''
        self.test_chars = ''
        self.baseChars = []
        self.default_base_consonant = '\ue000'
        self.encodedRanges = [('\ue000', '\ue055'), ('\u011b800', '\u0011bba')]
        self.unicodeRanges = [['\ue000', '\ue055'], ['\u011b800', '\u0011bba']]  # Not Unicode
        self.text_file_list = []
        self.fillChars = []
        self.unicodeCombiningChars = self.diacritic_list
        
        self.convert_word_tool = None
        self.conversionLanguage = ''  # For printing in converter page
        self.encoding_chars = ''

        self.resource_list = [
            ]
        self.text_file_list = self.resource_list

        self.preconverted_data = None
        self.good_results = None
        self.converters = None
        self.encodingList = None
        self.text_direction = 'ltr'


langInstance = langInfo()
