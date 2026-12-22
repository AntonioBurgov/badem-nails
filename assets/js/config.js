/*
 * Бадем · settings read by the page and copied to the top of the Google script (apps-script/Code.gs).
 * A made-up demo studio: names, prices, hours and days are invented. Days are ISO weekdays: 1 = Monday … 7 = Sunday.
 */
var SHOP_CONFIG = {
  shopName: 'Бадем',
  personLabel: 'Маникюристка',
  tz: 'Europe/Sofia',
  address: 'ул. Златю Бояджиев, Каменица, Пловдив',
  siteUrl: '',               // public address with the trailing slash; used for cancel links in invitations
  ownerEmail: '',            // never fill this in here: the file is public. Set it only in the private Code.gs

  slotStep: 15,              // minutes between possible start times
  leadMinutes: 120,          // earliest booking: two hours from now
  horizonDays: 21,           // latest booking: three weeks ahead
  maxFuturePerPhone: 2,      // upcoming bookings one phone number may hold

  hours: { 1: null, 2: ['10:00', '20:00'], 3: ['10:00', '20:00'], 4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '17:00'], 7: null },

  // The first service is the one behind "first free slot". color: Google Calendar event colour '1'–'11'.
  services: [
    { id: 'gel', name: 'Маникюр с гел лак', minutes: 60, price: 30, color: '2' },
    { id: 'biab', name: 'Изграждане с BIAB', minutes: 75, price: 40, color: '10' },
    { id: 'refresh', name: 'Сваляне и нов гел лак', minutes: 75, price: 35, color: '7' },
    { id: 'classic', name: 'Класически маникюр', minutes: 40, price: 20, color: '8' },
    { id: 'pedi', name: 'Педикюр с гел лак', minutes: 75, price: 38, color: '5' },
  ],

  // Photo: assets/img/person-<id>.webp, 800×898. calendarId stays '' here; setup() makes the calendars.
  barbers: [
    { id: 'desi', name: 'Деси', role: 'BIAB и здрави нокти', days: [2, 3, 4, 5, 6], calendarId: '' },
    { id: 'nina', name: 'Нина', role: 'нейл арт и френски', days: [2, 3, 5, 6], calendarId: '' },
    { id: 'vera', name: 'Вера', role: 'педикюр и гел лак', days: [3, 4, 5, 6], calendarId: '' },
  ],
};

if (typeof module !== 'undefined' && module.exports) module.exports = SHOP_CONFIG;
