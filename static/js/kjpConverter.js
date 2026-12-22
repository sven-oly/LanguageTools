// Convert from old font-encoding of text to Unicode forms:
const langConverter = new langConverterClass('kjp', 'Eastern Pwo');

// The second column is not correct for Zawgyi-Tai.
langConverter.one2oneMap = private_use_map_combined = {
    '\u0030': ['\uD806\uDFb0'],
    '\u0031': ['\uD806\uDFb1', '\u0031', '\u0031'],
    '\u0032': ['\uD806\uDFb2', '\u0032', '\u0032'],
    '\u0033': ['\uD806\uDFb3', '\u0033', '\u0033'],
    '\u0034': ['\uD806\uDFb4', '\u0034', '\u0034'],
    '\u0035': ['\uD806\uDFb5', '\u0035', '\u0035'],
    '\u0036': ['\uD806\uDFb6', '\u0036', '\u0036'],
    '\u0037': ['\uD806\uDFb7', '\u0037', '\u0037'],
    '\u0038': ['\uD806\uDFb8', '\u0038', '\u0038'],
    '\u0039': ['\uD806\uDFb9', '\u0039', '\u0039'],
    '\u003a': [':', '\u003a', 'း'],
    '\u003b': [';', '\u003b', '\u1088'],

    '\u0041': ['\uD806\uDF95', '\u0041', 'ဢ'],
    '\u0042': ['{{??}}', '\u0042', 'ၿ'],
    '\u0043': ['(', '\u0043', '\u103c'],
    '\u0044': ['\uD806\uDFac', '\u0044', 'ၻ'],
    '\u0045': [`\uD806\uDFa1`, '\u0045', 'ႄ'],
    '\u0046': ['\uD806\uDFa7', '\u0046', 'ႂ်'],
    '\u0047': ['\uD806\uDFa6', '\u0047', 'ၷ'],
    '\u0048': ['\uD806\uDF9d', '\u0048', 'ႁႂ်'],
    '\u0049': ['{{??}}', '\u0049', 'ီ'],
    '\u004a': ['\uD806\uDFa5', '\u004a', 'ၹ'],
    '\u004b': ['\uD806\uDF94', '\u004b', 'ျွ'],
    '\u004c': ['\uD806\uDFaa', '\u004c', 'ျ'],
    '\u004d': ['\uD806\uDF8d', '\u004d', 'ံ'],
    '\u004e': ['{{??}}', '\u004e', 'ႁွ'],
    '\u004f': ['\uD806\uDFab', '\u004f', 'ႊ'],

    '\u0050': ['\uD806\uDF93', '\u0050', 'ၾ'],
    '\u0051': ['\uD806\uDF86', '{{??}}', 'ႅ'],
    '\u0052': ['\uD806\uDF8e', '\u0052', 'ရ'],
    '\u0053': ['\uD806\uDF85', '\u0053', 'ႀ'],
    '\u0054': ['\uD806\uDFae', '\u0054', 'ရ'],
    '\u0055': ['\uD806\uDF82', '\u0055', 'ူ'],
    '\u0056': [')', '\u0056', 'ူ'],
    '\u0057': ['\uD806\uDF9f', '\u0057', 'ျ'],
    '\u0058': ['\uD806\uDFb0', '\u0058', 'ြ'],
    '\u0059': ['\uD806\uDFba', '\u0059', 'ၺ'],
    '\u005a': ['\uD806\uDFa9', '\u005a', 'ွ'],

    '\u0061': ['\uD806\uDFa4', '\u0061', 'ၢ'],
    '\u0062': ['\uD806\uDF97', '\u0062', 'ပ'],
    '\u0063': ['\uD806\uDFa3', '\u0063', 'င'],
    '\u0064': ['\uD806\uDF98', '\u0064', 'တ'],
    '\u0065': ['\uD806\uDFa0', '\u0065', 'ေ'],
    '\u0066': ['\uD806\uDFa8', '\u0066', 'ႂ'],
    '\u0067': ['\uD806\uDF9c', '\u0067', 'ၵ'],
    '\u0068': ['\uD806\uDF9e', '\u0068', 'ႁ'],
    '\u0069': ['\uD806\uDF91', '\u0069', 'ိ'],
    '\u006a': ['\uD806\uDF83', '\u006a', 'ၸ'],
    '\u006b': ['\uD806\uDF81', '\u006b', 'ၶ'],
    '\u006c': ['\uD806\uDF8f', '\u006c', 'လ'],
    '\u006d': ['\uD806\uDF8c', '\u006d', 'မ'],
    '\u006e': ['\uD806\uDF88', '\u006e', 'ၼ'],
    '\u006f': ['\uD806\uDF90', '\u006f', 'ႆ'],

    '\u0070': ['\uD806\uDF92', '\u0070', 'ၽ'],
    '\u0071': ['\uD806\uDF86', '\u0071', 'ဵ'],
    '\u0072': ['\uD806\uDF84', '\u0072', '်'],
    '\u0073': ['\uD806\uDF89', '\u0073', 'သ'],
    '\u0074': ['\uD806\uDFad', '\u0074', 'ထ'],
    '\u0075': ['\uD806\uDF80', '\u0075', 'ု'],
    '\u0076': ['\uD806\uDFa2'],
    '\u0077': ['\uD806\uDF96'],
    '\u0078': ['\uD806\uDF87'],
    '\u0079': ['\uD806\uDF8a'],
    '\u007a': ['\uD806\uDF8b'],

    '\u00e6': ['\u2E30\u2E30\u2E30'],

}

langConverter.one2oneMap = langConverter.dictionaryToMap(private_use_map_combined);

langConverter.transformRules = [

];

// Font encoding information.
// Map by font name, index in lookup table, output encoding, output script.
langConverter.encoding_data = {
    'Plone Ware Shar Mla-1MxL': {index:0, outputEncoding:'Unicode', outputScript:'Leke'},
};

const map_translit_output = [];
const translit_source = '';

const map_translit_sources = [
];

