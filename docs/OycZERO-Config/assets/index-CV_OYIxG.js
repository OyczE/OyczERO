var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t={schema:1,options:{console_login:{type:`choice`,choices:[`password_required`,`automatic`],default:`password_required`,scope:`persistent`},ssh_autostart:{type:`boolean`,default:!0,scope:`persistent`},adb_autostart:{type:`boolean`,default:!0,scope:`persistent`},status_bar:{type:`boolean`,default:!0,scope:`persistent`},startup_app:{type:`dynamic_choice`,default:`shell`,scope:`persistent`},wifi_at_boot:{type:`boolean`,default:!0,scope:`persistent`},network_mode:{type:`choice`,choices:[`lan_preferred`,`parallel`],default:`lan_preferred`,scope:`persistent`},usb_role:{type:`choice`,choices:[`auto`,`host`,`adb`],default:`auto`,scope:`persistent`},ext_5v:{type:`boolean`,default:!1,scope:`persistent`},grove_5v:{type:`boolean`,default:!1,scope:`persistent`},hdmi_mode:{type:`choice`,choices:[`off`,`mirror`,`terminal`],default:`off`,scope:`persistent`},hdmi_resolution:{type:`choice`,choices:[`auto`,`1280x720`,`1920x1080`],default:`auto`,scope:`persistent`},hdmi_font_size:{type:`choice`,choices:[16,24,32],default:32,scope:`persistent`}}};function n(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function r(e,t){let n=Object.keys(e).sort();return n.length===t.length&&n.every((e,n)=>e===[...t].sort()[n])}function i(e){return typeof e==`string`&&e.length>0&&e===e.trim()}function a(e,t){return typeof e==typeof t&&e===t}function o(e){if(!n(e)||e.scope!==`persistent`)throw Error(`Invalid OycZERO settings contract.`);if(e.type===`boolean`){if(!r(e,[`type`,`default`,`scope`])||typeof e.default!=`boolean`)throw Error(`Invalid OycZERO settings contract.`);return}if(e.type===`dynamic_choice`){if(!r(e,[`type`,`default`,`scope`])||!i(e.default))throw Error(`Invalid OycZERO settings contract.`);return}if(e.type!==`choice`||!r(e,[`type`,`choices`,`default`,`scope`])||!Array.isArray(e.choices)||e.choices.length===0)throw Error(`Invalid OycZERO settings contract.`);let t=e.choices,o=typeof t[0];if(!t.every(e=>(typeof e==`string`||Number.isInteger(e))&&typeof e===o))throw Error(`Invalid OycZERO settings contract.`);let s=t.map(e=>`${typeof e}:${String(e)}`);if(new Set(s).size!==t.length||!t.some(t=>a(e.default,t)))throw Error(`Invalid OycZERO settings contract.`)}function s(e){if(!n(e)||!r(e,[`schema`,`options`])||e.schema!==1||!n(e.options)||Object.keys(e.options).length===0)throw Error(`Invalid OycZERO settings contract.`);Object.values(e.options).forEach(o)}s(t);var c=t,l=Object.freeze(Object.keys(c.options));Object.freeze(Object.fromEntries(l.map(e=>[e,c.options[e].default])));function u(e,t){let n=c.options[e];if(n===void 0)throw Error(`Unknown OycZERO setting: ${e}.`);if(!(n.type===`boolean`&&typeof t==`boolean`||n.type===`dynamic_choice`&&i(t)||n.type===`choice`&&n.choices.some(e=>a(t,e))))throw Error(`Invalid OycZERO setting: ${e}.`);return t}var d=/^[a-z0-9][a-z0-9+._-]{0,63}$/,ee=/^[a-z_][a-z0-9_-]{0,31}$/,te=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,ne=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/,re=/^[0-9a-f]{64}$/,ie=/^[0-9a-fA-F]{64}$/,ae=new Set([`root`,`pi`,`daemon`,`nobody`]),oe=new Set([`password`,`passphrase`,`private_key`,`psk`,`ssh_private_key`,`wifi_password`,`wifi_psk`]),se=new TextEncoder;function f(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function p(e){return Array.isArray(e)?e.some(p):f(e)?Object.entries(e).some(([e,t])=>oe.has(e.toLowerCase())||p(t)):!1}function m(e,t){let n=new Set(t);return Object.keys(e).every(e=>n.has(e))&&t.every(t=>t in e)}function ce(e){let t=e.profile_id,n=e.created_at_utc;if(typeof t!=`string`||!te.test(t)||typeof n!=`string`||!ne.test(n)||Number.isNaN(Date.parse(n)))throw Error(`Invalid provisioning profile identity.`);let r=e.source;if(!f(r)||!m(r,[`release`,`image_sha256`])||typeof r.release!=`string`||!/^v\d{4}$/.test(r.release)||typeof r.image_sha256!=`string`||!re.test(r.image_sha256))throw Error(`Invalid source image identity.`);let i=e.target;if(!f(i)||!m(i,[`card_size_gib`,`data_policy`])||!Number.isInteger(i.card_size_gib)||i.card_size_gib<8||i.card_size_gib>2048)throw Error(`Card size must be between 8 and 2048 GiB.`);if(i.data_policy!==`remaining`)throw Error(`Unsupported DATA allocation policy.`);return{profile_id:t,created_at_utc:n,source:{release:r.release,image_sha256:r.image_sha256},target:{card_size_gib:i.card_size_gib,data_policy:`remaining`}}}function le(e){if(!Array.isArray(e)||e.length>64||e.some(e=>typeof e!=`string`||!d.test(e)))throw Error(`Invalid package identifier.`);return e}function ue(e,t){if(typeof e!=`string`)throw Error(`Use ${t} of 1 to 100 bytes without line breaks.`);let n=se.encode(e).length;if(n<1||n>100||/[\r\n\0]/.test(e))throw Error(`Use ${t} of 1 to 100 bytes without line breaks.`);return e}function de(e){if(p(e))throw Error(`Provisioning profiles cannot contain secrets.`);if(!m(e,[`schema`,`profile_id`,`created_at_utc`,`source`,`target`,`packages`,`autostart`]))throw Error(`Invalid provisioning profile fields.`);let t=ce(e),n=[...new Set(le(e.packages))].sort(),r=e.autostart;if(r!==null&&(typeof r!=`string`||!n.includes(r)))throw Error(`Autostart must name a selected package.`);return{schema:1,...t,packages:n,autostart:r}}function h(e){if(!m(e,[`schema`,`profile_id`,`created_at_utc`,`source`,`target`,`packages`,`autostart`,`credentials`,`wifi`,`installer`]))throw Error(`Invalid provisioning profile fields.`);let t=ce(e),n=le(e.packages),r=[...new Set(n)].sort();if(n.length!==r.length||n.some((e,t)=>e!==r[t]))throw Error(`Provisioning packages must be sorted and unique.`);let i=e.autostart;if(typeof i!=`string`||i!==`shell`&&!n.includes(i))throw Error(`Autostart must be Shell or a selected package.`);let a=e.credentials;if(!f(a)||!m(a,[`owner_password`,`extra_user`]))throw Error(`Invalid provisioning credentials.`);let o=ue(a.owner_password,`an owner password`),s=a.extra_user,c=null;if(s!==null){if(!f(s)||!m(s,[`username`,`password`])||typeof s.username!=`string`||!ee.test(s.username)||ae.has(s.username))throw Error(`Invalid additional username.`);c={username:s.username,password:ue(s.password,`an additional-user password`)}}let l=e.wifi,u=null;if(l!==null){if(!f(l)||!m(l,[`ssid`,`hidden`,`security`,`passphrase`])||typeof l.ssid!=`string`||typeof l.hidden!=`boolean`||l.security!==`psk`||typeof l.passphrase!=`string`)throw Error(`Invalid Wi-Fi profile.`);let e=se.encode(l.ssid).length;if(e<1||e>32)throw Error(`Network name must be 1 to 32 bytes.`);if(/[\r\n\0]/.test(l.ssid))throw Error(`Network name must not contain NUL or line breaks.`);let t=l.passphrase;if(!ie.test(t)&&(!(t.length>=8&&t.length<=63)||[...t].some(e=>{let t=e.charCodeAt(0);return t<32||t>126})))throw Error(`Wi-Fi passphrase must be 8 to 63 printable ASCII characters or 64 hexadecimal characters.`);u={ssid:l.ssid,hidden:l.hidden,security:`psk`,passphrase:t}}let d=e.installer;if(!f(d)||!m(d,[`audio_muted`])||typeof d.audio_muted!=`boolean`)throw Error(`Invalid installer preferences.`);return{schema:2,...t,packages:[...n],autostart:i,credentials:{owner_password:o,extra_user:c},wifi:u,installer:{audio_muted:d.audio_muted}}}function fe(e){if(!m(e,[`schema`,`profile_id`,`created_at_utc`,`source`,`target`,`packages`,`autostart`,`credentials`,`wifi`,`installer`,`settings`]))throw Error(`Invalid provisioning profile fields.`);let t=e.wifi,n=null,r=null;if(t!==null){if(!f(t)||!m(t,[`ssid`,`hidden`,`security`,`passphrase`,`country`]))throw Error(`Invalid Wi-Fi profile.`);if(typeof t.country!=`string`||!/^[A-Z]{2}$/.test(t.country))throw Error(`Invalid Wi-Fi country.`);r=t.country,n={ssid:t.ssid,hidden:t.hidden,security:t.security,passphrase:t.passphrase}}let i=h({schema:2,profile_id:e.profile_id,created_at_utc:e.created_at_utc,source:e.source,target:e.target,packages:e.packages,autostart:e.autostart,credentials:e.credentials,wifi:n,installer:e.installer}),a=e.settings;if(!f(a)||!m(a,l))throw Error(`Invalid provisioning settings.`);let o=Object.fromEntries(l.map(e=>[e,u(e,a[e])]));if(o.startup_app!==i.autostart)throw Error(`Invalid provisioning startup application.`);if(i.wifi===null&&o.wifi_at_boot)throw Error(`Wi-Fi at boot requires a provisioning Wi-Fi profile.`);return{schema:3,profile_id:i.profile_id,created_at_utc:i.created_at_utc,source:i.source,target:i.target,packages:i.packages,autostart:i.autostart,credentials:i.credentials,wifi:i.wifi===null?null:{...i.wifi,country:r},installer:i.installer,settings:o}}function g(e){if(!f(e))throw Error(`Invalid provisioning profile fields.`);if(e.schema===1)return de(e);if(e.schema===2)return h(e);if(e.schema===3)return fe(e);throw Error(`Invalid provisioning profile identity.`)}var pe=`# ISO 3166 alpha-2 country codes
#
# This file is in the public domain, so clarified as of
# 2009-05-17 by Arthur David Olson.
#
# From Paul Eggert (2025-07-01):
# This file contains a table of two-letter country codes.  Columns are
# separated by a single tab.  Lines beginning with ‘#’ are comments.
# All text uses UTF-8 encoding.  The columns of the table are as follows:
#
# 1.  ISO 3166-1 alpha-2 country code, current as of
#     ISO/TC 46 N1127 (2024-02-29).  See: ISO/TC 46 Documents
#     https://www.iso.org/committee/48750.html?view=documents
# 2.  The usual English name for the coded region.  This sometimes
#     departs from ISO-listed names, sometimes so that sorted subsets
#     of names are useful (e.g., “Samoa (American)” and “Samoa
#     (western)” rather than “American Samoa” and “Samoa”),
#     sometimes to avoid confusion among non-experts (e.g.,
#     “Czech Republic” and “Turkey” rather than “Czechia” and “Türkiye”),
#     and sometimes to omit needless detail or churn (e.g., “Netherlands”
#     rather than “Netherlands (the)” or “Netherlands (Kingdom of the)”).
#
# The table is sorted by country code.
#
# This table is intended as an aid for users, to help them select time
# zone data appropriate for their practical needs.  It is not intended
# to take or endorse any position on legal or territorial claims.
#
#country-
#code	name of country, territory, area, or subdivision
AD	Andorra
AE	United Arab Emirates
AF	Afghanistan
AG	Antigua & Barbuda
AI	Anguilla
AL	Albania
AM	Armenia
AO	Angola
AQ	Antarctica
AR	Argentina
AS	Samoa (American)
AT	Austria
AU	Australia
AW	Aruba
AX	Åland Islands
AZ	Azerbaijan
BA	Bosnia & Herzegovina
BB	Barbados
BD	Bangladesh
BE	Belgium
BF	Burkina Faso
BG	Bulgaria
BH	Bahrain
BI	Burundi
BJ	Benin
BL	St Barthelemy
BM	Bermuda
BN	Brunei
BO	Bolivia
BQ	Caribbean NL
BR	Brazil
BS	Bahamas
BT	Bhutan
BV	Bouvet Island
BW	Botswana
BY	Belarus
BZ	Belize
CA	Canada
CC	Cocos (Keeling) Islands
CD	Congo (Dem. Rep.)
CF	Central African Rep.
CG	Congo (Rep.)
CH	Switzerland
CI	Côte d’Ivoire
CK	Cook Islands
CL	Chile
CM	Cameroon
CN	China
CO	Colombia
CR	Costa Rica
CU	Cuba
CV	Cape Verde
CW	Curaçao
CX	Christmas Island
CY	Cyprus
CZ	Czech Republic
DE	Germany
DJ	Djibouti
DK	Denmark
DM	Dominica
DO	Dominican Republic
DZ	Algeria
EC	Ecuador
EE	Estonia
EG	Egypt
EH	Western Sahara
ER	Eritrea
ES	Spain
ET	Ethiopia
FI	Finland
FJ	Fiji
FK	Falkland Islands
FM	Micronesia
FO	Faroe Islands
FR	France
GA	Gabon
GB	Britain (UK)
GD	Grenada
GE	Georgia
GF	French Guiana
GG	Guernsey
GH	Ghana
GI	Gibraltar
GL	Greenland
GM	Gambia
GN	Guinea
GP	Guadeloupe
GQ	Equatorial Guinea
GR	Greece
GS	South Georgia & the South Sandwich Islands
GT	Guatemala
GU	Guam
GW	Guinea-Bissau
GY	Guyana
HK	Hong Kong
HM	Heard Island & McDonald Islands
HN	Honduras
HR	Croatia
HT	Haiti
HU	Hungary
ID	Indonesia
IE	Ireland
IL	Israel
IM	Isle of Man
IN	India
IO	British Indian Ocean Territory
IQ	Iraq
IR	Iran
IS	Iceland
IT	Italy
JE	Jersey
JM	Jamaica
JO	Jordan
JP	Japan
KE	Kenya
KG	Kyrgyzstan
KH	Cambodia
KI	Kiribati
KM	Comoros
KN	St Kitts & Nevis
KP	Korea (North)
KR	Korea (South)
KW	Kuwait
KY	Cayman Islands
KZ	Kazakhstan
LA	Laos
LB	Lebanon
LC	St Lucia
LI	Liechtenstein
LK	Sri Lanka
LR	Liberia
LS	Lesotho
LT	Lithuania
LU	Luxembourg
LV	Latvia
LY	Libya
MA	Morocco
MC	Monaco
MD	Moldova
ME	Montenegro
MF	St Martin (French)
MG	Madagascar
MH	Marshall Islands
MK	North Macedonia
ML	Mali
MM	Myanmar (Burma)
MN	Mongolia
MO	Macau
MP	Northern Mariana Islands
MQ	Martinique
MR	Mauritania
MS	Montserrat
MT	Malta
MU	Mauritius
MV	Maldives
MW	Malawi
MX	Mexico
MY	Malaysia
MZ	Mozambique
NA	Namibia
NC	New Caledonia
NE	Niger
NF	Norfolk Island
NG	Nigeria
NI	Nicaragua
NL	Netherlands
NO	Norway
NP	Nepal
NR	Nauru
NU	Niue
NZ	New Zealand
OM	Oman
PA	Panama
PE	Peru
PF	French Polynesia
PG	Papua New Guinea
PH	Philippines
PK	Pakistan
PL	Poland
PM	St Pierre & Miquelon
PN	Pitcairn
PR	Puerto Rico
PS	Palestine
PT	Portugal
PW	Palau
PY	Paraguay
QA	Qatar
RE	Réunion
RO	Romania
RS	Serbia
RU	Russia
RW	Rwanda
SA	Saudi Arabia
SB	Solomon Islands
SC	Seychelles
SD	Sudan
SE	Sweden
SG	Singapore
SH	St Helena
SI	Slovenia
SJ	Svalbard & Jan Mayen
SK	Slovakia
SL	Sierra Leone
SM	San Marino
SN	Senegal
SO	Somalia
SR	Suriname
SS	South Sudan
ST	Sao Tome & Principe
SV	El Salvador
SX	St Maarten (Dutch)
SY	Syria
SZ	Eswatini (Swaziland)
TC	Turks & Caicos Is
TD	Chad
TF	French S. Terr.
TG	Togo
TH	Thailand
TJ	Tajikistan
TK	Tokelau
TL	East Timor
TM	Turkmenistan
TN	Tunisia
TO	Tonga
TR	Turkey
TT	Trinidad & Tobago
TV	Tuvalu
TW	Taiwan
TZ	Tanzania
UA	Ukraine
UG	Uganda
UM	US minor outlying islands
US	United States
UY	Uruguay
UZ	Uzbekistan
VA	Vatican City
VC	St Vincent
VE	Venezuela
VG	Virgin Islands (UK)
VI	Virgin Islands (US)
VN	Vietnam
VU	Vanuatu
WF	Wallis & Futuna
WS	Samoa (western)
YE	Yemen
YT	Mayotte
ZA	South Africa
ZM	Zambia
ZW	Zimbabwe
`,me=`# Generated from Buildroot wireless-regdb 2026.09.03.
# Keep this list synchronized with the installed regdb-countries.txt artifact.
AD
AE
AF
AI
AL
AM
AN
AR
AS
AT
AU
AW
AZ
BA
BB
BD
BE
BF
BG
BH
BL
BM
BN
BO
BR
BS
BT
BW
BY
BZ
CA
CF
CH
CI
CL
CN
CO
CR
CU
CX
CY
CZ
DE
DK
DM
DO
DZ
EC
EE
EG
ES
ET
FI
FM
FO
FR
GB
GD
GE
GF
GH
GI
GL
GP
GR
GT
GU
GY
HK
HN
HR
HT
HU
ID
IE
IL
IM
IN
IR
IS
IT
JM
JO
JP
KE
KH
KN
KP
KR
KW
KY
KZ
LB
LC
LI
LK
LS
LT
LU
LV
MA
MC
MD
ME
MF
MH
MK
MN
MO
MP
MQ
MR
MT
MU
MV
MW
MX
MY
NA
NG
NI
NL
NO
NP
NZ
OM
PA
PE
PF
PG
PH
PK
PL
PM
PR
PT
PW
PY
QA
RE
RO
RS
RU
RW
SA
SE
SG
SI
SK
SM
SN
SR
SV
SX
SY
TC
TD
TG
TH
TN
TR
TT
TW
TZ
UA
UG
US
UY
UZ
VA
VC
VE
VI
VN
VU
WF
WS
YE
YT
ZA
ZW
`;function he(e,t){let n=new Set(t.split(/\r?\n/u).map(e=>e.trim()).filter(e=>/^[A-Z]{2}$/u.test(e))),r=e.split(/\r?\n/u).map(e=>e.split(`	`)).filter(e=>e.length>=2&&/^[A-Z]{2}$/u.test(e[0]??``)&&(e[1]??``).trim().length>0).map(([e,t])=>({code:e,name:t.trim()})).filter(({code:e})=>n.has(e)),i=r.map(({code:e})=>e);if(r.length===0||new Set(i).size!==r.length)throw Error(`The OycZERO Wi-Fi country sources are inconsistent.`);return r.sort((e,t)=>e.name.localeCompare(t.name,`en`)||e.code.localeCompare(t.code,`en`))}var ge=Object.freeze(he(pe,me));function _e(e){return ge.some(t=>t.code===e)}function ve(e,t){if(!t.plaintextAcknowledged)throw Error(`Acknowledge that the custom image contains plaintext passwords.`);if(t.ownerPassword!==t.ownerConfirmation)throw Error(`Owner passwords do not match.`);if(t.createExtraUser&&t.extraPassword!==t.extraConfirmation)throw Error(`Additional-user passwords do not match.`);if(t.configureWifi&&t.wifiPassphrase!==t.wifiConfirmation)throw Error(`Wi-Fi passphrases do not match.`);if(t.configureWifi&&!t.wifiCountry)throw Error(`Select a Wi-Fi country.`);if(t.configureWifi&&!_e(t.wifiCountry))throw Error(`Select a supported Wi-Fi country.`);if(!t.configureWifi&&t.wifiCountry)throw Error(`Wi-Fi country must be empty when Wi-Fi is disabled.`);if(!t.configureWifi&&t.settings.wifi_at_boot)throw Error(`Wi-Fi at boot requires a configured Wi-Fi profile.`);let n=g({schema:3,profile_id:e.profile_id,created_at_utc:e.created_at_utc,source:e.source,target:e.target,packages:[...new Set(e.packages)].sort(),autostart:e.autostart,credentials:{owner_password:t.ownerPassword,extra_user:t.createExtraUser?{username:t.extraUsername,password:t.extraPassword}:null},wifi:t.configureWifi?{ssid:t.wifiSsid,hidden:t.wifiHidden,security:`psk`,passphrase:t.wifiPassphrase,country:t.wifiCountry}:null,installer:{audio_muted:t.audioMuted},settings:{...t.settings}});if(n.schema!==3)throw Error(`Internal provisioning profile schema mismatch.`);return n}var ye=[{value:8,label:`8 GB`},{value:16,label:`16 GB`},{value:32,label:`32 GB`},{value:64,label:`64 GB`},{value:128,label:`128 GB`},{value:256,label:`256 GB`},{value:512,label:`512 GB`},{value:1e3,label:`1 TB`},{value:2e3,label:`2 TB`}],be=1024**3,xe=0x90100000,Se=2,Ce={m5launcher:2,wifit3:.5};function _(e){return Math.round((e+2**-52)*10)/10}function we(e,t){if(!ye.some(({value:t})=>t===e))throw Error(`Unsupported card capacity class.`);let n=xe/be,r=e*1e9/be-n,i=Se+t.reduce((e,t)=>e+(Ce[t]??.5),0),a=r-i,o=a<2?`limited`:a<12?`comfortable`:`generous`;return{systemGiB:_(n),dataGiB:_(r),planningReserveGiB:_(i),headroomGiB:_(a),rating:o}}var Te=`OYCZCFG1`,v=16384,Ee=[16384,32768],y=new TextEncoder,De=new TextDecoder(`utf-8`,{fatal:!0});async function Oe(e){let t=e.slice().buffer;return new Uint8Array(await crypto.subtle.digest(`SHA-256`,t))}function ke(e,t){if(e.length!==t.length)return!1;let n=0;for(let r=0;r<e.length;r+=1)n|=e[r]^t[r];return n===0}async function Ae(e){let t=g(e),n=y.encode(JSON.stringify(t));if(n.length===0||n.length>16320)throw Error(`Provisioning profile is too large.`);let r=new Uint8Array(v);r.set(y.encode(Te),0);let i=new DataView(r.buffer);return i.setUint16(8,1,!0),i.setUint16(10,64,!0),i.setUint32(12,v,!0),i.setUint32(16,n.length,!0),i.setUint32(20,0,!0),r.set(await Oe(n),24),r.set(n,64),r}async function je(e){if(e.length!==16384||De.decode(e.slice(0,8))!==`OYCZCFG1`)throw Error(`Unsupported provisioning record.`);let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=t.getUint32(16,!0);if(t.getUint16(8,!0)!==1||t.getUint16(10,!0)!==64||t.getUint32(12,!0)!==16384||t.getUint32(20,!0)!==0||n===0||n>16320||e.slice(56,64).some(e=>e!==0))throw Error(`Unsupported provisioning record.`);let r=64+n,i=e.slice(64,r);if(!ke(e.slice(24,56),await Oe(i)))throw Error(`Provisioning record checksum mismatch.`);if(e.slice(r).some(e=>e!==0))throw Error(`Provisioning record padding is not empty.`);let a;try{a=JSON.parse(De.decode(i))}catch{throw Error(`Provisioning record payload is not valid JSON.`)}let o=g(a);if(!ke(i,y.encode(JSON.stringify(o))))throw Error(`Provisioning record payload is not canonical.`);return o}var b={tag:`v0013`,assetName:`oyczero-v0013-install.img.xz`,compressedBytes:487994276,compressedSha256:`561f76fc1fc233ee630c174513c41db9492d282161753382201ef68ecea11159`,rawBytes:654139392,rawSha256:`a0c6d450870ac7119b54f0bf9fec1ba45f7d4e9e6d5929ac85bd7eb17f0bb2df`,published:!0,downloadUrl:`https://github.com/OyczE/OyczERO/releases/download/v0013/oyczero-v0013-install.img.xz`},x=512,Me=446,Ne=Math.max(...Ee)+v;function Pe(e){if(e.length<x||e[510]!==85||e[511]!==170)throw Error(`Only an uninstalled OycZERO seed-v2 image is supported.`);let t=new DataView(e.buffer,e.byteOffset,x),n=t.getUint32(454,!0),r=t.getUint32(458,!0),i=e.slice(462,510);if(e[Me]!==128||e[450]!==12||n!==2048||r!==524288||i.some(e=>e!==0))throw Error(`Only an uninstalled OycZERO seed-v2 image is supported.`);return{bootStartSector:n,bootSectorCount:r}}function Fe(e,t,n=()=>void 0){if(t.length!==16384)throw Error(`Provisioning record has the wrong size.`);let r=e.getReader(),i=!1,a,o=0,s=(e,t)=>{e.enqueue(t),o+=t.length,n(o)},c=async e=>{let n=new Uint8Array(Ne),o=0;for(;o<n.length;){let{value:e,done:t}=await r.read();if(t)throw Error(`Image ends before the provisioning area.`);if(e.length===0)continue;let i=Math.min(e.length,n.length-o);n.set(e.subarray(0,i),o),o+=i,i<e.length&&(a=e.slice(i))}Pe(n.subarray(0,x));for(let e of Ee)n.set(t,e);i=!0,s(e,n)};return new ReadableStream({async pull(e){try{if(!i){await c(e);return}if(a!==void 0){let t=a;a=void 0,s(e,t);return}let{value:t,done:n}=await r.read();if(n){e.close();return}t.length>0&&s(e,t)}catch(t){await r.cancel(t).catch(()=>void 0),e.error(t)}},async cancel(e){await r.cancel(e).catch(()=>void 0)}})}var S=e(((e,t)=>{t.exports={}})),Ie=e(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&typeof t==`object`?t.exports=i(S()):typeof r==`function`&&r.amd?r([`stream/web`],i):typeof e==`object`?e["xz-decompress"]=i(S()):n[`xz-decompress`]=i(n[`stream/web`])})(n,e=>(()=>{var t=[,(e=>{e.exports=`data:application/wasm;base64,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ACABQX9qIgENAAsgAkJ/hSECCyACC8oQAgx/An4CQAJAIAAoAiRFDQAgACgCACECDAELQQAhAiAAQQA6ACggAEIANwMAIABCADcDGCAAQcgAakEAQeQAEIaAgIAAGiAAQawBakEMNgIACyAAIAEoAgQiAzYCECAAQeAAaiEEIABByABqIQUgAEG2AWohBiAAQbABaiEHIABBqAFqIQggASgCECEJAkACQAJAAkADQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCACDgoBAgAEBQYHCAkKDwsgASgCACEKIAAoAqgBIQIgACgCrAEhCyABKAIEIQwgASgCCCENDAILIAcgACgCqAEiDGogASgCACABKAIEIgJqIAEoAgggAmsiAiAAKAKsASAMayIMIAIgDEkbIgIQh4CAgAAaIAEgASgCBCACajYCBEEAIQwgAEEAIAAoAqgBIAJqIgIgAiAAKAKsASILRhs2AqgBIAIgC0cNESAAQQE2AgACQCAHQaiIgIAAQQYQhICAgABFDQBBBSEMDBILIAZBAkEAEI2AgIAAIAAoALgBRw0QQQYhDCAGLQAADREgACAALQC3ASICNgIgIAJBBEsNEUEBIAJ0QRNxRQ0RCyABKAIEIgwgASgCCCINRg0OAkAgASgCACIKIAxqLQAAIgsNACAAIAw2AhAgASAMQQFqNgIEQQYhAgwMC0EAIQIgAEEANgKoASAAQQI2AgAgACALQQJ0QQRqIgs2AqwBIAAgCzYCQAsgByACaiAKIAxqIA0gDGsiDCALIAJrIgIgDCACSRsiAhCHgICAABogASABKAIEIAJqNgIEQQAhDCAAQQAgACgCqAEgAmoiAiACIAAoAqwBIgtGGzYCqAEgAiALRw0PIAAgAkF8aiICNgKsAUEHIQwgByACQQAQjYCAgAAgByAAKAKsASICaigAAEcNDyAAQQI2AqgBIAAtALEBIgtBP3ENDAJAAkAgC0HAAHFFDQAgACAHIAggAhCRgICAAEEBRw0RIAAgACkDCDcDMCAAKAKsASECIAAtALEBIQsMAQsgAEJ/NwMwC0J/IQ4CQCALwEF/Sg0AIAAgByAIIAIQkYCAgABBAUcNECAAKAKsASECIAApAwghDgsgACAONwM4IAIgACgCqAEiC2tBAkkNDyAAIAtBAWoiCjYCqAEgCCALakEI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AA8LIAEgA0EBaiIFNgIEAkAgASgCACADai0AACAAKQMYIAAoAgQiA62Ip0H/AXFGDQBBBw8LIAAgA0EIaiIGNgIEIAUhAyAGIAJJDQALIABBADYCBCAAQgA3AxhBAQtvAQF/QQchAQJAIABBugFqLwAAQdm0AUcNACAAQbQBakEGQQAQjYCAgAAgAEGwAWooAABHDQAgAEGAAWopAwBCAoggADUAtAFSDQAgAEG4AWotAAANAEEBQQcgACgCICAAQbkBai0AAEYbIQELIAELwAIBA38CQAJAAkAgACgCJA0AIABBADoAKCAAQQA2AgBBASECDAELAkAgACgCAEEKRw0AQQAhAwwCC0ECIQMMAQtBASEDCwJAAkADQAJAAkACQAJAIAMOAwABAwMLIAEoAgQiAyABKAIIIgRGDQQgASgCACEFAkADQCAFIANqLQAADQEgASADQQFqIgM2AgQgACAAKAIEQQFqQQNxNgIEIAQgA0YNBgwACwsCQCAAKAIERQ0AQQcPCyAAKAIkRQ0BIABBADoAKCAAQQA2AgBBASEDDAMLIABCADcDGCAAQQA2AgQgAEHIAGpBAEHkABCGgICAABogAEGsAWpBDDYCAAtBAiEDDAELIAAgARCQgICAACIDQQFHDQIgAEEKNgIAQQAhAwwACwsCQCACDQBBAA8LQQdBASAAKAIEGyEDCyADC3UBAX8CQEG4CRCAgICAACICRQ0AIAIgADYCJCACIAAgARCbgICAACIANgKwCQJAIABFDQAgAkEAOgAoIAJCADcDACACQgA3AxggAkHIAGpBAEHkABCGgICAABogAkGsAWpBDDYCACACDwsgAhCCgICAAAtBAAseAAJAIABFDQAgACgCsAkQnYCAgAAgABCCgICAAAsL3RABCn8gAEHo3QFqIQIgAEHUAGohAyAAQRxqIgRBCGohBQJAAkADQCAAKAJAIQYCQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgASgCBCIHIAEoAghJDQAgBkEHRg0BDBELIAYOCQECAwQFBgcACQ4LIAAoAkwhBgwHC0EBIQYgASAHQQFqNgIEIAEoAgAgB2otAAAiB0UNCAJAAkAgB0HfAUsNACAHQQFHDQELIABBgAI7AVACQCAAKAI8DQAgACABKAIMIAEoAhAiBmo2AhggACABKAIUIAZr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`}),(t=>{t.exports=e})],n={};function r(e){var i=n[e];if(i!==void 0)return i.exports;var a=n[e]={exports:{}};return t[e](a,a.exports,r),a.exports}r.d=(e,t)=>{for(var n in t)r.o(t,n)&&!r.o(e,n)&&Object.defineProperty(e,n,{enumerable:!0,get:t[n]})},r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),r.r=e=>{typeof Symbol<`u`&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:`Module`}),Object.defineProperty(e,"__esModule",{value:!0})};var i={};return(()=>{r.r(i),r.d(i,{XzReadableStream:()=>o});var e=r(1);let t=globalThis.ReadableStream||r(2).ReadableStream;class n{constructor(e){this.exports=e.exports,this.memory=this.exports.memory,this.ptr=this.exports.create_context(),this._refresh(),this.bufSize=this.mem32[0],this.inStart=this.mem32[1]-this.ptr,this.inEnd=this.inStart+this.bufSize,this.outStart=this.mem32[4]-this.ptr}supplyInput(e){this._refresh(),this.mem8.subarray(this.inStart,this.inEnd).set(e,0),this.exports.supply_input(this.ptr,e.byteLength),this._refresh()}getNextOutput(){let e=this.exports.get_next_output(this.ptr);if(this._refresh(),e!==0&&e!==1)throw Error(`get_next_output failed with error code ${e}`);return{outChunk:this.mem8.slice(this.outStart,this.outStart+this.mem32[5]),finished:e===1}}needsMoreInput(){return this.mem32[2]===this.mem32[3]}outputBufferIsFull(){return this.mem32[5]===this.bufSize}resetOutputBuffer(){this.outPos=this.mem32[5]=0}dispose(){this.exports.destroy_context(this.ptr),this.exports=null}_refresh(){this.memory.buffer!==this.mem8?.buffer&&(this.mem8=new Uint8Array(this.memory.buffer,this.ptr),this.mem32=new Uint32Array(this.memory.buffer,this.ptr))}}class a{constructor(){this.locked=!1,this.waitQueue=[]}async acquire(){if(!this.locked)this.locked=!0;else return new Promise(e=>{this.waitQueue.push(e)})}release(){this.waitQueue.length>0?this.waitQueue.shift()():this.locked=!1}}class o extends t{static _moduleInstancePromise;static _moduleInstance;static _contextMutex=new a;static async _getModuleInstance(){let t=e.replace(`data:application/wasm;base64,`,``),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)).buffer,r=await WebAssembly.instantiate(n,{});o._moduleInstance=r.instance}constructor(e){let t,r=null,i=e.getReader();super({async start(e){await o._contextMutex.acquire();try{o._moduleInstance||await(o._moduleInstancePromise||=o._getModuleInstance()),t=new n(o._moduleInstance)}catch(e){throw o._contextMutex.release(),e}},async pull(e){try{if(t.needsMoreInput()){if(r===null||r.byteLength===0){let{done:e,value:t}=await i.read();e||(r=t)}let e=Math.min(t.bufSize,r.byteLength);t.supplyInput(r.subarray(0,e)),r=r.subarray(e)}let n=t.getNextOutput();e.enqueue(n.outChunk),t.resetOutputBuffer(),n.finished&&(t.dispose(),o._contextMutex.release(),e.close())}catch(e){throw t&&t.dispose(),o._contextMutex.release(),e}},cancel(){try{return t&&t.dispose(),i.cancel()}finally{o._contextMutex.release()}}})}}})(),i})())}))();function Le(e){let t=e.toLowerCase();if(t.endsWith(`.img.xz`))return`xz`;if(t.endsWith(`.img`))return`raw`;throw Error(`Select an .img or .img.xz file.`)}function Re(e,t,n){return t===`xz`?n(e):e}async function ze(e,t={decodeXz:e=>new Ie.XzReadableStream(e)}){let n=Le(e.file.name);return{name:e.file.name,format:n,compressedBytes:e.file.size,stream:Re(e.file.stream(),n,t.decodeXz)}}async function Be(e,t,n=()=>void 0){let r=await t.createWritable(),i=e.getReader(),a=0,o=!1;try{for(;;){let{value:e,done:t}=await i.read();if(t)break;if(e.length===0)continue;let o=new Uint8Array(e.length);o.set(e),await r.write(o),a+=e.length,n(a)}return await r.close(),o=!0,a}catch(e){throw o||await r.abort(e).catch(()=>void 0),e}finally{i.releaseLock()}}var Ve=b.rawBytes,C=`showSaveFilePicker`in window,w=!1,T=!1;function E(e){let t=document.getElementById(e);if(!(t instanceof HTMLElement))throw Error(`Missing interface element: ${e}`);return t}var D=E(`builder-form`),O=E(`local-file`),k=E(`download-release`),He=E(`download-release-title`),A=E(`download-release-detail`),Ue=E(`download-release-size`),j=E(`release-tag`),M=E(`source-sha`),N=E(`owner-password`),P=E(`owner-confirmation`),We=E(`show-owner-password`),F=E(`create-extra-user`),Ge=E(`extra-user-fields`),Ke=E(`extra-username`),I=E(`extra-password`),L=E(`extra-confirmation`),qe=E(`show-extra-password`),R=E(`configure-wifi`),Je=E(`wifi-fields`),Ye=E(`wifi-ssid`),Xe=E(`wifi-hidden`),z=E(`wifi-country`),B=E(`wifi-passphrase`),V=E(`wifi-confirmation`),Ze=E(`show-wifi-passphrase`),Qe=E(`audio-muted`),$e=E(`console-login`),et=E(`ssh-autostart`),tt=E(`adb-autostart`),nt=E(`status-bar`),rt=E(`wifi-at-boot`),it=E(`network-mode`),at=E(`usb-role`),ot=E(`ext-5v`),st=E(`grove-5v`),ct=E(`hdmi-mode`),lt=E(`hdmi-resolution`),ut=E(`hdmi-font-size`),dt=E(`plaintext-ack`),H=E(`autostart`),ft=E(`build-button`),pt=E(`build-button-label`),mt=E(`clear-sensitive`),ht=E(`source-state`),gt=E(`owner-state`),_t=E(`device-state`),vt=E(`settings-state`),yt=E(`profile-state`),U=E(`build-state`),bt=E(`output-name`),xt=E(`progress-panel`),W=E(`progress`),G=E(`progress-label`),St=E(`progress-value`),K=E(`result`),Ct=E(`capacity-estimate`),wt=E(`capacity-system`),Tt=E(`capacity-data`),Et=E(`capacity-headroom`),Dt=E(`capacity-advisory`),Ot=[E(`segment-cfg-a`),E(`segment-cfg-b`)],kt=[N,P,I,L,B,V],q=[{toggle:We,inputs:[N,P]},{toggle:qe,inputs:[I,L]},{toggle:Ze,inputs:[B,V]}];function At(){j.value=b.tag,j.readOnly=!0,M.value=b.compressedSha256,M.readOnly=!0,He.textContent=`Download reviewed ${b.tag} image`,b.published?(k.href=b.downloadUrl,k.removeAttribute(`aria-disabled`),k.classList.remove(`source-pending`),A.textContent=b.assetName,Ue.textContent=`${(b.compressedBytes/1048576).toFixed(1)} MiB`):(k.removeAttribute(`href`),k.setAttribute(`aria-disabled`,`true`),k.classList.add(`source-pending`),A.textContent=`Not published yet. Use the reviewed local file below for hardware acceptance.`,Ue.textContent=`Not published`)}function jt(e){let t=D.querySelector(`input[name="${e}"]:checked`);if(t===null)throw Error(`Select ${e}.`);return t.value}function Mt(){return[...D.querySelectorAll(`input[name="package"]:checked`)].map(e=>e.value)}function Nt(e,t,n){t.disabled=w||!e.checked;for(let t of n)t.required=e.checked}function J(){Nt(F,Ge,[Ke,I,L]),Nt(R,Je,[Ye,z,B,V]),rt.disabled=w||!R.checked;let e=w||ct.value===`off`;lt.disabled=e,ut.disabled=e}function Pt(){let e=document.createDocumentFragment();for(let t of ge){let n=document.createElement(`option`);n.value=t.code,n.textContent=`${t.name} (${t.code})`,e.append(n)}z.append(e)}function Y(e,t){let n=e.checked?`text`:`password`;for(let e of t)e.type=n}function X(){P.setCustomValidity(N.value===P.value?``:`Owner passwords do not match.`),L.setCustomValidity(!F.checked||I.value===L.value?``:`Additional-user passwords do not match.`),V.setCustomValidity(!R.checked||B.value===V.value?``:`Wi-Fi passphrases do not match.`),z.setCustomValidity(!R.checked||z.value.length>0?``:`Select a Wi-Fi country.`)}function Ft(){let e={console_login:$e.value,ssh_autostart:et.checked,adb_autostart:tt.checked,status_bar:nt.checked,startup_app:H.value,wifi_at_boot:R.checked&&rt.checked,network_mode:it.value,usb_role:at.value,ext_5v:ot.checked,grove_5v:st.checked,hdmi_mode:ct.value,hdmi_resolution:lt.value,hdmi_font_size:Number(ut.value)};return{ownerPassword:N.value,ownerConfirmation:P.value,createExtraUser:F.checked,extraUsername:Ke.value,extraPassword:I.value,extraConfirmation:L.value,configureWifi:R.checked,wifiSsid:Ye.value,wifiHidden:Xe.checked,wifiCountry:R.checked?z.value:``,wifiPassphrase:B.value,wifiConfirmation:V.value,audioMuted:Qe.checked,settings:e,plaintextAcknowledged:dt.checked}}function It(){let e=new Date().toISOString().replace(/\.\d{3}Z$/,`Z`);return ve({profile_id:crypto.randomUUID(),created_at_utc:e,source:{release:j.value,image_sha256:M.value.toLowerCase()},target:{card_size_gib:Number(jt(`capacity`)),data_policy:`remaining`},packages:Mt(),autostart:H.value},Ft())}function Lt(){if(X(),O.files?.[0]===void 0||!D.checkValidity())return!1;try{return It(),!0}catch{return!1}}function Z(e,t,n){e.textContent=t,e.classList.toggle(`is-success`,n),e.classList.remove(`is-error`)}function Rt(e){let t=we(Number(jt(`capacity`)),e);wt.textContent=`${t.systemGiB.toFixed(1)} GiB`,Tt.textContent=`${t.dataGiB.toFixed(1)} GiB`,Et.textContent=`${t.headroomGiB.toFixed(1)} GiB`,Ct.dataset.rating=t.rating,Dt.textContent=`${t.rating===`limited`?`Limited`:t.rating===`comfortable`?`Comfortable`:`Generous`} headroom for ${e.length===0?`a package-free install`:`${e.length} selected package${e.length===1?``:`s`}`}. ${t.planningReserveGiB.toFixed(1)} GiB is reserved for software and working space.`}function Q(){J(),X();let e=T&&K.classList.contains(`is-success`),t=Mt();Rt(t);let n=O.files?.[0]?.name;Z(ht,n??`Source required`,n!==void 0);let r=N.value.length>0&&N.value===P.value;Z(gt,r?`Confirmed`:`Required`,r);let i=Number(F.checked)+Number(R.checked)+Number(Qe.checked);_t.textContent=i===0?`Defaults`:`${i} option${i===1?``:`s`}`;let a=[...D.querySelectorAll(`[data-setting-id][data-default]`)].filter(e=>{let t=e.dataset.default??``;return e instanceof HTMLInputElement&&e.type===`checkbox`?e.checked!==(t===`true`):e.value!==t}).length;vt.textContent=a===0?`Defaults`:`${a} changed`,vt.classList.toggle(`is-success`,a===0),yt.textContent=`${t.length} package${t.length===1?``:`s`}`,bt.textContent=`oyczero-${j.value||`custom`}-custom.img`;for(let e of[...H.options])e.disabled=e.value!==`shell`&&!t.includes(e.value);H.selectedOptions[0]?.disabled&&(H.value=`shell`);let o=C&&!w&&Lt();ft.disabled=!o,pt.textContent=e?`Build another custom image`:`Build custom image`,Z(U,e?`Built`:o?`Ready`:`Incomplete`,e||o);for(let t of Ot)t.classList.toggle(`is-armed`,e||o),t.classList.toggle(`is-verified`,e);w||K.classList.contains(`is-success`)||K.classList.contains(`is-error`)||(K.textContent=o?`Ready to assemble. The source layout is validated before output begins.`:`Complete the required fields to unlock the local build.`)}function zt(){let e=O.files?.[0];if(e===void 0)throw Error(`Select a local .img or .img.xz file.`);return{kind:`local`,file:e}}function Bt(e){w=e;for(let t of[...D.elements])(t instanceof HTMLInputElement||t instanceof HTMLSelectElement||t instanceof HTMLButtonElement)&&(t.disabled=e);J(),Q()}function Vt(e){W.value=e,St.textContent=`${(e/1048576).toFixed(1)} MiB`}function Ht(){for(let e of kt)e.value=``}async function Ut(){if(!C)throw Error(`Use current desktop Chrome or Edge with File System Access.`);if(X(),!D.checkValidity())throw D.reportValidity(),Error(`Complete every required field before building.`);let e;try{let t=It();e=await Ae(t);let n=await je(e);if(n.schema!==3||n.profile_id!==t.profile_id)throw Error(`Internal provisioning record verification failed.`);for(let e of Ot)e.classList.add(`is-verified`);let r=bt.textContent??`oyczero-custom.img`,i=await window.showSaveFilePicker({suggestedName:r,types:[{description:`Raw OycZERO installer image`,accept:{"application/octet-stream":[`.img`]}}]});xt.hidden=!1,W.removeAttribute(`value`),G.textContent=`Opening and validating source`;let a=await ze(zt());W.max=a.format===`raw`&&a.compressedBytes!==void 0?a.compressedBytes:Ve,W.value=0,G.textContent=a.format===`xz`?`Decompressing, validating and assembling`:`Validating and assembling`;let o=await Be(Fe(a.stream,e),i,Vt);T=!0,D.classList.add(`is-complete`),U.textContent=`Built`,U.classList.add(`is-success`),G.textContent=`Custom image saved`,K.textContent=`Saved ${r} (${(o/1048576).toFixed(1)} MiB). Both provisioning records passed local verification. Sensitive fields remain in this tab so you can build another image. Clear them when finished.`,K.className=`result is-success`}finally{e?.fill(0)}}function $(){!w&&T&&(T=!1,D.classList.remove(`is-complete`),K.className=`result`),Q()}D.addEventListener(`input`,$),D.addEventListener(`change`,$);for(let e of q)e.toggle.addEventListener(`change`,()=>{Y(e.toggle,e.inputs)});mt.addEventListener(`click`,()=>{Ht();for(let e of q)e.toggle.checked=!1,Y(e.toggle,e.inputs);dt.checked=!1,T=!1,D.classList.remove(`is-complete`),K.className=`result`,xt.hidden=!0,Q(),K.textContent=`Sensitive fields cleared. Other settings remain available.`}),D.addEventListener(`submit`,e=>{e.preventDefault(),Bt(!0),U.textContent=`Working`,U.classList.remove(`is-success`,`is-error`),K.className=`result`,K.textContent=`Keep this tab open while the browser writes the image.`,Ut().catch(e=>{T=!1,U.textContent=`Stopped`,U.classList.add(`is-error`),G.textContent=`Build stopped`,K.textContent=e instanceof Error?e.message:`Image build failed.`,K.className=`result is-error`}).finally(()=>{Bt(!1)})}),C||(U.textContent=`Unsupported`,U.classList.add(`is-error`),K.textContent=`Open this tool in current desktop Chrome or Edge.`,K.className=`result is-error`),At(),Pt(),J();for(let e of q)Y(e.toggle,e.inputs);Q();