// Her şehrin kart format kuralları
// prefix: numaranın başladığı rakamlar
// digits: toplam hane sayısı
// label: kullanıcıya gösterilen kart adı
// pattern: regex ile doğrulama

export const CITY_CARD_FORMATS = {
  istanbul:      { prefix: ['6370', '04'],  digits: [16, 14], label: 'İstanbulkart',   hint: '6370 XXXX XXXX XXXX veya 04 ile başlayan 14 hane' },
  ankara:        { prefix: ['5057'],        digits: [16],     label: 'Ankarakart',     hint: '5057 ile başlayan 16 hane' },
  izmir:         { prefix: ['9900'],        digits: [16],     label: 'İzmirkart',      hint: '9900 ile başlayan 16 hane' },
  bursa:         { prefix: ['8810'],        digits: [16],     label: 'Bursakart',      hint: '8810 ile başlayan 16 hane' },
  antalya:       { prefix: ['7720'],        digits: [16],     label: 'Antalyakart',    hint: '7720 ile başlayan 16 hane' },
  konya:         { prefix: ['6650'],        digits: [16],     label: 'Konyakart',      hint: '6650 ile başlayan 16 hane' },
  adana:         { prefix: ['5540'],        digits: [16],     label: 'Adanakart',      hint: '5540 ile başlayan 16 hane' },
  gaziantep:     { prefix: ['4430'],        digits: [16],     label: 'Gaziantepkart',  hint: '4430 ile başlayan 16 hane' },
  kayseri:       { prefix: ['3320'],        digits: [16],     label: 'Kayserikart',    hint: '3320 ile başlayan 16 hane' },
  mersin:        { prefix: ['2210'],        digits: [16],     label: 'Mersinkart',     hint: '2210 ile başlayan 16 hane' },
  eskisehir:     { prefix: ['1100'],        digits: [16],     label: 'Eskişehirkart',  hint: '1100 ile başlayan 16 hane' },
  kocaeli:       { prefix: ['9910'],        digits: [16],     label: 'Kocaelikart',    hint: '9910 ile başlayan 16 hane' },
  diyarbakir:    { prefix: ['8800'],        digits: [16],     label: 'Diyarbakırkart', hint: '8800 ile başlayan 16 hane' },
  samsun:        { prefix: ['7710'],        digits: [16],     label: 'Samsunkart',     hint: '7710 ile başlayan 16 hane' },
  trabzon:       { prefix: ['6640'],        digits: [16],     label: 'Trabzonkart',    hint: '6640 ile başlayan 16 hane' },
  // Geri kalan şehirler için genel format
  default:       { prefix: [],             digits: [16],     label: 'Ulaşım kartı',   hint: '16 haneli kart numarası' },
};

// Prefix bakarak hangi şehir olduğunu döndürür
export function detectCityFromCard(cardNumber) {
  const raw = cardNumber.replace(/\s/g, '');
  if (raw.length < 4) return null;

  // Önce spesifik uzun prefix'lere bak (4 hane)
  const checks = [
    { cities: ['istanbul'],   prefixes: ['6370'] },
    { cities: ['istanbul'],   prefixes: ['04']   },
    { cities: ['ankara'],     prefixes: ['5057'] },
    { cities: ['izmir'],      prefixes: ['9900'] },
    { cities: ['bursa'],      prefixes: ['8810'] },
    { cities: ['antalya'],    prefixes: ['7720'] },
    { cities: ['konya'],      prefixes: ['6650'] },
    { cities: ['adana'],      prefixes: ['5540'] },
    { cities: ['gaziantep'],  prefixes: ['4430'] },
    { cities: ['kayseri'],    prefixes: ['3320'] },
    { cities: ['mersin'],     prefixes: ['2210'] },
    { cities: ['eskisehir'],  prefixes: ['1100'] },
    { cities: ['kocaeli'],    prefixes: ['9910'] },
    { cities: ['diyarbakir'], prefixes: ['8800'] },
    { cities: ['samsun'],     prefixes: ['7710'] },
    { cities: ['trabzon'],    prefixes: ['6640'] },
  ];

  for (const check of checks) {
    for (const p of check.prefixes) {
      if (raw.startsWith(p)) return check.cities[0];
    }
  }
  return null;
}

export const POPULAR_CITIES = [
  { id: 'istanbul', prefix: 'IST', name: 'İstanbul' },
  { id: 'ankara',   prefix: 'ANK', name: 'Ankara'   },
  { id: 'izmir',    prefix: 'IZM', name: 'İzmir'    },
];

export const ALL_CITIES = [
  { id: 'adana',         prefix: 'ADA', name: 'Adana'          },
  { id: 'adiyaman',      prefix: 'ADY', name: 'Adıyaman'       },
  { id: 'afyon',         prefix: 'AFY', name: 'Afyonkarahisar' },
  { id: 'agri',          prefix: 'AGR', name: 'Ağrı'           },
  { id: 'aksaray',       prefix: 'AKS', name: 'Aksaray'        },
  { id: 'amasya',        prefix: 'AMS', name: 'Amasya'         },
  { id: 'ankara',        prefix: 'ANK', name: 'Ankara'         },
  { id: 'antalya',       prefix: 'ANT', name: 'Antalya'        },
  { id: 'ardahan',       prefix: 'ARD', name: 'Ardahan'        },
  { id: 'artvin',        prefix: 'ART', name: 'Artvin'         },
  { id: 'aydin',         prefix: 'AYD', name: 'Aydın'          },
  { id: 'balikesir',     prefix: 'BAL', name: 'Balıkesir'      },
  { id: 'bartin',        prefix: 'BTN', name: 'Bartın'         },
  { id: 'batman',        prefix: 'BTM', name: 'Batman'         },
  { id: 'bayburt',       prefix: 'BBT', name: 'Bayburt'        },
  { id: 'bilecik',       prefix: 'BLC', name: 'Bilecik'        },
  { id: 'bingol',        prefix: 'BNG', name: 'Bingöl'         },
  { id: 'bitlis',        prefix: 'BTL', name: 'Bitlis'         },
  { id: 'bolu',          prefix: 'BLU', name: 'Bolu'           },
  { id: 'burdur',        prefix: 'BDR', name: 'Burdur'         },
  { id: 'bursa',         prefix: 'BRS', name: 'Bursa'          },
  { id: 'canakkale',     prefix: 'CNK', name: 'Çanakkale'      },
  { id: 'cankiri',       prefix: 'CNR', name: 'Çankırı'        },
  { id: 'corum',         prefix: 'CRM', name: 'Çorum'          },
  { id: 'denizli',       prefix: 'DNZ', name: 'Denizli'        },
  { id: 'diyarbakir',    prefix: 'DYB', name: 'Diyarbakır'     },
  { id: 'duzce',         prefix: 'DZC', name: 'Düzce'          },
  { id: 'edirne',        prefix: 'EDR', name: 'Edirne'         },
  { id: 'elazig',        prefix: 'ELZ', name: 'Elazığ'         },
  { id: 'erzincan',      prefix: 'EZC', name: 'Erzincan'       },
  { id: 'erzurum',       prefix: 'EZR', name: 'Erzurum'        },
  { id: 'eskisehir',     prefix: 'ESK', name: 'Eskişehir'      },
  { id: 'gaziantep',     prefix: 'GAZ', name: 'Gaziantep'      },
  { id: 'giresun',       prefix: 'GRS', name: 'Giresun'        },
  { id: 'gumushane',     prefix: 'GMS', name: 'Gümüşhane'      },
  { id: 'hakkari',       prefix: 'HKR', name: 'Hakkari'        },
  { id: 'hatay',         prefix: 'HTY', name: 'Hatay'          },
  { id: 'igdir',         prefix: 'IGD', name: 'Iğdır'          },
  { id: 'isparta',       prefix: 'ISP', name: 'Isparta'        },
  { id: 'istanbul',      prefix: 'IST', name: 'İstanbul'       },
  { id: 'izmir',         prefix: 'IZM', name: 'İzmir'          },
  { id: 'kahramanmaras', prefix: 'KMR', name: 'Kahramanmaraş'  },
  { id: 'karabuk',       prefix: 'KRB', name: 'Karabük'        },
  { id: 'karaman',       prefix: 'KRM', name: 'Karaman'        },
  { id: 'kars',          prefix: 'KRS', name: 'Kars'           },
  { id: 'kastamonu',     prefix: 'KST', name: 'Kastamonu'      },
  { id: 'kayseri',       prefix: 'KAY', name: 'Kayseri'        },
  { id: 'kilis',         prefix: 'KLS', name: 'Kilis'          },
  { id: 'kirikkale',     prefix: 'KRK', name: 'Kırıkkale'      },
  { id: 'kirklareli',    prefix: 'KRL', name: 'Kırklareli'     },
  { id: 'kirsehir',      prefix: 'KRH', name: 'Kırşehir'       },
  { id: 'kocaeli',       prefix: 'KOC', name: 'Kocaeli'        },
  { id: 'konya',         prefix: 'KNY', name: 'Konya'          },
  { id: 'kutahya',       prefix: 'KTH', name: 'Kütahya'        },
  { id: 'malatya',       prefix: 'MLT', name: 'Malatya'        },
  { id: 'manisa',        prefix: 'MNS', name: 'Manisa'         },
  { id: 'mardin',        prefix: 'MRD', name: 'Mardin'         },
  { id: 'mersin',        prefix: 'MRS', name: 'Mersin'         },
  { id: 'mugla',         prefix: 'MGL', name: 'Muğla'          },
  { id: 'mus',           prefix: 'MUS', name: 'Muş'            },
  { id: 'nevsehir',      prefix: 'NVS', name: 'Nevşehir'       },
  { id: 'nigde',         prefix: 'NGD', name: 'Niğde'          },
  { id: 'ordu',          prefix: 'ORD', name: 'Ordu'           },
  { id: 'osmaniye',      prefix: 'OSM', name: 'Osmaniye'       },
  { id: 'rize',          prefix: 'RZE', name: 'Rize'           },
  { id: 'sakarya',       prefix: 'SKR', name: 'Sakarya'        },
  { id: 'samsun',        prefix: 'SAM', name: 'Samsun'         },
  { id: 'sanliurfa',     prefix: 'SLU', name: 'Şanlıurfa'      },
  { id: 'siirt',         prefix: 'SRT', name: 'Siirt'          },
  { id: 'sinop',         prefix: 'SNP', name: 'Sinop'          },
  { id: 'sirnak',        prefix: 'SRN', name: 'Şırnak'         },
  { id: 'sivas',         prefix: 'SVS', name: 'Sivas'          },
  { id: 'tekirdag',      prefix: 'TKD', name: 'Tekirdağ'       },
  { id: 'tokat',         prefix: 'TKT', name: 'Tokat'          },
  { id: 'trabzon',       prefix: 'TRB', name: 'Trabzon'        },
  { id: 'tunceli',       prefix: 'TCL', name: 'Tunceli'        },
  { id: 'usak',          prefix: 'USK', name: 'Uşak'           },
  { id: 'van',           prefix: 'VAN', name: 'Van'            },
  { id: 'yalova',        prefix: 'YLV', name: 'Yalova'         },
  { id: 'yozgat',        prefix: 'YZG', name: 'Yozgat'         },
  { id: 'zonguldak',     prefix: 'ZNG', name: 'Zonguldak'      },
];