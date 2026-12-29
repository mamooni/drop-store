/* ==========================================================================
   [YOUR BRAND NAME] — storefront logic
   Countdown + time zones, accordions, product sheets, bag and checkout
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Data
     ------------------------------------------------------------------------ */

  const DROP_HOURS = [14, 17, 20];
  const DROP_NAMES = ['1st drop', '2nd drop', '3rd drop'];
  const STORAGE_KEYS = {
    cart: 'dropstore.cart.v1',
    promo: 'dropstore.promo.v1',
    orders: 'dropstore.orders.v1',
    alert: 'dropstore.alert.v1',
    brand: 'dropstore.brand.v1',
    catalog: 'dropstore.catalog.v1',
    adminPin: 'dropstore.adminPin.v1',
    infoPages: 'dropstore.infoPages.v1',
    githubToken: 'dropstore.githubToken.v1'
  };
  const PROMOS = {
    DROP10: { code: 'DROP10', percent: 10, label: '10% off' }
  };
  /* Default Telegram username. Change it in Admin > Header & Telegram Settings. */
  const DEFAULT_TELEGRAM = 'DropStoreSupport';
  const COMMON_ZONES = [
    'Africa/Lagos',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'America/New_York',
    'America/Chicago',
    'America/Los_Angeles',
    'America/Sao_Paulo',
    'Asia/Dubai',
    'Asia/Kolkata',
    'Asia/Singapore',
    'Asia/Tokyo',
    'Australia/Sydney',
    'UTC'
  ];

  const PRODUCTS = [
    {
      id: 'DRP-1042', cat: 'vouchers', value: '50,000', state: 'OH', style: 'Master', scope: 'GLOBAL', name: 'Digital Gift Voucher',
      sub: '$500 store credit · Instant delivery · No expiry',
      desc: 'The easy pick. A $500 digital gift voucher that works across every category in the store. Send it to a friend or keep it for your next drop.',
      icon: 'gift', tone: 'tone-red', old: 210, price: 170, left: 12,
      badges: [{ text: 'INSTANT', tone: 'soft' }, { text: 'BEST SELLER', tone: 'dark' }, { text: 'NO EXPIRY', tone: 'soft' }],
      features: ['One $500 digital voucher code, delivered by email', 'Redeemable across every category and every drop', 'No expiry date and no hidden fees', 'Works on mobile and desktop'],
      delivery: 'The voucher code arrives by email within seconds of payment.',
      guarantee: 'If a code fails to redeem, support will replace it'
    },
    {
      id: 'DRP-4106', cat: 'vouchers', value: '100,000', state: 'NY', style: 'Visa', scope: 'GLOBAL', name: 'Retail Gift Card',
      sub: 'Digital card · $100 value · Instant delivery',
      desc: 'A $100 digital gift card for the everyday essentials. Easy to send, easy to spend, and it never expires.',
      icon: 'card', tone: 'tone-slate', old: 100, price: 88, left: 15,
      badges: [{ text: '$100 VALUE', tone: 'soft' }, { text: 'INSTANT', tone: 'soft' }, { text: 'NO FEES', tone: 'soft' }],
      features: ['$100 digital gift card balance', 'Use online or in-store where the card is accepted', 'No fees and no expiry date', 'Delivered as a digital code'],
      delivery: 'The digital gift card code is sent by email.',
      guarantee: 'Balance checks are handled by the card issuer.'
    },
    {
      id: 'DRP-4250', cat: 'vouchers', value: '25,000', state: 'TX', style: 'Visa', scope: 'GLOBAL', name: 'App Store Credit',
      sub: 'Top-up code · $50 value · Region-free',
      desc: 'Top up an app store account in seconds. Good for apps, games, subscriptions and in-app purchases.',
      icon: 'phone', tone: 'tone-slate', old: 56, price: 47, left: 8,
      badges: [{ text: '$50 CREDIT', tone: 'soft' }, { text: 'REGION-FREE', tone: 'soft' }, { text: 'INSTANT', tone: 'soft' }],
      features: ['$50 app store credit', 'Region-free top-up code', 'Use on apps, games and in-app purchases', 'Redeem in a few taps'],
      delivery: 'Your top-up code is sent by email.',
      guarantee: 'App store region rules can vary. Check your account region before you buy.'
    },
    {
      id: 'DRP-4375', cat: 'vouchers', value: '75,000', state: 'CA', style: 'Master', scope: 'GLOBAL', name: 'Dining Experience Voucher',
      sub: 'Two-course meal for two · Valid for 6 months',
      desc: 'A two-course meal for two at a partner restaurant. A simple gift for birthdays, thank-yous and date nights.',
      icon: 'ticket', tone: 'tone-sand', old: 75, price: 62, left: 9,
      badges: [{ text: 'FOR TWO', tone: 'soft' }, { text: '6 MONTHS', tone: 'soft' }, { text: 'E-VOUCHER', tone: 'soft' }],
      features: ['Two-course meal for two people', 'Valid for 6 months from purchase', 'E-voucher delivered by email', 'Booking instructions included'],
      delivery: 'The e-voucher and booking steps are sent by email.',
      guarantee: 'Restaurant availability varies. Book early.'
    },
    {
      id: 'DRP-4412', cat: 'vouchers', value: '40,000', state: 'FL', style: 'Visa', scope: 'GLOBAL', name: 'Gaming Wallet Top-Up',
      sub: '$50 wallet credit · Instant code · Global',
      desc: 'Top up a gaming wallet and get straight back to the game. Works for add-ons, season passes and in-game items.',
      icon: 'play-circle', tone: 'tone-ink', old: 60, price: 45, left: 13,
      badges: [{ text: '$50 CREDIT', tone: 'soft' }, { text: 'GLOBAL', tone: 'soft' }, { text: 'INSTANT', tone: 'soft' }],
      features: ['$50 gaming wallet credit', 'Use for add-ons, season passes and in-game items', 'Redeem with a single digital code', 'No fees and no expiry date'],
      delivery: 'Your wallet top-up code is sent by email.',
      guarantee: 'Platform rules can vary. Check your account region before you buy.'
    },
    {
      id: 'DRP-4568', cat: 'vouchers', value: '30,000', state: 'OH', style: 'Visa', scope: 'GLOBAL', name: 'Streaming Gift Card',
      sub: '$50 gift card · Instant delivery · No fees',
      desc: 'Give the gift of a movie night. This $50 card covers a streaming plan or a stack of new releases.',
      icon: 'play-circle', tone: 'tone-rose', old: 55, price: 44, left: 20,
      badges: [{ text: '$50 VALUE', tone: 'soft' }, { text: 'NO FEES', tone: 'soft' }, { text: 'INSTANT', tone: 'soft' }],
      features: ['$50 streaming gift card', 'Use for a plan or new releases', 'Delivered as a digital code', 'No fees and no expiry date'],
      delivery: 'The gift card code is sent by email.',
      guarantee: 'Service availability varies by region.'
    },
    {
      id: 'DRP-4830', cat: 'vouchers', value: '200,000', state: 'NY', style: 'Master', scope: 'GLOBAL', name: 'Shopping Mall Card',
      sub: '$200 digital card · Instant delivery · No fees',
      desc: 'A $200 digital card for fashion, home and tech shops. One code, many ways to spend it.',
      icon: 'tag', tone: 'tone-sand', old: 200, price: 168, left: 7,
      badges: [{ text: '$200 VALUE', tone: 'soft' }, { text: 'GLOBAL', tone: 'soft' }, { text: 'NO FEES', tone: 'soft' }],
      features: ['$200 shopping mall card balance', 'Spend at partner fashion, home and tech shops', 'No fees and no expiry date', 'Delivered as a digital code'],
      delivery: 'The digital card code is sent by email.',
      guarantee: 'Participating shops vary by region.'
    },
    {
      id: 'DRP-2087', cat: 'subscriptions', value: '120,000', state: 'TX', style: 'Visa', scope: 'GLOBAL', name: 'Streaming Annual Pass',
      sub: '12 months · 4K UHD · Watch on 2 screens',
      desc: 'A full year of streaming without the monthly bill. Pick a title, press play, and enjoy crisp 4K on two screens at once.',
      icon: 'play-circle', tone: 'tone-ink', old: 145, price: 119, left: 18,
      badges: [{ text: '12 MONTHS', tone: 'soft' }, { text: '4K UHD', tone: 'soft' }, { text: 'INSTANT', tone: 'soft' }],
      features: ['12 months of access on one account', '4K UHD streaming on up to 2 screens', 'Works on smart TVs, phones, tablets and browsers', 'Activation link delivered by email'],
      delivery: 'An activation link is sent by email',
      guarantee: 'Your plan does not start until you activate it. Regional availability applies.'
    },
    {
      id: 'DRP-3310', cat: 'subscriptions', value: '300,000', state: 'CA', style: 'Master', scope: 'GLOBAL', name: 'Design Suite Pro',
      sub: '1-year license · 2 devices · Free updates',
      desc: 'Everything you need to design, edit and ship visuals: vector tools, photo editing and a full font library in one licence.',
      icon: 'pen', tone: 'tone-sand', old: 310, price: 249, left: 5,
      badges: [{ text: 'PRO LICENSE', tone: 'soft' }, { text: '2 DEVICES', tone: 'soft' }, { text: 'ALL UPDATES', tone: 'soft' }],
      features: ['1-year Pro licence for 2 devices', 'Vector, photo and layout tools included', 'All updates and new features during the term', 'Commercial use allowed'],
      delivery: 'Your licence key and setup steps are sent by email.',
      guarantee: 'The licence covers two devices. Support helps with activation if you get stuck.'
    },
    {
      id: 'DRP-3521', cat: 'subscriptions', value: '60,000', state: 'FL', style: 'Visa', scope: 'GLOBAL', name: 'Music Premium',
      sub: '6-month plan · Ad-free · Offline listening',
      desc: 'Six months of ad-free music with downloads for when the signal drops. Works on phones, laptops and smart speakers.',
      icon: 'music', tone: 'tone-rose', old: 86, price: 69, left: 24,
      badges: [{ text: '6 MONTHS', tone: 'soft' }, { text: 'AD-FREE', tone: 'soft' }, { text: 'INSTANT', tone: 'soft' }],
      features: ['6 months of ad-free listening', 'Offline downloads on up to 5 devices', 'High-quality audio streaming', 'Works on mobile, desktop and smart speakers'],
      delivery: 'A redeem link arrives by email',
      guarantee: 'Redeem within 30 days of purchase. The plan is for one account.'
    },
    {
      id: 'DRP-5108', cat: 'subscriptions', value: '100,000', state: 'NY', style: 'Master', scope: 'GLOBAL', name: 'Cloud Storage 1TB',
      sub: '12 months · 1 TB secure storage · 5 devices',
      desc: 'One terabyte of secure cloud space for photos, files and backups. Share folders with family or a small team.',
      icon: 'cloud', tone: 'tone-slate', old: 120, price: 96, left: 14,
      badges: [{ text: '1 TB', tone: 'soft' }, { text: '12 MONTHS', tone: 'soft' }, { text: '5 DEVICES', tone: 'soft' }],
      features: ['1 TB of secure cloud storage', '12-month plan', 'Sync across up to 5 devices', 'File sharing and backup history'],
      delivery: 'A plan code and setup guide are sent by email.',
      guarantee: 'Your plan starts when you activate it'
    },
    {
      id: 'DRP-5264', cat: 'subscriptions', value: '250,000', state: 'TX', style: 'Visa', scope: 'GLOBAL', name: 'Creative Cloud Pass',
      sub: '12 months · 20+ apps · 100 GB storage',
      desc: 'A year of creative apps for photography, design, video and illustration, with cloud storage to keep projects in sync.',
      icon: 'spark', tone: 'tone-rose', old: 260, price: 219, left: 6,
      badges: [{ text: 'ALL APPS', tone: 'soft' }, { text: '100 GB', tone: 'soft' }, { text: '12 MONTHS', tone: 'soft' }],
      features: ['12 months of access to 20+ creative apps', '100 GB of cloud storage', 'Works on desktop and mobile', 'Includes the latest feature updates'],
      delivery: 'Activation steps are sent by email.',
      guarantee: 'One account per pass'
    },
    {
      id: 'DRP-5480', cat: 'subscriptions', value: '150,000', state: 'OH', style: 'Visa', scope: 'GLOBAL', name: 'Security Suite',
      sub: '1-year protection · 5 devices · VPN included',
      desc: 'Protect up to five devices with real-time antivirus, a built-in VPN and safe browsing tools for the whole year.',
      icon: 'shield', tone: 'tone-ink', old: 150, price: 109, left: 11,
      badges: [{ text: '5 DEVICES', tone: 'soft' }, { text: 'VPN INCLUDED', tone: 'soft' }, { text: '1 YEAR', tone: 'soft' }],
      features: ['1-year protection for 5 devices', 'Real-time antivirus and ransomware shield', 'Built-in VPN for private browsing', 'Works on Windows, macOS, Android and iOS'],
      delivery: 'Your licence key and install guide are sent by email.',
      guarantee: 'Compatible with major platforms'
    },
    {
      id: 'DRP-5612', cat: 'subscriptions', value: '90,000', state: 'CA', style: 'Master', scope: 'GLOBAL', name: 'Fitness Pass',
      sub: '12 months · 500+ workouts · All devices',
      desc: 'A full year of guided workouts, training plans and progress tracking. Train at home, in the gym or on the move.',
      icon: 'bolt', tone: 'tone-red', old: 99, price: 49, left: 16,
      badges: [{ text: '12 MONTHS', tone: 'soft' }, { text: '500+ WORKOUTS', tone: 'soft' }, { text: 'INSTANT', tone: 'soft' }],
      features: ['12 months of unlimited workout classes', '500+ sessions for every level', 'Works on phones, tablets and smart TVs', 'Offline downloads for training on the move'],
      delivery: 'An activation code is sent by email.',
      guarantee: 'Your pass starts when you activate it'
    },
    {
      id: 'DRP-5744', cat: 'subscriptions', value: '110,000', state: 'FL', style: 'Visa', scope: 'GLOBAL', name: 'Language Learning Pro',
      sub: '12 months · 40+ languages · Offline lessons',
      desc: 'Learn at your own pace with short daily lessons in more than 40 languages, plus offline practice for travel.',
      icon: 'globe', tone: 'tone-slate', old: 120, price: 59, left: 10,
      badges: [{ text: '12 MONTHS', tone: 'soft' }, { text: '40+ LANGUAGES', tone: 'soft' }, { text: 'INSTANT', tone: 'soft' }],
      features: ['12 months of full access', 'Courses in more than 40 languages', 'Short lessons and offline practice', 'Progress tracking on mobile and desktop'],
      delivery: 'Your activation code is sent by email.',
      guarantee: 'One account per pass'
    }
  ];

  const DEFAULT_ITEM_LABEL = 'AVAILABLE VALUE';

  /* Category 2 default seed items: 3 sub-groups, 2 products each. */
  const CARD_INFO_PRODUCTS = [
    {
      id: 'DRP-6001', cat: 'card-info', seedGroup: 'card-info-prepaid', value: '45,000', state: 'OH', style: 'Master', scope: 'GLOBAL', name: 'Prepaid Reward Card 45,000 |OH|',
      sub: 'Prepaid reward card · Instant activation · Verified balance',
      desc: 'A prepaid reward card loaded with 45,000 |OH|. Activation is instant and the balance is verified before delivery.',
      icon: 'card', tone: 'tone-red', old: 235, price: 195, left: 12,
      badges: [{ text: 'INSTANT', tone: 'soft' }, { text: 'VERIFIED', tone: 'soft' }, { text: 'NO FEES', tone: 'soft' }],
      features: ['Prepaid reward card with 45,000 |OH| balance', 'Instant activation after payment', 'Balance verified before delivery', 'Digital code delivered'],
      delivery: 'The card code and activation steps are sent by email.',
      guarantee: 'If a code fails to activate, support will replace it'
    },
    {
      id: 'DRP-6002', cat: 'card-info', seedGroup: 'card-info-prepaid', value: '50,000', state: 'NY', style: 'Visa', scope: 'GLOBAL', name: 'Prepaid Reward Card 50,000 |NY|',
      sub: 'Prepaid reward card · Instant activation · Verified balance',
      desc: 'A prepaid reward card loaded with 50,000 |NY|. Activation is instant and the balance is verified before delivery.',
      icon: 'gift', tone: 'tone-rose', old: 250, price: 210, left: 10,
      badges: [{ text: 'INSTANT', tone: 'soft' }, { text: 'VERIFIED', tone: 'soft' }, { text: 'NO FEES', tone: 'soft' }],
      features: ['Prepaid reward card with 50,000 |NY| balance', 'Instant activation after payment', 'Balance verified before delivery', 'Digital code delivered'],
      delivery: 'The card code and activation steps are sent by email.',
      guarantee: 'If a code fails to activate, support will replace it'
    },
    {
      id: 'DRP-6003', cat: 'card-info', seedGroup: 'card-info-passes', value: '40,000', state: 'TX', style: 'Visa', scope: 'GLOBAL', name: 'Virtual Shopping Pass 40,000 |TX|',
      sub: 'Virtual shopping pass · Digital issue · Multi-store ready',
      desc: 'A virtual shopping pass with 40,000 |TX| credit. It is issued digitally and works across multiple stores.',
      icon: 'tag', tone: 'tone-slate', old: 225, price: 190, left: 14,
      badges: [{ text: 'DIGITAL', tone: 'soft' }, { text: 'MULTI-STORE', tone: 'soft' }, { text: 'INSTANT', tone: 'soft' }],
      features: ['Virtual shopping pass with 40,000 |TX| credit', 'Issued digitally after payment', 'Ready for multiple stores', 'Digital code delivered'],
      delivery: 'The pass code and setup steps are sent by email.',
      guarantee: 'If a pass fails to work, support will replace it'
    },
    {
      id: 'DRP-6004', cat: 'card-info', seedGroup: 'card-info-passes', value: '48,000', state: 'CA', style: 'Master', scope: 'GLOBAL', name: 'Virtual Shopping Pass 48,000 |CA|',
      sub: 'Virtual shopping pass · Digital issue · Multi-store ready',
      desc: 'A virtual shopping pass with 48,000 |CA| credit. It is issued digitally and works across multiple stores.',
      icon: 'ticket', tone: 'tone-sand', old: 245, price: 205, left: 9,
      badges: [{ text: 'DIGITAL', tone: 'soft' }, { text: 'MULTI-STORE', tone: 'soft' }, { text: 'INSTANT', tone: 'soft' }],
      features: ['Virtual shopping pass with 48,000 |CA| credit', 'Issued digitally after payment', 'Ready for multiple stores', 'Digital code delivered'],
      delivery: 'The pass code and setup steps are sent by email.',
      guarantee: 'If a pass fails to work, support will replace it'
    },
    {
      id: 'DRP-6005', cat: 'card-info', seedGroup: 'card-info-gift', value: '42,000', state: 'FL', style: 'Visa', scope: 'GLOBAL', name: 'Premium Gift Access 42,000 |FL|',
      sub: 'Premium gift access · Fast dispatch · 24/7 support',
      desc: 'Premium gift access with 42,000 |FL| value. Dispatch is fast and support is available at any hour.',
      icon: 'spark', tone: 'tone-ink', old: 230, price: 198, left: 11,
      badges: [{ text: 'FAST DISPATCH', tone: 'soft' }, { text: '24/7 SUPPORT', tone: 'soft' }, { text: 'PREMIUM', tone: 'soft' }],
      features: ['Premium gift access with 42,000 |FL| value', 'Fast dispatch after payment', 'Support available 24/7', 'Digital code delivered'],
      delivery: 'The access code and steps are sent by email.',
      guarantee: 'If a code fails to work, support will replace it'
    },
    {
      id: 'DRP-6006', cat: 'card-info', seedGroup: 'card-info-gift', value: '50,000', state: 'IL', style: 'Visa', scope: 'GLOBAL', name: 'Premium Gift Access 50,000 |IL|',
      sub: 'Premium gift access · Fast dispatch · 24/7 support',
      desc: 'Premium gift access with 50,000 |IL| value. Dispatch is fast and support is available at any hour.',
      icon: 'layers', tone: 'tone-red', old: 255, price: 210, left: 8,
      badges: [{ text: 'FAST DISPATCH', tone: 'soft' }, { text: '24/7 SUPPORT', tone: 'soft' }, { text: 'PREMIUM', tone: 'soft' }],
      features: ['Premium gift access with 50,000 |IL| value', 'Fast dispatch after payment', 'Support available 24/7', 'Digital code delivered'],
      delivery: 'The access code and steps are sent by email.',
      guarantee: 'If a code fails to work, support will replace it'
    }
  ];

  /* Category 7 default seed items: MY RULES, 11 sub-groups, 39 single-price items (old: 0). */
  const MY_RULES_GROUPS = [
    {
      id: 'my-rules-standard-passes', title: 'STANDARD ACCESS PASSES', sub: 'instant email delivery | verified codes',
      items: [['50,000', 'OH', 'Master', 205], ['45,000', 'NY', 'Visa', 195], ['40,000', 'TX', 'Visa', 185], ['38,000', 'CA', 'Master', 178], ['35,000', 'FL', 'Visa', 170]]
    },
    {
      id: 'my-rules-priority-vouchers', title: 'PRIORITY DIGITAL VOUCHERS', sub: 'fast dispatch | multi-region valid',
      items: [['52,000', 'IL', 'Visa', 210], ['46,000', 'GA', 'Master', 196], ['41,000', 'WA', 'Visa', 186], ['36,000', 'NJ', 'Master', 172]]
    },
    {
      id: 'my-rules-extended-credits', title: 'EXTENDED VALIDITY CREDITS', sub: '12-month warranty | instant key',
      items: [['48,000', 'PA', 'Master', 200], ['42,000', 'AZ', 'Visa', 188], ['34,000', 'MA', 'Visa', 168]]
    },
    {
      id: 'my-rules-verified-bundles', title: 'VERIFIED STORE BUNDLES', sub: 'multi-brand redemption | no expiry',
      items: [['49,000', 'VA', 'Visa', 202], ['44,000', 'CO', 'Master', 192], ['39,000', 'MI', 'Visa', 180], ['33,000', 'NC', 'Visa', 165]]
    },
    {
      id: 'my-rules-express-codes', title: 'EXPRESS MEMBER CODES', sub: 'digital issue | 24/7 support',
      items: [['47,000', 'TN', 'Master', 198], ['40,000', 'IN', 'Visa', 184], ['32,000', 'MO', 'Visa', 162]]
    },
    {
      id: 'my-rules-gold-tier', title: 'GOLD TIER REWARD PACKS', sub: 'high value | instant activation',
      items: [['51,000', 'MD', 'Visa', 208], ['46,000', 'WI', 'Master', 195], ['43,000', 'MN', 'Visa', 190], ['37,000', 'OR', 'Master', 175], ['31,000', 'SC', 'Visa', 160]]
    },
    {
      id: 'my-rules-shopping-credits', title: 'FLEXIBLE SHOPPING CREDITS', sub: 'online & in-store | verified balance',
      items: [['45,000', 'AL', 'Master', 194], ['39,000', 'LA', 'Visa', 182], ['35,000', 'KY', 'Visa', 170]]
    },
    {
      id: 'my-rules-digital-licenses', title: 'DIRECT DIGITAL LICENSES', sub: 'official key | multi-device support',
      items: [['50,000', 'OK', 'Visa', 204], ['44,000', 'CT', 'Master', 192], ['38,000', 'UT', 'Visa', 178], ['30,000', 'NV', 'Master', 158]]
    },
    {
      id: 'my-rules-starter-vouchers', title: 'STARTER VALUE VOUCHERS', sub: 'budget friendly | instant email',
      items: [['42,000', 'IA', 'Visa', 188], ['36,000', 'AR', 'Visa', 172]]
    },
    {
      id: 'my-rules-plus-member', title: 'PLUS MEMBER PRIVILEGES', sub: 'priority queue | verified code',
      items: [['48,000', 'KS', 'Master', 200], ['41,000', 'MS', 'Visa', 186], ['34,000', 'NE', 'Visa', 166]]
    },
    {
      id: 'my-rules-complete-suite', title: 'COMPLETE SUITE PASSES', sub: 'full library access | lifetime key',
      items: [['52,000', 'NM', 'Visa', 210], ['45,000', 'ID', 'Master', 195], ['37,000', 'HI', 'Visa', 175]]
    }
  ];

  const MY_RULES_ICONS = ['shield', 'card', 'gift', 'tag', 'ticket', 'spark', 'layers', 'play-circle', 'phone', 'pen', 'globe', 'music'];
  const MY_RULES_TONES = { Master: 'tone-red', Visa: 'tone-slate' };
  const MY_RULES_PRODUCTS = (function () {
    const list = [];
    MY_RULES_GROUPS.forEach(function (group, groupIndex) {
      group.items.forEach(function (spec, itemIndex) {
        const value = spec[0];
        const state = spec[1];
        const style = spec[2];
        const price = spec[3];
        const name = group.title + ' ' + value + ' |' + state + '|';
        list.push({
          id: 'DRP-' + (11001 + list.length), cat: 'my-rules', seedGroup: group.id, value: value, state: state, style: style, scope: 'GLOBAL', name: name,
          sub: group.sub + ' · ' + style + ' style',
          desc: name + ' is a digital item in MY RULES with ' + value + ' |' + state + '| available value. It arrives by email.',
          icon: MY_RULES_ICONS[(groupIndex + itemIndex) % MY_RULES_ICONS.length], tone: MY_RULES_TONES[style] || 'tone-red', old: 0, price: price, left: 20 - ((groupIndex + itemIndex) % 12),
          badges: [{ text: 'INSTANT', tone: 'soft' }, { text: 'VERIFIED', tone: 'soft' }, { text: style.toUpperCase(), tone: 'soft' }],
          features: ['Available value: ' + value + ' |' + state + '|', 'Instant digital delivery', style + ' style item', 'Single price: $' + price],
          delivery: 'The code is sent by email',
          guarantee: 'If a code fails to work, support will replace it'
        });
      });
    });
    return list;
  })();

  /* Category 8 default seed items: ELITE ACCESS COLLECTION, 18 sub-groups, 43 items (mixed single-price and discounted). */
  const ELITE_COLLECTION_GROUPS = [
    {
      id: 'elite-alpha-credits', title: 'ALPHA RETAIL CREDITS', sub: 'instant email delivery | verified',
      items: [['50,000', 'OH', 'Master', 240, 190], ['45,000', 'NY', 'Visa', 0, 195], ['40,000', 'TX', 'Visa', 215, 175]]
    },
    {
      id: 'elite-beta-passes', title: 'BETA DIGITAL PASSES', sub: 'digital dispatch | multi-store',
      items: [['52,000', 'CA', 'Visa', 0, 210], ['38,000', 'FL', 'Master', 200, 168]]
    },
    {
      id: 'elite-gamma-vouchers', title: 'GAMMA STORE VOUCHERS', sub: 'official key | 12-month validity',
      items: [['48,000', 'IL', 'Master', 250, 198], ['42,000', 'GA', 'Visa', 0, 185], ['35,000', 'WA', 'Visa', 0, 165]]
    },
    {
      id: 'elite-delta-codes', title: 'DELTA MEMBER CODES', sub: 'fast activation | 24/7 support',
      items: [['46,000', 'NJ', 'Visa', 230, 190], ['36,000', 'PA', 'Master', 0, 170]]
    },
    {
      id: 'elite-epsilon-licenses', title: 'EPSILON SUITE LICENSES', sub: 'multi-device | genuine code',
      items: [['55,000', 'AZ', 'Visa', 260, 205], ['44,000', 'MA', 'Master', 0, 192], ['34,000', 'VA', 'Visa', 190, 160]]
    },
    {
      id: 'elite-zeta-cloud', title: 'ZETA CLOUD CREDITS', sub: 'annual voucher | verified balance',
      items: [['49,000', 'CO', 'Master', 0, 202], ['39,000', 'MI', 'Visa', 210, 176]]
    },
    {
      id: 'elite-eta-streaming', title: 'ETA STREAMING PASSES', sub: 'instant issue | region free',
      items: [['50,000', 'NC', 'Visa', 245, 196], ['41,000', 'TN', 'Visa', 0, 182], ['33,000', 'IN', 'Master', 0, 158]]
    },
    {
      id: 'elite-theta-gaming', title: 'THETA GAMING TOP-UPS', sub: 'console & pc | instant code',
      items: [['47,000', 'MO', 'Master', 235, 195], ['37,000', 'MD', 'Visa', 0, 174]]
    },
    {
      id: 'elite-iota-software', title: 'IOTA SOFTWARE BUNDLES', sub: 'lifetime key | priority dispatch',
      items: [['51,000', 'WI', 'Visa', 0, 208], ['40,000', 'MN', 'Visa', 215, 180]]
    },
    {
      id: 'elite-kappa-shopping', title: 'KAPPA SHOPPING PACKS', sub: 'multi-brand valid | no expiry',
      items: [['48,000', 'OR', 'Master', 240, 192], ['43,000', 'SC', 'Visa', 0, 188], ['32,000', 'AL', 'Visa', 0, 155]]
    },
    {
      id: 'elite-lambda-mobile', title: 'LAMBDA MOBILE CREDITS', sub: 'global carrier | fast delivery',
      items: [['45,000', 'LA', 'Visa', 225, 189], ['35,000', 'KY', 'Master', 0, 168]]
    },
    {
      id: 'elite-mu-creative', title: 'MU CREATIVE PASSES', sub: 'design suite | instant email',
      items: [['52,000', 'OK', 'Master', 265, 210], ['41,000', 'CT', 'Visa', 0, 184], ['36,000', 'UT', 'Visa', 0, 172]]
    },
    {
      id: 'elite-nu-travel', title: 'NU TRAVEL VOUCHERS', sub: 'hotel & booking | verified code',
      items: [['49,000', 'NV', 'Visa', 0, 200], ['38,000', 'IA', 'Master', 210, 175]]
    },
    {
      id: 'elite-xi-learning', title: 'XI LEARNING CREDITS', sub: 'full course library | instant access',
      items: [['46,000', 'AR', 'Master', 235, 190], ['40,000', 'KS', 'Visa', 0, 180], ['31,000', 'MS', 'Visa', 0, 152]]
    },
    {
      id: 'elite-omicron-audio', title: 'OMICRON AUDIO PASSES', sub: 'family & solo | digital dispatch',
      items: [['44,000', 'NE', 'Visa', 0, 192], ['37,000', 'NM', 'Master', 205, 170]]
    },
    {
      id: 'elite-pi-workspace', title: 'PI WORKSPACE LICENSES', sub: 'team voucher | priority support',
      items: [['50,000', 'ID', 'Visa', 250, 200], ['39,000', 'HI', 'Master', 0, 178]]
    },
    {
      id: 'elite-rho-prepaid', title: 'RHO PREPAID BUNDLES', sub: 'flexible spend | verified balance',
      items: [['47,000', 'ME', 'Visa', 0, 196], ['34,000', 'NH', 'Visa', 195, 162]]
    },
    {
      id: 'elite-sigma-vip', title: 'SIGMA VIP REWARDS', sub: 'top tier | instant email code',
      items: [['53,000', 'RI', 'Master', 260, 208], ['42,000', 'DE', 'Visa', 0, 186]]
    }
  ];

  const ELITE_COLLECTION_ICONS = ['shield', 'card', 'gift', 'tag', 'ticket', 'spark', 'layers', 'play-circle', 'phone', 'pen', 'globe', 'music'];
  const ELITE_COLLECTION_TONES = { Master: 'tone-red', Visa: 'tone-slate' };
  const ELITE_COLLECTION_PRODUCTS = (function () {
    const list = [];
    ELITE_COLLECTION_GROUPS.forEach(function (group, groupIndex) {
      group.items.forEach(function (spec, itemIndex) {
        const value = spec[0];
        const state = spec[1];
        const style = spec[2];
        const old = spec[3];
        const price = spec[4];
        const name = group.title + ' ' + value + ' |' + state + '|';
        const priceFeature = old > price ? 'Price: $' + price + ' (was $' + old + ', -' + savePercent(old, price) + '%)' : 'Single price: $' + price;
        list.push({
          id: 'DRP-' + (12001 + list.length), cat: 'elite-collection', seedGroup: group.id, value: value, state: state, style: style, scope: 'GLOBAL', name: name,
          sub: group.sub + ' · ' + style + ' style',
          desc: name + ' is a digital item in ELITE ACCESS COLLECTION with ' + value + ' |' + state + '| available value. It arrives by email.',
          icon: ELITE_COLLECTION_ICONS[(groupIndex + itemIndex) % ELITE_COLLECTION_ICONS.length], tone: ELITE_COLLECTION_TONES[style] || 'tone-red', old: old, price: price, left: 20 - ((groupIndex + itemIndex) % 12),
          badges: [{ text: 'INSTANT', tone: 'soft' }, { text: 'VERIFIED', tone: 'soft' }, { text: style.toUpperCase(), tone: 'soft' }],
          features: ['Available value: ' + value + ' |' + state + '|', 'Instant digital delivery', style + ' style item', priceFeature],
          delivery: 'The code is sent by email',
          guarantee: 'If a code fails to work, support will replace it'
        });
      });
    });
    return list;
  })();

  /* Category 6 default seed items: PREMIUM DIGITAL BUNDLES, 1 sub-group, 26 single-price items (old: 0). */
  const PREMIUM_BUNDLE_GROUPS = [
    {
      id: 'premium-all-access', title: 'ALL-ACCESS STORE PASSES', sub: 'instant email dispatch | verified codes',
      items: [
        ['50,000', 'OH', 'Master', 205], ['48,000', 'NY', 'Visa', 198], ['45,000', 'TX', 'Visa', 192], ['52,000', 'CA', 'Master', 210],
        ['42,000', 'FL', 'Visa', 185], ['40,000', 'IL', 'Master', 180], ['38,000', 'GA', 'Visa', 175], ['46,000', 'PA', 'Visa', 195],
        ['36,000', 'WA', 'Master', 170], ['44,000', 'NJ', 'Visa', 190], ['35,000', 'AZ', 'Visa', 165], ['47,000', 'MA', 'Master', 196],
        ['39,000', 'NC', 'Visa', 178], ['49,000', 'VA', 'Visa', 202], ['41,000', 'CO', 'Master', 182], ['43,000', 'MI', 'Visa', 188],
        ['37,000', 'TN', 'Visa', 172], ['51,000', 'IN', 'Master', 208], ['34,000', 'MO', 'Visa', 162], ['45,000', 'MD', 'Visa', 194],
        ['33,000', 'WI', 'Master', 158], ['48,000', 'MN', 'Visa', 199], ['39,000', 'OR', 'Visa', 176], ['46,000', 'SC', 'Master', 195],
        ['42,000', 'AL', 'Visa', 186], ['50,000', 'NV', 'Master', 204]
      ]
    }
  ];

  const PREMIUM_BUNDLE_ICONS = ['layers', 'spark', 'gift', 'card', 'tag', 'ticket'];
  const PREMIUM_BUNDLE_TONES = { Master: 'tone-red', Visa: 'tone-slate' };
  const PREMIUM_BUNDLE_PRODUCTS = (function () {
    const list = [];
    PREMIUM_BUNDLE_GROUPS.forEach(function (group, groupIndex) {
      group.items.forEach(function (spec, itemIndex) {
        const value = spec[0];
        const state = spec[1];
        const style = spec[2];
        const price = spec[3];
        const name = group.title + ' ' + value + ' |' + state + '|';
        list.push({
          id: 'DRP-' + (10001 + list.length), cat: 'premium-bundles', seedGroup: group.id, value: value, state: state, style: style, scope: 'GLOBAL', name: name,
          sub: group.sub + ' · ' + style + ' style',
          desc: name + ' is a digital item in PREMIUM DIGITAL BUNDLES with ' + value + ' |' + state + '| available value. It arrives by email.',
          icon: PREMIUM_BUNDLE_ICONS[(groupIndex + itemIndex) % PREMIUM_BUNDLE_ICONS.length], tone: PREMIUM_BUNDLE_TONES[style] || 'tone-red', old: 0, price: price, left: 20 - ((groupIndex + itemIndex) % 12),
          badges: [{ text: 'INSTANT', tone: 'soft' }, { text: 'VERIFIED', tone: 'soft' }, { text: style.toUpperCase(), tone: 'soft' }],
          features: ['Available value: ' + value + ' |' + state + '|', 'Instant email dispatch', style + ' style item', 'Single price: $' + price],
          delivery: 'The code is sent by email',
          guarantee: 'If a code fails to work, support will replace it'
        });
      });
    });
    return list;
  })();

  /* Category 5 default seed items: RETAIL STORE VOUCHERS, 1 sub-group, 14 single-price items (old: 0). */
  const RETAIL_VOUCHER_GROUPS = [
    {
      id: 'retail-gift-passes', title: 'NATIONAL RETAIL GIFT PASSES', sub: 'instant digital code | multi-store valid',
      items: [
        ['50,000', 'OH', 'Master', 205], ['48,000', 'NY', 'Visa', 198], ['45,000', 'TX', 'Visa', 192], ['52,000', 'CA', 'Master', 210],
        ['42,000', 'FL', 'Visa', 185], ['40,000', 'IL', 'Master', 180], ['38,000', 'GA', 'Visa', 175], ['46,000', 'PA', 'Visa', 195],
        ['36,000', 'WA', 'Master', 170], ['44,000', 'NJ', 'Visa', 190], ['35,000', 'AZ', 'Visa', 165], ['47,000', 'MA', 'Master', 196],
        ['39,000', 'NC', 'Visa', 178], ['49,000', 'VA', 'Visa', 202]
      ]
    }
  ];

  const RETAIL_VOUCHER_ICONS = ['card', 'gift', 'tag', 'ticket', 'spark', 'layers'];
  const RETAIL_VOUCHER_TONES = { Master: 'tone-red', Visa: 'tone-slate' };
  const RETAIL_VOUCHER_PRODUCTS = (function () {
    const list = [];
    RETAIL_VOUCHER_GROUPS.forEach(function (group, groupIndex) {
      group.items.forEach(function (spec, itemIndex) {
        const value = spec[0];
        const state = spec[1];
        const style = spec[2];
        const price = spec[3];
        const name = group.title + ' ' + value + ' |' + state + '|';
        list.push({
          id: 'DRP-' + (9001 + list.length), cat: 'retail-vouchers', seedGroup: group.id, value: value, state: state, style: style, scope: 'GLOBAL', name: name,
          sub: group.sub + ' · ' + style + ' style',
          desc: name + ' is a digital item in RETAIL STORE VOUCHERS with ' + value + ' |' + state + '| available value. It arrives by email.',
          icon: RETAIL_VOUCHER_ICONS[(groupIndex + itemIndex) % RETAIL_VOUCHER_ICONS.length], tone: RETAIL_VOUCHER_TONES[style] || 'tone-red', old: 0, price: price, left: 20 - ((groupIndex + itemIndex) % 12),
          badges: [{ text: 'INSTANT', tone: 'soft' }, { text: 'MULTI-STORE', tone: 'soft' }, { text: style.toUpperCase(), tone: 'soft' }],
          features: ['Available value: ' + value + ' |' + state + '|', 'Instant digital code delivered by email', style + ' style item', 'Single price: $' + price],
          delivery: 'The code is sent by email',
          guarantee: 'If a code fails to work, support will replace it'
        });
      });
    });
    return list;
  })();

  /* Category 4 default seed item: MY ACCOUNT ACCESS, 1 sub-group, 1 single-price item (old: 0). */
  const ACCOUNT_ACCESS_PRODUCTS = [
    {
      id: 'DRP-8001', cat: 'account-access', seedGroup: 'account-access-passes', value: '50,000', state: 'OH', style: 'Master', scope: 'GLOBAL', name: 'Verified Member Pass 50,000 |OH|',
      sub: 'Verified member pass · Instant activation · Full access',
      desc: 'A verified member pass with 50,000 |OH| available value. Activation is instant and access is complete.',
      icon: 'shield', tone: 'tone-red', old: 0, price: 500, left: 10,
      badges: [{ text: 'INSTANT ACTIVATION', tone: 'soft' }, { text: 'FULL ACCESS', tone: 'soft' }, { text: 'VERIFIED', tone: 'soft' }],
      features: ['Verified member pass with 50,000 |OH| available value', 'Instant activation after payment', 'Full access included', 'Digital code delivered'],
      delivery: 'The pass code and activation steps are sent by email.',
      guarantee: 'If a code fails to activate, support will replace it'
    }
  ];

  /* Category 3 default seed items: OPEN WAYS, 12 sub-groups, single price only (old: 0). */
  const OPEN_WAYS_GROUPS = [
    {
      id: 'open-ways-retail', title: 'GLOBAL RETAIL PASSES', sub: 'instant email delivery | verified codes',
      items: [['50,000', 'OH', 'Master', 195], ['45,000', 'NY', 'Visa', 185], ['40,000', 'TX', 'Visa', 175], ['35,000', 'CA', 'Master', 160], ['30,000', 'FL', 'Visa', 145]]
    },
    {
      id: 'open-ways-software', title: 'PREMIUM SOFTWARE BUNDLES', sub: 'official license key | multi-device',
      items: [['60,000', 'IL', 'Visa', 205], ['48,000', 'GA', 'Master', 190], ['36,000', 'WA', 'Visa', 165], ['25,000', 'NJ', 'Master', 130]]
    },
    {
      id: 'open-ways-gaming', title: 'GAMING & CONSOLE CREDITS', sub: 'digital dispatch | region free',
      items: [['55,000', 'PA', 'Master', 200], ['42,000', 'AZ', 'Visa', 180], ['38,000', 'MA', 'Visa', 170], ['28,000', 'VA', 'Master', 140], ['20,000', 'CO', 'Visa', 115]]
    },
    {
      id: 'open-ways-streaming', title: 'STREAMING & MEDIA VOUCHERS', sub: '12-month access | instant activation',
      items: [['45,000', 'MI', 'Visa', 190], ['32,000', 'NC', 'Master', 155], ['24,000', 'TN', 'Visa', 125]]
    },
    {
      id: 'open-ways-cloud', title: 'CLOUD STORAGE & HOSTING CREDITS', sub: 'annual promo voucher | verified',
      items: [['50,000', 'IN', 'Master', 198], ['40,000', 'MO', 'Visa', 175], ['30,000', 'MD', 'Visa', 150], ['22,000', 'WI', 'Master', 120]]
    },
    {
      id: 'open-ways-commerce', title: 'E-COMMERCE GIFT CODES', sub: 'multi-brand balance | no expiry',
      items: [['48,000', 'MN', 'Visa', 192], ['34,000', 'OR', 'Visa', 160]]
    },
    {
      id: 'open-ways-creative', title: 'CREATIVE SUITE & DESIGN PASSES', sub: 'digital key | instant email',
      items: [['52,000', 'SC', 'Master', 202], ['38,000', 'AL', 'Visa', 170], ['26,000', 'LA', 'Visa', 135]]
    },
    {
      id: 'open-ways-mobile', title: 'MOBILE & DATA TOP-UP PACKS', sub: 'global carrier support | fast issue',
      items: [['44,000', 'KY', 'Master', 185], ['29,000', 'OK', 'Visa', 145]]
    },
    {
      id: 'open-ways-learning', title: 'DIGITAL LEARNING & COURSE PASSES', sub: 'full library access | lifetime key',
      items: [['50,000', 'CT', 'Visa', 195]]
    },
    {
      id: 'open-ways-travel', title: 'TRAVEL & BOOKING VOUCHERS', sub: 'hotel & flight credits | verified',
      items: [['60,000', 'UT', 'Master', 210], ['45,000', 'NV', 'Visa', 190], ['35,000', 'IA', 'Visa', 160]]
    },
    {
      id: 'open-ways-music', title: 'MUSIC & AUDIO SUBSCRIPTIONS', sub: 'family & solo plans | instant code',
      items: [['40,000', 'AR', 'Visa', 175], ['25,000', 'KS', 'Master', 130]]
    },
    {
      id: 'open-ways-enterprise', title: 'ENTERPRISE WORKSPACE CREDITS', sub: 'team license voucher | priority support',
      items: [['55,000', 'MS', 'Visa', 205]]
    }
  ];

  const OPEN_WAYS_TONES = { Master: 'tone-red', Visa: 'tone-slate' };
  const OPEN_WAYS_ICONS = ['card', 'gift', 'tag', 'ticket', 'spark', 'layers', 'play-circle', 'phone', 'pen', 'globe', 'music', 'shield'];
  const OPEN_WAYS_PRODUCTS = (function () {
    const list = [];
    OPEN_WAYS_GROUPS.forEach(function (group, groupIndex) {
      group.items.forEach(function (spec, itemIndex) {
        const value = spec[0];
        const state = spec[1];
        const style = spec[2];
        const price = spec[3];
        const name = group.title + ' ' + value + ' |' + state + '|';
        list.push({
          id: 'DRP-' + (7001 + list.length), cat: 'open-ways', seedGroup: group.id, value: value, state: state, style: style, scope: 'GLOBAL', name: name,
          sub: group.sub + ' · ' + style + ' style',
          desc: name + ' is a digital item in OPEN WAYS with ' + value + ' |' + state + '| available value. It arrives by email.',
          icon: OPEN_WAYS_ICONS[(groupIndex + itemIndex) % OPEN_WAYS_ICONS.length], tone: OPEN_WAYS_TONES[style] || 'tone-red', old: 0, price: price, left: 20 - ((groupIndex + itemIndex) % 12),
          badges: [{ text: 'INSTANT', tone: 'soft' }, { text: 'VERIFIED', tone: 'soft' }, { text: style.toUpperCase(), tone: 'soft' }],
          features: ['Available value: ' + value + ' |' + state + '|', 'Digital delivery to your email', style + ' style item', 'Single price: $' + price],
          delivery: 'The code is sent by email',
          guarantee: 'If a code fails to work, support will replace it'
        });
      });
    });
    return list;
  })();

  const CATEGORIES = [
    {
      id: 'vouchers', title: 'DIGITAL VOUCHERS', open: true,
      links: [
        { label: 'Product Guide', sheet: 'vouchers' },
        { label: 'Delivery Info', sheet: 'how-it-works' }
      ],
      groups: [
        { id: 'vouchers-main', icon: 'bank', title: 'GIFT CARDS & CREDITS', sub: 'instant delivery | verified codes' }
      ]
    },
    {
      id: 'card-info', title: 'MY CARD INFO', open: true,
      links: [
        { label: 'Card Guide', sheet: 'vouchers' },
        { label: 'Verification Info', sheet: 'trust' }
      ],
      groups: [
        { id: 'card-info-prepaid', icon: 'bank', title: 'PREPAID REWARD CARDS', sub: 'instant activation | verified balance' },
        { id: 'card-info-passes', icon: 'bank', title: 'VIRTUAL SHOPPING PASSES', sub: 'digital issue | multi-store ready' },
        { id: 'card-info-gift', icon: 'bank', title: 'PREMIUM GIFT ACCESS', sub: 'fast dispatch | 24/7 support' }
      ]
    },
    {
      id: 'open-ways', title: 'OPEN WAYS', open: true,
      links: [
        { label: 'Access Guide', sheet: 'how-to-buy' },
        { label: 'Terms & Info', sheet: 'terms' }
      ],
      groups: OPEN_WAYS_GROUPS.map(function (group) {
        return { id: group.id, icon: 'bank', title: group.title, sub: group.sub };
      })
    },
    {
      id: 'account-access', title: 'MY ACCOUNT ACCESS', open: true,
      links: [
        { label: 'Access Guide', sheet: 'how-to-buy' },
        { label: 'Support Info', sheet: 'support' }
      ],
      groups: [
        { id: 'account-access-passes', icon: 'bank', title: 'VERIFIED MEMBER PASSES', sub: 'instant activation | full access' }
      ]
    },
    {
      id: 'retail-vouchers', title: 'RETAIL STORE VOUCHERS', open: true,
      links: [
        { label: 'Store Guide', sheet: 'vouchers' },
        { label: 'Redemption Info', sheet: 'how-it-works' }
      ],
      groups: RETAIL_VOUCHER_GROUPS.map(function (group) {
        return { id: group.id, icon: 'bank', title: group.title, sub: group.sub };
      })
    },
    {
      id: 'premium-bundles', title: 'PREMIUM DIGITAL BUNDLES', open: true,
      links: [
        { label: 'Bundle Guide', sheet: 'how-to-buy' },
        { label: 'Activation Info', sheet: 'how-it-works' }
      ],
      groups: PREMIUM_BUNDLE_GROUPS.map(function (group) {
        return { id: group.id, icon: 'bank', title: group.title, sub: group.sub };
      })
    },
    {
      id: 'my-rules', title: 'MY RULES', open: true,
      links: [
        { label: 'Policy Guide', sheet: 'how-to-buy' },
        { label: 'Usage Terms', sheet: 'terms' }
      ],
      groups: MY_RULES_GROUPS.map(function (group) {
        return { id: group.id, icon: 'bank', title: group.title, sub: group.sub };
      })
    },
    {
      id: 'elite-collection', title: 'ELITE ACCESS COLLECTION', open: true,
      links: [
        { label: 'Catalog Guide', sheet: 'vouchers' },
        { label: 'Redemption Terms', sheet: 'how-it-works' }
      ],
      groups: ELITE_COLLECTION_GROUPS.map(function (group) {
        return { id: group.id, icon: 'bank', title: group.title, sub: group.sub };
      })
    }
  ];

  function stripParens(value) {
    const text = String(value == null ? '' : value).trim();
    if (text.charAt(0) === '(' && text.charAt(text.length - 1) === ')') return text.slice(1, -1).trim();
    return text;
  }

  function seedItem(product) {
    const copy = Object.assign({}, product);
    delete copy.seedGroup;
    copy.label = product.label || DEFAULT_ITEM_LABEL;
    return copy;
  }

  /* Default catalog: category 1 keeps its single sub-group, category 2 has three sub-groups, OPEN WAYS has twelve, MY ACCOUNT ACCESS has one, RETAIL STORE VOUCHERS has one. */
  function buildDefaultCatalog() {
    return {
      version: 7,
      categories: CATEGORIES.map(function (category) {
        const source = category.id === 'card-info' ? CARD_INFO_PRODUCTS : (category.id === 'open-ways' ? OPEN_WAYS_PRODUCTS : (category.id === 'account-access' ? ACCOUNT_ACCESS_PRODUCTS : (category.id === 'retail-vouchers' ? RETAIL_VOUCHER_PRODUCTS : (category.id === 'premium-bundles' ? PREMIUM_BUNDLE_PRODUCTS : (category.id === 'my-rules' ? MY_RULES_PRODUCTS : (category.id === 'elite-collection' ? ELITE_COLLECTION_PRODUCTS : PRODUCTS))))));
        return {
          id: category.id,
          title: category.title,
          open: Boolean(category.open),
          links: category.links.map(function (link) { return { label: link.label, sheet: link.sheet }; }),
          subGroups: category.groups.map(function (group) {
            const items = source
              .filter(function (product) { return category.id === 'card-info' || category.id === 'open-ways' || category.id === 'account-access' || category.id === 'retail-vouchers' || category.id === 'premium-bundles' || category.id === 'my-rules' || category.id === 'elite-collection' ? product.seedGroup === group.id : product.cat === category.id; })
              .map(seedItem);
            return {
              id: group.id,
              icon: group.icon,
              title: group.title,
              sub: stripParens(group.sub),
              items: items
            };
          })
        };
      })
    };
  }

  let catalogState = buildDefaultCatalog();
  let PRODUCT_MAP = {};

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */

  const $ = function (id) { return document.getElementById(id); };

  function icon(name, extraClass) {
    return '<svg class="icon' + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  function groupIconHTML() {
    return '<span class="bank-emoji" aria-hidden="true">\uD83C\uDFE6</span>';
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function balanceText(value) {
    return String(value == null ? '' : value).replace(/(\d),(?=\d)/g, "$1'");
  }

  function roundMoney(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }

  function money(value) {
    return '$' + Number(value).toFixed(2);
  }

  function priceLabel(value) {
    const amount = Math.round(Number(value) * 100) / 100;
    return '$' + (Number.isInteger(amount) ? String(amount) : amount.toFixed(2));
  }

  function savePercent(original, price) {
    if (!(Number(original) > 0)) return 0;
    return Math.round((1 - price / original) * 100);
  }

  function discountPercent(product) {
    if (!hasOriginalPrice(product)) return 0;
    if (!(Number(product.old) > Number(product.price))) return 0;
    return savePercent(product.old, product.price);
  }

  function hasOriginalPrice(product) {
    return Boolean(product) && isFinite(Number(product.old)) && Number(product.old) > 0;
  }

  function load(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      /* Storage can be blocked; the app still works for this visit. */
      return false;
    }
  }

  function pad2(value) {
    return String(value).padStart(2, '0');
  }

  function formatDropTime(hour) {
    return pad2(hour) + ':00';
  }

  /* Drop scheduling: -1 = instant, 0..2 = one of the daily drop times. */
  function normalizeDrop(value) {
    if (value === 0 || value === 1 || value === 2) return value;
    if (typeof value === 'string') {
      const match = /^drop([1-3])$/.exec(value.trim());
      if (match) return Number(match[1]) - 1;
      if (value === '0' || value === '1' || value === '2') return Number(value);
    }
    return -1;
  }

  function dropName(drop) {
    const index = normalizeDrop(drop);
    return index >= 0 && index < DROP_HOURS.length ? DROP_NAMES[index] : 'Instant';
  }

  function dropOptionLabel(drop) {
    return drop >= 0 && drop < DROP_HOURS.length
      ? DROP_NAMES[drop] + ' (' + formatDropTime(DROP_HOURS[drop]) + ')'
      : 'Instant (show now)';
  }

  function dropOptionsHTML(selected) {
    const current = normalizeDrop(selected);
    return [-1, 0, 1, 2].map(function (drop) {
      return '<option value="' + drop + '"' + (drop === current ? ' selected' : '') + '>' + esc(dropOptionLabel(drop)) + '</option>';
    }).join('');
  }

  /* A scheduled entry shows only from its drop time onward, in the visitor's own time zone. */
  function isDropReleased(drop, now, timeZone) {
    const index = normalizeDrop(drop);
    if (index < 0) return true;
    const parts = zonedParts(now, timeZone);
    return parts.hour >= DROP_HOURS[index];
  }

  /* When the next hidden entry appears, for example "today at 17:00". */
  function nextDropWhen(drops, now, timeZone) {
    const hidden = drops.filter(function (drop) {
      const index = normalizeDrop(drop);
      return index >= 0 && index < DROP_HOURS.length && !isDropReleased(index, now, timeZone);
    });
    if (!hidden.length) return '';
    const next = Math.min.apply(null, hidden.map(normalizeDrop));
    const parts = zonedParts(now, timeZone);
    const hour = DROP_HOURS[next];
    return (parts.hour < hour ? 'today' : 'tomorrow') + ' at ' + formatDropTime(hour);
  }

  function makeOrderId() {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let id = '';
    do {
      id = 'DRP-';
      if (window.crypto && window.crypto.getRandomValues) {
        const bytes = new Uint8Array(6);
        window.crypto.getRandomValues(bytes);
        for (let i = 0; i < bytes.length; i += 1) id += alphabet[bytes[i] % alphabet.length];
      } else {
        for (let i = 0; i < 6; i += 1) id += alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    } while (state.orders.some(function (order) { return order.id === id; }));
    return id;
  }

  function formatOrderDate(iso) {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      }).format(new Date(iso));
    } catch (error) {
      return '';
    }
  }

  /* ------------------------------------------------------------------------
     State: bag, promo, orders, drop-list email
     ------------------------------------------------------------------------ */

  const state = {
    cart: {},
    promo: null,
    orders: [],
    alertEmail: ''
  };

  function normalizeState() {
    const rawCart = load(STORAGE_KEYS.cart, {});
    const cart = {};
    if (rawCart && typeof rawCart === 'object' && !Array.isArray(rawCart)) {
      Object.keys(rawCart).forEach(function (id) {
        const product = PRODUCT_MAP[id];
        const qty = Math.floor(Number(rawCart[id]));
        if (product && qty >= 1) cart[id] = Math.min(product.left, qty);
      });
    }

    const rawPromo = load(STORAGE_KEYS.promo, null);
    const rawOrders = load(STORAGE_KEYS.orders, []);
    const rawAlert = load(STORAGE_KEYS.alert, '');

    state.cart = cart;
    state.promo = Object.keys(cart).length && typeof rawPromo === 'string' && PROMOS[rawPromo] ? rawPromo : null;
    state.orders = Array.isArray(rawOrders)
      ? rawOrders.filter(function (order) {
          return order && typeof order.id === 'string' && Array.isArray(order.items) && typeof order.total === 'number';
        })
      : [];
    state.alertEmail = typeof rawAlert === 'string' ? rawAlert : '';
  }

  function persistCart() {
    save(STORAGE_KEYS.cart, state.cart);
    save(STORAGE_KEYS.promo, state.promo);
  }

  function cartDetails() {
    const items = Object.keys(state.cart).map(function (id) {
      const product = PRODUCT_MAP[id];
      const qty = state.cart[id];
      return { product: product, qty: qty, lineTotal: roundMoney(product.price * qty) };
    }).filter(function (item) { return Boolean(item.product); });

    const count = items.reduce(function (sum, item) { return sum + item.qty; }, 0);
    const subtotal = roundMoney(items.reduce(function (sum, item) { return sum + item.product.price * item.qty; }, 0));
    const promo = state.promo && PROMOS[state.promo] ? PROMOS[state.promo] : null;
    const discount = promo ? roundMoney(subtotal * promo.percent / 100) : 0;

    return {
      items: items,
      count: count,
      subtotal: subtotal,
      promo: promo,
      discount: discount,
      total: roundMoney(subtotal - discount)
    };
  }

  const bagButton = $('bagButton');
  const bagCount = $('bagCount');

  function updateBagUI(bump) {
    const count = cartDetails().count;
    if (bagCount) bagCount.textContent = String(count);
    if (bagButton) bagButton.setAttribute('aria-label', 'Open bag, ' + count + (count === 1 ? ' item' : ' items'));
    if (bump && bagCount) {
      bagCount.classList.remove('bump');
      void bagCount.offsetWidth;
      bagCount.classList.add('bump');
    }
  }

  /* ------------------------------------------------------------------------
     Time zone + countdown engine
     ------------------------------------------------------------------------ */

  const DROP_FORMATTER_CACHE = {};
  const OFFSET_FORMATTER_CACHE = {};

  function isValidZone(timeZone) {
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: timeZone }).format(new Date());
      return true;
    } catch (error) {
      return false;
    }
  }

  function detectLocalZone() {
    try {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      return zone && isValidZone(zone) ? zone : 'UTC';
    } catch (error) {
      return 'UTC';
    }
  }

  function cityFromZone(timeZone) {
    if (!timeZone) return 'Local time';
    const parts = timeZone.split('/');
    const city = parts[parts.length - 1].replace(/_/g, ' ');
    if (city === 'UTC') return 'UTC';
    return city.replace(/\b[a-z]/g, function (letter) { return letter.toUpperCase(); });
  }

  function offsetLabel(date, timeZone) {
    try {
      let formatter = OFFSET_FORMATTER_CACHE[timeZone];
      if (!formatter) {
        formatter = new Intl.DateTimeFormat('en-US', { timeZone: timeZone, timeZoneName: 'shortOffset' });
        OFFSET_FORMATTER_CACHE[timeZone] = formatter;
      }
      const part = formatter.formatToParts(date).find(function (item) { return item.type === 'timeZoneName'; });
      const raw = part ? part.value : 'GMT';
      return raw === 'GMT' ? 'GMT+0' : raw;
    } catch (error) {
      return 'GMT+0';
    }
  }

  function zoneLabel(timeZone, date) {
    return cityFromZone(timeZone) + ' ' + offsetLabel(date, timeZone);
  }

  function zonedParts(date, timeZone) {
    let formatter = DROP_FORMATTER_CACHE[timeZone];
    if (!formatter) {
      formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timeZone,
        hourCycle: 'h23',
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      DROP_FORMATTER_CACHE[timeZone] = formatter;
    }
    const parts = {};
    formatter.formatToParts(date).forEach(function (part) {
      if (part.type !== 'literal') parts[part.type] = Number(part.value);
    });
    return {
      year: parts.year,
      month: parts.month,
      day: parts.day,
      hour: parts.hour % 24,
      minute: parts.minute,
      second: parts.second
    };
  }

  function zoneOffsetMs(date, timeZone) {
    const parts = zonedParts(date, timeZone);
    const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
    const timestamp = Math.floor(date.getTime() / 1000) * 1000;
    return asUtc - timestamp;
  }

  function wallTimeToUtc(year, month, day, hour, minute, timeZone) {
    const wall = Date.UTC(year, month - 1, day, hour, minute, 0);
    const firstOffset = zoneOffsetMs(new Date(wall), timeZone);
    let result = wall - firstOffset;
    const secondOffset = zoneOffsetMs(new Date(result), timeZone);
    if (secondOffset !== firstOffset) result = wall - secondOffset;
    return new Date(result);
  }

  function getDropOccurrences(now, timeZone) {
    const local = zonedParts(now, timeZone);
    return DROP_HOURS.map(function (hour, index) {
      const todayAt = wallTimeToUtc(local.year, local.month, local.day, hour, 0, timeZone);
      const isToday = todayAt.getTime() > now.getTime();
      const at = isToday ? todayAt : wallTimeToUtc(local.year, local.month, local.day + 1, hour, 0, timeZone);
      return { index: index, at: at, isToday: isToday };
    });
  }

  function earliestOccurrence(occurrences) {
    return occurrences.reduce(function (best, current) {
      return current.at.getTime() < best.at.getTime() ? current : best;
    }, occurrences[0]);
  }

  const LOCAL_ZONE = detectLocalZone();
  let selectedZone = LOCAL_ZONE;

  const tzSelect = $('timezoneSelect');
  const tzValue = $('tzValue');
  const scheduleList = $('scheduleList');
  const countdownTimer = $('countdownTimer');
  const cdHours = $('cdHours');
  const cdMinutes = $('cdMinutes');
  const cdSeconds = $('cdSeconds');

  function populateTimezones() {
    const now = new Date();
    const others = COMMON_ZONES.filter(function (zone) { return zone !== LOCAL_ZONE; });
    const localOption = '<option value="' + esc(LOCAL_ZONE) + '">' + esc(zoneLabel(LOCAL_ZONE, now)) + '</option>';
    const otherOptions = others.map(function (zone) {
      return '<option value="' + esc(zone) + '">' + esc(zoneLabel(zone, now)) + '</option>';
    }).join('');
    tzSelect.innerHTML = '<optgroup label="Your local time">' + localOption + '</optgroup>'
      + '<optgroup label="Other time zones">' + otherOptions + '</optgroup>';
    tzSelect.value = selectedZone;
  }

  function renderSchedule(now) {
    const occurrences = getDropOccurrences(now, selectedZone);

    scheduleList.innerHTML = occurrences.map(function (occurrence, index) {
      return '<li class="schedule-row"><span class="schedule-main"><span class="drop-name">' + DROP_NAMES[index] + '</span><span class="drop-dash">-</span><span class="drop-time">' + formatDropTime(DROP_HOURS[index]) + '</span></span></li>';
    }).join('');

    if (tzValue) tzValue.textContent = zoneLabel(selectedZone, now);
  }

  let lastDropKey = null;
  let lastScheduleDayKey = null;
  let lastDisplayedSeconds = null;
  let lastVisibilityKey = null;

  /* Which categories, sub-groups and items are visible right now in the selected zone. */
  function dropVisibilityKey(now) {
    const parts = [selectedZone];
    catalogState.categories.forEach(function (category) {
      parts.push(category.id + (isDropReleased(category.drop, now, selectedZone) ? '+' : '-'));
      (category.subGroups || []).forEach(function (group) {
        parts.push(group.id + (isDropReleased(group.drop, now, selectedZone) ? '+' : '-'));
        (group.items || []).forEach(function (item) {
          parts.push(item.id + (isDropReleased(item.drop, now, selectedZone) ? '+' : '-'));
        });
      });
    });
    return parts.join('|');
  }

  function refreshDropVisibility(now) {
    const key = dropVisibilityKey(now);
    if (key === lastVisibilityKey) return;
    const hadKey = lastVisibilityKey !== null;
    lastVisibilityKey = key;
    if (hadKey) renderAccordions();
  }

  function updateCountdown(force) {
    const now = new Date();
    const local = zonedParts(now, selectedZone);
    const occurrences = getDropOccurrences(now, selectedZone);
    const next = earliestOccurrence(occurrences);
    const nextTimestamp = next.at.getTime();
    const dropKey = selectedZone + '|' + nextTimestamp;
    const dayKey = selectedZone + '|' + local.year + '-' + local.month + '-' + local.day;
    const zoneChanged = lastDropKey !== null && lastDropKey.indexOf(selectedZone + '|') !== 0;

    if (dropKey !== lastDropKey) {
      if (lastDropKey !== null && !force && !zoneChanged) {
        showToast('A new drop is live now. Stock has been refreshed.');
      }
      lastDropKey = dropKey;
      renderSchedule(now);
      lastScheduleDayKey = dayKey;
    } else if (dayKey !== lastScheduleDayKey) {
      lastScheduleDayKey = dayKey;
      renderSchedule(now);
    }

    const totalSeconds = Math.max(0, Math.ceil((nextTimestamp - now.getTime()) / 1000));
    if (force || totalSeconds !== lastDisplayedSeconds) {
      lastDisplayedSeconds = totalSeconds;
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      cdHours.textContent = pad2(hours);
      cdMinutes.textContent = pad2(minutes);
      cdSeconds.textContent = pad2(seconds);
      countdownTimer.setAttribute('aria-label', hours + ' hours, ' + minutes + ' minutes, ' + seconds + ' seconds until the next drop');
    }

    refreshDropVisibility(now);
  }

  function handleTimezoneChange() {
    if (!isValidZone(tzSelect.value)) return;
    selectedZone = tzSelect.value;
    lastDropKey = null;
    lastScheduleDayKey = null;
    lastDisplayedSeconds = null;
    updateCountdown(true);
  }

  /* ------------------------------------------------------------------------
     Header banner + brand customizer
     ------------------------------------------------------------------------ */

  const BRAND_DEFAULTS = { name: 'DROP STORE', title: 'DROP STORE — Daily Digital Drops' };
  const NAV_DEFAULTS = {
    'how-to-buy': 'HOW TO BUY',
    'tutorials': 'TUTORIALS',
    'vouchers': 'VOUCHERS',
    'how-it-works': 'HOW IT WORKS',
    'terms': 'TERMS & RULES',
    'order-lookup': 'ORDER LOOKUP'
  };
  const NAV_KEYS = Object.keys(NAV_DEFAULTS);
  const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
  const AVIF_TYPE = 'image/avif';
  function isAvifFile(file) {
    return Boolean(file) && (file.type === AVIF_TYPE || /\.avif$/i.test(file.name || ''));
  }
  function isAllowedImageFile(file, allowedTypes) {
    return Boolean(file) && (allowedTypes.indexOf(file.type) !== -1 || isAvifFile(file));
  }
  const brandState = { name: BRAND_DEFAULTS.name, title: BRAND_DEFAULTS.title, banner: '', logo: '', footer: '', favicon: '', telegram: DEFAULT_TELEGRAM, telegram2: '', nav: Object.assign({}, NAV_DEFAULTS) };

  const FAVICON_DEFAULT = 'favicon.svg';
  const brandLink = $('brandLink');
  const brandText = $('brandText');
  const brandLine1 = $('brandLine1');
  const brandLine2 = $('brandLine2');
  const brandLogoImg = $('brandLogoImg');
  const faviconLink = document.querySelector('link[rel="icon"]');
  const brandNameInput = $('brandNameInput');
  const customizeToggle = $('customizeToggle');
  const customizer = $('customizer');
  const customizerPanel = $('customizerPanel');
  const customizerClose = $('customizerClose');
  const customizerStatus = $('customizerStatus');
  const customizerBackdrop = $('customizerBackdrop');
  const brandResetAll = $('brandResetAll');
  const customizeOpeners = Array.prototype.slice.call(document.querySelectorAll('[data-customize-open]'));
  const bannerInput = $('bannerInput');
  const bannerPreview = $('bannerPreview');
  const logoInput = $('logoInput');
  const logoPreview = $('logoPreview');
  const logoPreviewImg = $('logoPreviewImg');
  const logoUploadTitle = $('logoUploadTitle');
  const bottomFooterImg = $('bottomFooterImg');

  function isImageData(value) {
    return typeof value === 'string' && /^data:image\//i.test(value);
  }

  function loadBrand() {
    const raw = load(STORAGE_KEYS.brand, null);
    if (!raw || typeof raw !== 'object') return;
    if (typeof raw.name === 'string' && raw.name.trim()) brandState.name = raw.name.slice(0, 20);
    if (typeof raw.title === 'string' && raw.title.trim()) brandState.title = raw.title.slice(0, 80);
    if (isImageData(raw.banner)) brandState.banner = raw.banner;
    if (isImageData(raw.favicon)) brandState.favicon = raw.favicon;
    if (isImageData(raw.logo)) brandState.logo = raw.logo;
    if (isImageData(raw.footer)) brandState.footer = raw.footer;
    if (typeof raw.telegram === 'string' && /^[A-Za-z0-9_]{3,32}$/.test(raw.telegram)) brandState.telegram = raw.telegram;
    if (typeof raw.telegram2 === 'string' && /^[A-Za-z0-9_]{3,32}$/.test(raw.telegram2)) brandState.telegram2 = raw.telegram2;
    if (raw.nav && typeof raw.nav === 'object') {
      NAV_KEYS.forEach(function (key) {
        if (typeof raw.nav[key] === 'string' && raw.nav[key].trim()) brandState.nav[key] = cleanText(raw.nav[key], 24);
      });
    }
  }

  function persistBrand() {
    try {
      window.localStorage.setItem(STORAGE_KEYS.brand, JSON.stringify(brandState));
      if (liveSaveReady) scheduleLiveSave();
      return true;
    } catch (error) {
      return false;
    }
  }

  function splitBrandName(name) {
    const words = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return ['YOUR', 'BRAND'];
    if (words.length === 1) return [words[0], ''];
    return [words[0], words.slice(1).join(' ')];
  }

  function storeTitle(displayName) {
    const custom = String(brandState.title || '').trim();
    if (custom) return custom;
    return (displayName || brandState.name.trim() || 'DROP STORE') + ' — Daily Digital Drops';
  }

  function applyNavLabels() {
    const tiles = document.querySelectorAll('.quick-nav .nav-tile');
    Array.prototype.forEach.call(tiles, function (tile) {
      const key = tile.getAttribute('data-page');
      const labelNode = tile.querySelector('.nav-label');
      if (!labelNode || !key || !NAV_DEFAULTS[key]) return;
      const value = brandState.nav && brandState.nav[key] ? brandState.nav[key] : NAV_DEFAULTS[key];
      labelNode.textContent = value;
      labelNode.classList.toggle('is-custom', value !== NAV_DEFAULTS[key]);
    });
  }

  function applyBrand(skipInput) {
    const displayName = brandState.name.trim() || 'YOUR BRAND';
    const lines = splitBrandName(displayName);
    const hasLogo = Boolean(brandState.logo);

    brandLine1.textContent = lines[0];
    brandLine2.textContent = lines[1];
    brandLine2.hidden = !lines[1];
    brandText.hidden = hasLogo;
    brandLink.classList.toggle('brand--image', hasLogo);
    brandLink.classList.toggle('brand--text', !hasLogo);
    brandLink.setAttribute('aria-label', displayName);

    if (hasLogo) {
      brandLogoImg.src = brandState.logo;
      brandLogoImg.hidden = false;
    } else {
      brandLogoImg.hidden = true;
      brandLogoImg.removeAttribute('src');
    }

    heroBgImg.src = brandState.banner || 'marble.svg';
    if (bottomFooterImg) bottomFooterImg.src = brandState.footer || 'footer-default.svg';
    bannerPreview.style.backgroundImage = brandState.banner ? 'url("' + brandState.banner + '")' : '';
    if (brandResetAll) brandResetAll.disabled = !brandState.banner && !hasLogo;

    logoUploadTitle.textContent = hasLogo ? 'Custom logo added' : 'No logo uploaded';
    logoPreview.classList.toggle('has-image', hasLogo);
    logoPreviewImg.hidden = !hasLogo;
    if (hasLogo) logoPreviewImg.src = brandState.logo;
    else logoPreviewImg.removeAttribute('src');

    if (!skipInput && brandNameInput) brandNameInput.value = brandState.name;
    Array.prototype.forEach.call(document.querySelectorAll('[data-brand-name]'), function (node) {
      node.textContent = displayName;
    });
    applyNavLabels();
    updateFaviconFallback();
    const activePageTitle = typeof pageKeyFromHash === 'function' && isInfoPageKey(pageKeyFromHash()) ? getInfoPage(pageKeyFromHash()).title : '';
    document.title = activePageTitle ? activePageTitle + ' — ' + displayName : storeTitle(displayName);
  }

  function setCustomizerStatus(message, isError) {
    if (!customizerStatus) return;
    if (!message) {
      customizerStatus.hidden = true;
      customizerStatus.textContent = '';
      return;
    }
    customizerStatus.textContent = message;
    customizerStatus.classList.toggle('is-error', Boolean(isError));
    customizerStatus.hidden = false;
  }

  let customizerOpener = null;

  function setCustomizerOpen(open, opener) {
    if (!customizerPanel) return;
    if (open && opener) customizerOpener = opener;
    customizerPanel.hidden = !open;
    if (customizerBackdrop) customizerBackdrop.hidden = !open;
    document.body.classList.toggle('has-header-modal', Boolean(open));
    if (open) {
      setCustomizerStatus('', false);
      if (customizerClose) customizerClose.focus();
    } else if (customizerOpener && typeof customizerOpener.focus === 'function') {
      customizerOpener.focus();
      customizerOpener = null;
    }
  }

  function readFileAsDataURL(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result)); };
      reader.onerror = function () { reject(new Error('Could not read that file. Try another image.')); };
      reader.readAsDataURL(file);
    });
  }

  function loadImageElement(src) {
    return new Promise(function (resolve, reject) {
      const image = new Image();
      image.onload = function () { resolve(image); };
      image.onerror = function () { reject(new Error('Could not open that image. Try a JPG, PNG, WebP or AVIF file.')); };
      image.src = src;
    });
  }

  async function prepareImage(file, maxWidth, maxHeight, outputType) {
    if (!file || (!/^image\//.test(file.type) && !isAvifFile(file))) throw new Error('Choose an image file.');
    if (file.size > MAX_IMAGE_BYTES) throw new Error('That image is over 8 MB. Choose a smaller file.');
    let source = await readFileAsDataURL(file);
    if (isAvifFile(file) && !/^data:image\/avif[;,]/i.test(source)) {
      source = source.replace(/^data:[^;,]*[;,]/i, 'data:image/avif;');
    }
    if (file.type === 'image/svg+xml') return source;

    let image;
    try {
      image = await loadImageElement(source);
    } catch (error) {
      if (isAvifFile(file)) throw new Error('This browser cannot open AVIF files. Save the picture as JPG or PNG and try again.');
      throw error;
    }
    const scale = Math.min(1, maxWidth / image.naturalWidth, maxHeight / image.naturalHeight);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    if (!context) return source;
    if (outputType === 'image/jpeg') {
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL(outputType, 0.84);
  }

  async function handleImageUpload(input, kind) {
    const file = input.files && input.files[0];
    if (!file) return;
    const isBanner = kind === 'banner';
    const allowedTypes = isBanner ? ['image/jpeg', 'image/png', 'image/webp'] : ['image/png', 'image/svg+xml', 'image/webp'];
    if (allowedTypes.indexOf(file.type) === -1) {
      setCustomizerStatus(isBanner ? 'Choose a JPG, PNG or WebP image for the banner.' : 'Choose a PNG, SVG or WebP image for the logo.', true);
      input.value = '';
      return;
    }
    const previousImage = isBanner ? brandState.banner : brandState.logo;
    setCustomizerStatus(isBanner ? 'Preparing banner…' : 'Preparing logo…', false);
    input.disabled = true;

    try {
      const dataUrl = isBanner
        ? await prepareImage(file, 1600, 360, 'image/jpeg')
        : await prepareImage(file, 360, 160, 'image/png');
      if (isBanner) {
        brandState.banner = dataUrl;
      } else {
        brandState.logo = dataUrl;
      }
      if (!persistBrand()) {
        brandState.banner = isBanner ? previousImage : brandState.banner;
        brandState.logo = isBanner ? brandState.logo : previousImage;
        throw new Error('The browser could not save this image. Try a smaller image.');
      }
      applyBrand();
      setCustomizerStatus(isBanner ? 'Banner saved.' : 'Logo saved.', false);
    } catch (error) {
      setCustomizerStatus((error && error.message) || 'Could not use that image. Try another file.', true);
    } finally {
      input.disabled = false;
      input.value = '';
    }
  }

  function initBrandCustomizer() {
    loadBrand();
    if (customizerPanel) {
      applyBrand();

      customizeOpeners.forEach(function (button) {
        button.addEventListener('click', function () { setCustomizerOpen(true, button); });
      });
      if (customizeToggle) customizeToggle.addEventListener('click', function () {
        setCustomizerOpen(Boolean(customizerPanel && customizerPanel.hidden), customizeToggle);
      });
      if (customizerBackdrop) {
        customizerBackdrop.addEventListener('click', function () { setCustomizerOpen(false); });
      }
      customizerClose.addEventListener('click', function () { setCustomizerOpen(false); });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && customizerPanel && !customizerPanel.hidden) setCustomizerOpen(false);
      });

      brandNameInput.addEventListener('input', function () {
        brandState.name = brandNameInput.value.slice(0, 20);
        applyBrand(true);
        if (!persistBrand()) setCustomizerStatus('Brand text could not be saved in this browser.', true);
        else if (!customizerStatus.hidden) setCustomizerStatus('', false);
      });
      brandNameInput.addEventListener('blur', function () {
        if (!brandState.name.trim()) brandState.name = BRAND_DEFAULTS.name;
        else brandState.name = brandState.name.replace(/\s+/g, ' ').trim();
        applyBrand();
        persistBrand();
      });

      bannerInput.addEventListener('change', function () { handleImageUpload(bannerInput, 'banner'); });
      logoInput.addEventListener('change', function () { handleImageUpload(logoInput, 'logo'); });

      brandResetAll.addEventListener('click', function () {
        brandState.banner = '';
        brandState.logo = '';
        brandState.name = BRAND_DEFAULTS.name;
        brandState.title = BRAND_DEFAULTS.title;
        persistBrand();
        applyBrand();
        setCustomizerStatus('Header reset to the default marble banner and brand text.', false);
      });
    } else {
      applyBrand();
    }
  }

  /* ------------------------------------------------------------------------
     Toast + clipboard
     ------------------------------------------------------------------------ */

  const toast = $('toast');
  const toastText = $('toastText');
  let toastTimer = null;

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* Fall through to the textarea method. */
    }
    try {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.top = '0';
      helper.style.left = '-9999px';
      document.body.appendChild(helper);
      helper.focus();
      helper.select();
      const copied = document.execCommand('copy');
      helper.remove();
      return copied;
    } catch (error) {
      return false;
    }
  }

  /* ------------------------------------------------------------------------
     Catalog rendering and accordions
     ------------------------------------------------------------------------ */

  const accordionList = $('accordionList');

  const STYLE_TONES = { Visa: 'visa', Master: 'master' };
  const STYLE_OPTIONS = ['Visa', 'Master'];
  const STYLE_ICON = '\uD83D\uDCB3';
  /* Old tag names stored in saved catalogs map to the card names. */
  const STYLE_ALIASES = { Dull: 'Visa', Smart: 'Master', Vibrant: 'Visa', Verve: 'Visa' };
  function normalizeStyle(value) {
    if (STYLE_TONES[value]) return value;
    return STYLE_ALIASES[value] || 'Visa';
  }
  function styleLabel(value) {
    return value + ' ' + STYLE_ICON;
  }
  const INFO_TARGETS = [
    { value: 'how-to-buy', label: 'How to buy' },
    { value: 'tutorials', label: 'Tutorials' },
    { value: 'vouchers', label: 'Product guide (vouchers)' },
    { value: 'how-it-works', label: 'Delivery info (how it works)' },
    { value: 'terms', label: 'Terms & rules' },
    { value: 'trust', label: 'Why shop with us' },
    { value: 'order-lookup', label: 'Order lookup' },
    { value: 'support', label: 'Live support' },
    { value: 'community', label: 'Community' }
  ];
  const INFO_PAGE_KEYS = ['how-to-buy', 'tutorials', 'vouchers', 'community', 'how-it-works', 'terms', 'order-lookup', 'trust'];
  const ARTICLE_PAGE_KEYS = ['tutorials', 'vouchers', 'community', 'how-it-works', 'trust'];
  function isArticlePage(key) {
    return ARTICLE_PAGE_KEYS.indexOf(key) !== -1;
  }
  const INFO_PAGE_LABELS = {
    'how-to-buy': 'How to buy',
    'tutorials': 'Tutorials',
    'vouchers': 'Vouchers',
    'community': 'Community',
    'how-it-works': 'How it works',
    'terms': 'Terms & rules',
    'order-lookup': 'Order lookup',
    'trust': 'Why shop with us'
  };
  const INFO_PAGE_DEFAULTS = {
    'how-to-buy': {
      subheading: 'HOW TO ORDER FROM OUR STORE:',
      title: 'How to buy',
      lead: 'Follow these simple steps to browse, copy item details, and order on Telegram.',
      images: ['', ''],
      items: [
        { heading: 'Browse a category and pick your item', text: 'Open any category and tap a product to see its details, price and state code.' },
        { heading: 'Tap Copy to copy the item details', text: 'Tap Copy on the product to copy the full item details to your clipboard.' },
        { heading: 'Tap Buy to open Telegram', text: 'Tap Buy to open Telegram with your order details ready in the chat. You can also open Telegram and paste the copied details there yourself.' },
        { heading: 'Paste the details and confirm availability', text: 'Paste the copied details into the Telegram chat. Support checks that the item is in stock and confirms your order.' },
        { heading: 'Complete your order', text: 'Follow the payment steps support sends in chat. After payment is confirmed, your digital item is delivered to you on Telegram.' }
      ]
    },
    'tutorials': {
      subheading: 'STEP-BY-STEP TUTORIALS:',
      title: 'Tutorials',
      lead: 'Short guides for the things people ask about most.',
      body: '## Copy and buy an item\n\nOpen a category, tap an item, then tap **Copy** to copy the details or **Buy** to open Telegram with the details ready.\n\n## Redeem a gift voucher\n\n- Add your item to the bag first\n- Paste your voucher code in the promo field\n- Check that the new total shows before you pay\n\n## Activate a subscription\n\nOpen the activation link or code from your order. Sign in to the account you want to use, enter the code, then confirm the plan length.\n\n## Change your drop time zone\n\nOpen the **Time Zone** card at the top of the store and pick your city. The countdown and drop times update at once.\n\n## Find your order\n\nOpen Order Lookup from the top menu. Enter the order number and the email used at checkout.\n\n> Need a hand? Open **Live Support** on Telegram and send your order number.',
      images: ['', ''],
      items: [
        { heading: 'Copy and buy an item', text: 'Open a category, tap an item, then tap Copy to copy the details or Buy to open Telegram with the details ready.' },
        { heading: 'Redeem a gift voucher', text: 'Add your item to the bag, then paste your voucher code in the promo field at checkout.' },
        { heading: 'Activate a subscription', text: 'Open the activation link or code from your order. Sign in to the account you want to use, enter the code, then confirm the plan length.' },
        { heading: 'Change your drop time zone', text: 'Open the Time Zone card at the top of the store and pick your city. The countdown and drop times update at once.' },
        { heading: 'Find your order', text: 'Open Order Lookup from the top menu. Enter the order number and the email used at checkout.' }
      ]
    },
    'vouchers': {
      subheading: 'DIGITAL VOUCHERS:',
      title: 'Vouchers',
      lead: 'Prepaid codes for the services you already use, picked and checked by me.',
      body: '## What a voucher is\n\nA voucher is a digital code with a set value. You buy it like any other item, and you use it on the service it is made for.\n\n## How it works\n\n- Open **Digital Vouchers** and pick the voucher you want\n- Order it like any other item. Pay me on Telegram as I direct\n- I send your code on Telegram right after payment. Keep it safe\n- Use the code on the service it is for, or message me and I will show you how\n\n> I check every voucher before I send it. If a code does not work, message me and I will send a working one.\n\n**Need a hand?** *Message me on Live Support on Telegram. I will help you.*',
      items: [
        { heading: 'Digital vouchers', text: 'A voucher is a digital code with a set value. Find them under Digital Vouchers.' },
        { heading: 'How it works', text: 'Order a voucher like any other item. I send your code on Telegram right after payment.' },
        { heading: 'If a code fails', text: 'Message me on Telegram with your order number. I will check it and send a working code.' }
      ]
    },
    'how-it-works': {
      subheading: 'HOW OUR STORE WORKS:',
      title: 'How it works',
      lead: 'The store runs on a simple rhythm: limited stock, three drops a day, one live countdown.',
      body: '## Three drops, every day\n\nStock refreshes at **14:00**, **17:00** and **20:00** in the time zone you choose. Every drop brings *new prices and limited quantities*.\n\n> The countdown always points to the next drop. When it reaches zero, it resets to the following drop by itself.\n\n## Good to know\n\n- **Times follow your zone** — *Pick your city in the Time Zone card. The schedule, timer and next-drop label all update for that zone.*\n- **The timer keeps you ready** — *Watch the countdown at the top of the store to catch the next drop.*\n- **Digital delivery, no shipping** — *Every item is a code, voucher or subscription. It arrives by email after payment. Nothing is shipped.*\n\n**Questions?** *Open Live Support on Telegram and our team will help you.*',
      items: [
        { heading: 'Three drops, every day', text: 'Stock refreshes at 14:00, 17:00 and 20:00 in the time zone you choose. Every drop brings new prices and limited quantities.' },
        { heading: 'The timer keeps you ready', text: 'The countdown always points to the next drop. When it reaches zero, it resets to the following drop by itself.' },
        { heading: 'Times follow your zone', text: 'Pick your city in the Time Zone card. The schedule, timer and next-drop label all update for that zone.' },
        { heading: 'Digital delivery, no shipping', text: 'Every item is a code, voucher or subscription. It arrives by email after payment. Nothing is shipped.' }
      ]
    },
    'terms': {
      subheading: 'STORE TERMS & RULES',
      title: 'Terms & rules',
      lead: 'Please read these store rules before you place an order.',
      items: [
        { heading: '1. Order Verification', text: 'All orders are checked in Telegram before payment. Support confirms that the item is in stock and that the price is correct.' },
        { heading: '1.1. Delivery Guarantee', text: 'Every paid order is delivered on Telegram. Digital items are sent as codes, vouchers or account details as described on the product page.' },
        { heading: '1.2. Support & Replacements', text: 'If a code does not work, contact support on Telegram with your order number. A working replacement is sent after we check the issue.' },
        { heading: '2. Payment & Pricing', text: 'Prices are in US dollars and can change at each drop. Payment is completed on Telegram as support directs, before delivery.' },
        { heading: '2.1. Promo Codes', text: 'Use one promo code per order. Codes cannot be exchanged for cash or combined unless stated.' },
        { heading: '3. Product Use', text: 'Products are for personal use only. Do not resell, share or publish codes and account details.' },
        { heading: '3.1. Refunds', text: 'Digital codes are final sale once shared. If an item does not work, support will replace it instead of a refund.' },
        { heading: '4. Drop Times & Time Zones', text: 'Drop times follow the time zone you choose and adjust for daylight saving where that zone uses it.' },
        { heading: '4.1. Changes to These Rules', text: 'These rules can be updated at any time. The latest version on this page applies to every new order.' }
      ]
    },
    'order-lookup': {
      subheading: 'FIND YOUR ORDER:',
      title: 'Order lookup',
      lead: 'Enter the order number from your confirmation and the email used at checkout.',
      items: [
        { heading: 'Find your order', text: 'Type your order number and email below, then tap Find my order.' },
        { heading: 'Order history', text: 'Past orders placed in this browser are saved here for quick lookup.' }
      ]
    },
    'trust': {
      subheading: 'WHY SHOP WITH US:',
      title: 'Why shop with us',
      lead: 'Here is why you can trust this store and shop with confidence.',
      body: '## Every item is checked first\n\nEach item is checked before it goes live. You see the available value, the state and the price before you order, so you know exactly what you pay for.\n\n## Clear prices, no surprises\n\n- The price you see is the price you pay\n- Prices are in US dollars and can change at each drop\n- Check the item and the total in Telegram, then pay as support directs\n- Pay with **Visa 💳** or **Master 💳**\n- If a code does not work, support sends a working replacement\n\n## Real help, real people\n\n- **Read first** — the Tutorials page has step-by-step guides on how to buy, pay and use your code\n- **Ask the admin** — open Live Support on Telegram and send your question\n- **Track your order** — use Order Lookup with your order number and email\n\n> You do not have to guess. Read the guide, ask the admin, and order only when you feel sure.',
      items: [
        { heading: 'Every item is checked first', text: 'Each item is checked before it goes live. You see the available value, the state and the price before you order.' },
        { heading: 'Real help, real people', text: 'Read the Tutorials page for step-by-step guides, or open Live Support on Telegram to ask the admin.' }
      ]
    },
    'community': {
      subheading: 'JOIN THE COMMUNITY:',
      title: 'Community',
      lead: 'Get a nudge before each drop and share the store with friends.',
      body: '## Never miss a drop\n\nJoin the drop list below and get an email before each drop opens. Stock is limited, so an early visit helps.\n\n## Share the store\n\nKnow a friend who wants the same drops? Tap **Copy link** below and send the store to them.\n\n> Drops run every day at **14:00**, **17:00** and **20:00** in the time zone you choose.\n\n## Talk to support\n\nQuestions about a drop, an order or a code? Open **Live Support** on Telegram. Send your order number so support can help you faster.\n\n- **Drop reminders** — *Join the drop list and get one email before each drop.*\n- **Share the store** — *Send the store link to a friend in one tap.*\n- **Order help** — *Keep your order number ready when you contact support.*',
      items: [
        { heading: 'Never miss a drop', text: 'Join the drop list below and get an email before each drop opens.' },
        { heading: 'Share the store', text: 'Know a friend who wants the same drops? Tap Copy link below and send the store to them.' },
        { heading: 'Talk to support', text: 'Questions about a drop, an order or a code? Open Live Support on Telegram and send your order number.' }
      ]
    }
  };

  let infoPages = null;

  function isInfoPageKey(value) {
    return INFO_PAGE_KEYS.indexOf(value) !== -1;
  }

  function cloneInfoPages() {
    const out = {};
    INFO_PAGE_KEYS.forEach(function (key) {
      const base = INFO_PAGE_DEFAULTS[key];
      out[key] = {
        subheading: base.subheading,
        title: base.title,
        lead: base.lead,
        body: typeof base.body === 'string' ? base.body : '',
        featured: typeof base.featured === 'string' ? base.featured : '',
        inlineImages: Array.isArray(base.inlineImages) ? base.inlineImages.slice() : [],
        images: Array.isArray(base.images) ? base.images.slice() : [],
        items: base.items.map(function (item) { return { heading: item.heading, text: item.text }; })
      };
    });
    return out;
  }

  function normalizePageImages(rawImages, slotCount) {
    if (!slotCount) return [];
    const out = [];
    const source = Array.isArray(rawImages) ? rawImages : [];
    for (let i = 0; i < slotCount; i += 1) {
      const value = source[i];
      out.push(typeof value === 'string' && /^data:image\//i.test(value) ? value : '');
    }
    return out;
  }

  function normalizeInfoPages(raw) {
    const out = cloneInfoPages();
    const source = raw && raw.pages && typeof raw.pages === 'object' ? raw.pages : null;
    if (!source) return out;
    INFO_PAGE_KEYS.forEach(function (key) {
      const rawPage = source[key];
      if (!rawPage || typeof rawPage !== 'object') return;
      const page = out[key];
      const subheading = cleanText(scrubLegacyCopy(rawPage.subheading), 60);
      const title = cleanText(scrubLegacyCopy(rawPage.title), 48);
      const lead = cleanText(scrubLegacyCopy(rawPage.lead), 1000);
      if (subheading) page.subheading = subheading;
      if (title) page.title = title;
      if (typeof rawPage.lead === 'string') page.lead = lead;
      page.images = normalizePageImages(rawPage.images, page.images.length);
      const rawInlineImages = Array.isArray(rawPage.inlineImages) ? rawPage.inlineImages.slice(0, 60) : [];
      page.inlineImages = normalizePageImages(rawInlineImages, rawInlineImages.length);
      if (Array.isArray(rawPage.items)) {
        page.items = rawPage.items.map(function (item) {
          if (!item || typeof item !== 'object') return null;
          const heading = cleanText(scrubLegacyCopy(item.heading), 200);
          const text = cleanText(scrubLegacyCopy(item.text), 5000);
          if (!heading && !text) return null;
          return { heading: heading || text, text: heading ? text : '' };
        }).filter(Boolean).slice(0, 300);
      }
      if (key === 'trust') {
        /* The old page held buyer reviews (often saved with an empty body). Use the write-up instead. */
        const savedBody = typeof rawPage.body === 'string' ? cleanEditorialText(rawPage.body, 500000) : '';
        const savedItems = Array.isArray(rawPage.items) ? rawPage.items : [];
        const hadOldReviews = savedItems.some(function (item) {
          return item && /Maya A\.|Daniel K\.|Ifeoma O\.|Verified buyer/i.test(String(item.heading || '') + ' ' + String(item.text || ''));
        }) || /Verified buyer|Streaming Annual Pass/i.test(savedBody);
        if (!savedBody.trim() || hadOldReviews) {
          page.body = INFO_PAGE_DEFAULTS.trust.body;
          page.items = INFO_PAGE_DEFAULTS.trust.items.map(function (item) { return { heading: item.heading, text: item.text }; });
        } else {
          page.body = savedBody;
        }
        const trustBase = INFO_PAGE_DEFAULTS.trust;
        if (/^trust\s*&\s*reviews:?$/i.test(page.title)) page.title = trustBase.title;
        if (/^trust\s*&\s*reviews:?$/i.test(page.subheading)) page.subheading = trustBase.subheading;
        if (/what buyers say about the store/i.test(page.lead)) page.lead = trustBase.lead;
      } else if (key === 'vouchers') {
        /* Remove any saved promo code or promo wording from the Vouchers page. */
        const voucherBase = INFO_PAGE_DEFAULTS.vouchers;
        const rawItems = Array.isArray(rawPage.items) ? rawPage.items : [];
        const savedText = [rawPage.subheading, rawPage.title, rawPage.lead, rawPage.body].concat(rawItems.map(function (item) {
          return item ? String(item.heading || '') + ' ' + String(item.text || '') : '';
        })).join(' ');
        const hadPromo = /\bpromo(tion)?s?\b|DROP10|welcome offer|10% off|Pick the value that fits your order|Gift cards? (bought )?from the store|STOR(?:E|ES) CREDITS|gift ?cards?|Grab a voucher|A gift card you can spend|What a voucher is/i.test(savedText);
        if (hadPromo) {
          page.subheading = voucherBase.subheading;
          page.title = voucherBase.title;
          page.lead = voucherBase.lead;
          page.body = voucherBase.body;
          page.items = voucherBase.items.map(function (item) { return { heading: item.heading, text: item.text }; });
        } else if (typeof rawPage.body === 'string') {
          page.body = cleanEditorialText(rawPage.body, 500000);
        } else if (Array.isArray(rawPage.items)) {
          page.body = editorialBodyFromItems(page.items);
        }
        if (/STOR(?:E|ES) CREDITS:?|GIFT CARDS/i.test(page.subheading)) page.subheading = voucherBase.subheading;
      } else if (typeof rawPage.body === 'string') {
        page.body = cleanEditorialText(rawPage.body, 500000);
      } else if (isArticlePage(key) && Array.isArray(rawPage.items)) {
        const legacyItems = INFO_PAGE_DEFAULTS[key].items || [];
        const isLegacyDefault = page.items.length === legacyItems.length && page.items.every(function (item, index) {
          return item.heading === legacyItems[index].heading && item.text === legacyItems[index].text;
        });
        page.body = isLegacyDefault ? INFO_PAGE_DEFAULTS[key].body : editorialBodyFromItems(page.items);
      }
      page.featured = typeof rawPage.featured === 'string' && /^data:image\//i.test(rawPage.featured) ? rawPage.featured : '';
    });
    return out;
  }

  function loadInfoPages() {
    infoPages = normalizeInfoPages(load(STORAGE_KEYS.infoPages, null));
  }

  function persistInfoPages() {
    const ok = save(STORAGE_KEYS.infoPages, { version: 1, pages: infoPages });
    if (ok && liveSaveReady) scheduleLiveSave();
    return ok;
  }

  function getInfoPage(key) {
    if (!infoPages) loadInfoPages();
    return infoPages[key] || cloneInfoPages()[key];
  }

  /* Editorial article text: keeps line breaks and the simple format markers. */
  function cleanEditorialText(value, max) {
    const raw = String(value == null ? '' : value).replace(/\r\n?/g, '\n');
    const lines = raw.split('\n').map(function (line) { return scrubLegacyCopy(line); });
    return lines.join('\n').replace(/^\n+|\n+$/g, '').slice(0, max || 500000);
  }

  function editorialBodyFromItems(items) {
    return (items || []).map(function (item) {
      const head = item.heading ? '## ' + item.heading : '';
      const text = item.text || '';
      if (head && text) return head + '\n\n' + text;
      return head || text;
    }).filter(Boolean).join('\n\n');
  }

  function editorialInlineHTML(text) {
    return esc(text)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
  }

  /* Renders the article body: ## headings, > quotes, - bullets and **bold** / *italic*. */
  function editorialBodyHTML(value, images) {
    const text = cleanEditorialText(value, 500000);
    if (!text) return '';
    const lines = text.split('\n');
    const out = [];
    let listItems = [];
    let quoteLines = [];

    function flushList() {
      if (!listItems.length) return;
      out.push('<ul class="editorial-list">' + listItems.map(function (item) {
        return '<li>' + editorialInlineHTML(item) + '</li>';
      }).join('') + '</ul>');
      listItems = [];
    }

    function flushQuote() {
      if (!quoteLines.length) return;
      out.push('<blockquote class="editorial-quote">' + quoteLines.map(editorialInlineHTML).join('<br>') + '</blockquote>');
      quoteLines = [];
    }

    lines.forEach(function (line) {
      const trimmed = line.trim();
      const imageMarker = /^\[\[image:(\d+)\]\]$/.exec(trimmed);
      if (imageMarker) {
        flushList();
        flushQuote();
        const src = Array.isArray(images) ? images[Number(imageMarker[1])] : '';
        if (typeof src === 'string' && /^data:image\//i.test(src)) {
          out.push('<figure class="editorial-inline-image"><img src="' + esc(src) + '" alt=""></figure>');
        }
        return;
      }
      if (/^-\s+/.test(trimmed)) {
        flushQuote();
        listItems.push(trimmed.replace(/^-\s+/, ''));
        return;
      }
      flushList();
      if (/^#{2,6}\s+/.test(trimmed)) {
        flushQuote();
        out.push('<h3 class="editorial-heading">' + editorialInlineHTML(trimmed.replace(/^#{2,6}\s+/, '')) + '</h3>');
        return;
      }
      if (/^>\s?/.test(trimmed)) {
        quoteLines.push(trimmed.replace(/^>\s?/, ''));
        return;
      }
      flushQuote();
      if (!trimmed) return;
      out.push('<p class="editorial-paragraph">' + editorialInlineHTML(trimmed) + '</p>');
    });
    flushList();
    flushQuote();
    return '<div class="editorial-body">' + out.join('') + '</div>';
  }

  const ICON_OPTIONS = [
    'gift', 'spark', 'card', 'tag', 'ticket', 'play-circle', 'phone', 'music', 'cloud', 'pen',
    'shield', 'bolt', 'globe', 'star', 'users', 'clock', 'layers', 'file', 'lock', 'mail', 'chat'
  ];
  const GROUP_ICON = 'bank';

  function cleanText(value, max) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max || 80);
  }

  /* Removes old demo and sample wording from text saved in an earlier version. */
  function scrubLegacyCopy(value) {
    let text = String(value == null ? '' : value);
    text = text.replace(/\s*This demo [^.]*\./gi, '');
    text = text.replace(/\s*Demo order — no payment was taken\./gi, '');
    text = text.replace(/\s*A live store would[^.]*\./gi, '');
    text = text.replace(/\s*In a live store,?\s*/gi, ' ');
    text = text.replace(/\s*In this demo,?[^.]*\./gi, '');
    text = text.replace(/\s*Demo orders [^.]*\./gi, '');
    text = text.replace(/\s*Sample review\b/gi, 'Verified buyer');
    text = text.replace(/\s+/g, ' ').replace(/\s+([.!?,])/g, '$1').trim();
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function normalizeStateCode(value) {
    const code = String(value == null ? '' : value).replace(/[^A-Za-z]/g, '').toUpperCase();
    return code.length === 2 ? code : '';
  }

  function makeId(prefix) {
    return prefix + '-' + Date.now().toString(36) + Math.floor(Math.random() * 1679616).toString(36);
  }

  function safeId(value, prefix) {
    const id = String(value == null ? '' : value).replace(/[^A-Za-z0-9_-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
    return id || makeId(prefix);
  }

  function makeProductId() {
    let id;
    do {
      id = 'DRP-';
      for (let i = 0; i < 4; i += 1) id += Math.floor(Math.random() * 36).toString(36).toUpperCase();
    } while (PRODUCT_MAP[id]);
    return id;
  }

  function validInfoTarget(value, fallback) {
    return INFO_TARGETS.some(function (target) { return target.value === value; }) ? value : fallback;
  }

  function normalizeCatalogItem(raw, catId, groupId, usedIds, fallbackIcon) {
    if (!raw || typeof raw !== 'object') return null;
    const rawOld = raw.old;
    const oldEntered = rawOld !== null && rawOld !== undefined && rawOld !== '' && Number(rawOld) > 0;
    const oldPrice = oldEntered ? Math.round(Number(rawOld) * 100) / 100 : 0;
    const price = Math.round(Number(raw.price) * 100) / 100;
    if (!isFinite(oldPrice) || oldPrice < 0 || !isFinite(price) || price <= 0) return null;

    let id = safeId(raw.id, 'DRP');
    while (usedIds[id]) id = makeProductId();
    usedIds[id] = true;

    const label = cleanText(raw.label, 40) || DEFAULT_ITEM_LABEL;
    const state = normalizeStateCode(raw.state) || 'OH';
    const style = normalizeStyle(raw.style);
    const value = cleanText(raw.value, 40) || '—';
    const name = cleanText(raw.name, 80) || (label + ' ' + value + ' |' + state + '|');
    const left = Math.max(1, Math.floor(Number(raw.left)) || 10);
    const iconName = ICON_OPTIONS.indexOf(raw.icon) !== -1 ? raw.icon : (fallbackIcon || 'tag');

    return Object.assign({}, raw, {
      id: id, cat: catId, groupId: groupId, label: label, value: value, state: state, style: style,
      drop: normalizeDrop(raw.drop),
      old: oldPrice, price: price, name: name, left: left, icon: iconName,
      tone: typeof raw.tone === 'string' ? raw.tone : 'tone-red',
      sub: cleanText(scrubLegacyCopy(raw.sub), 160) || (label + ' ' + value + ' |' + state + '| · ' + style + ' style'),
      desc: cleanText(scrubLegacyCopy(raw.desc), 400) || (name + ' — digital item with instant delivery.'),
      badges: Array.isArray(raw.badges) ? raw.badges : [{ text: state, tone: 'soft' }, { text: style.toUpperCase(), tone: 'soft' }],
      features: Array.isArray(raw.features) && raw.features.length
        ? raw.features.map(function (item) { return cleanText(scrubLegacyCopy(item), 140); }).filter(Boolean)
        : ['Digital delivery', 'State code ' + state, style + ' style'],
      delivery: cleanText(scrubLegacyCopy(raw.delivery), 220) || 'This digital item is delivered by email after payment.',
      guarantee: cleanText(scrubLegacyCopy(raw.guarantee), 220) || 'If a code fails to work, support will replace it.'
    });
  }

  function normalizeCatalog(raw) {
    const out = { version: 7, categories: [] };
    if (!raw || !Array.isArray(raw.categories)) return buildDefaultCatalog();

    const usedCategoryIds = {};
    const usedGroupIds = {};
    const usedItemIds = {};

    raw.categories.forEach(function (rawCategory, categoryIndex) {
      if (!rawCategory || typeof rawCategory !== 'object') return;
      let categoryId = safeId(rawCategory.id, 'cat');
      while (usedCategoryIds[categoryId]) categoryId = makeId('cat');
      usedCategoryIds[categoryId] = true;

      const links = [0, 1].map(function (index) {
        const fallback = index === 0
          ? { label: 'Product Guide', sheet: categoryIndex === 0 ? 'vouchers' : 'tutorials' }
          : { label: 'Delivery Info', sheet: 'how-it-works' };
        const rawLink = Array.isArray(rawCategory.links) && rawCategory.links[index] && typeof rawCategory.links[index] === 'object' ? rawCategory.links[index] : null;
        return {
          label: cleanText(rawLink && rawLink.label, 28) || fallback.label,
          sheet: validInfoTarget(rawLink && rawLink.sheet, fallback.sheet)
        };
      });

      const rawGroups = Array.isArray(rawCategory.subGroups) ? rawCategory.subGroups : [];
      const subGroups = [];
      rawGroups.forEach(function (rawGroup) {
        if (!rawGroup || typeof rawGroup !== 'object') return;
        let groupId = safeId(rawGroup.id, 'grp');
        while (usedGroupIds[groupId]) groupId = makeId('grp');
        usedGroupIds[groupId] = true;
        const iconName = GROUP_ICON;
        const items = [];
        (Array.isArray(rawGroup.items) ? rawGroup.items : []).forEach(function (rawItem) {
          const item = normalizeCatalogItem(rawItem, categoryId, groupId, usedItemIds, 'tag');
          if (item) items.push(item);
        });
        subGroups.push({
          id: groupId,
          icon: iconName,
          title: cleanText(rawGroup.title, 60) || 'UNTITLED SUB-GROUP',
          sub: stripParens(cleanText(rawGroup.sub, 120)),
          drop: normalizeDrop(rawGroup.drop),
          items: items
        });
      });

      out.categories.push({
        id: categoryId,
        title: cleanText(rawCategory.title, 48) || 'UNTITLED CATEGORY',
        /* Every category dropdown starts open on each page load. */
        open: true,
        drop: normalizeDrop(rawCategory.drop),
        links: links,
        subGroups: subGroups
      });
    });

    return out;
  }

  function rebuildProductMap() {
    PRODUCT_MAP = {};
    catalogState.categories.forEach(function (category) {
      (category.subGroups || []).forEach(function (group) {
        (group.items || []).forEach(function (item) {
          item.cat = category.id;
          item.groupId = group.id;
          PRODUCT_MAP[item.id] = item;
        });
      });
    });
  }

  function loadCatalog() {
    const raw = load(STORAGE_KEYS.catalog, null);
    catalogState = raw && Array.isArray(raw.categories) ? normalizeCatalog(raw) : buildDefaultCatalog();
    if (raw && Array.isArray(raw.categories) && Number(raw.version || 0) < 7) {
      const defaults = buildDefaultCatalog();
      const savedVersion = Number(raw.version || 0);
      const addMissing = function (id) {
        if (catalogState.categories.some(function (category) { return category.id === id; })) return;
        const seed = defaults.categories.find(function (category) { return category.id === id; });
        if (seed) catalogState.categories.push(seed);
      };
      if (savedVersion < 2) addMissing('open-ways');
      if (savedVersion < 3) addMissing('account-access');
      if (savedVersion < 4) addMissing('retail-vouchers');
      if (savedVersion < 5) addMissing('premium-bundles');
      if (savedVersion < 6) addMissing('my-rules');
      addMissing('elite-collection');
      catalogState.version = 7;
      persistCatalog();
    }
    rebuildProductMap();
  }

  function persistCatalog() {
    try {
      window.localStorage.setItem(STORAGE_KEYS.catalog, JSON.stringify(catalogState));
      if (liveSaveReady) scheduleLiveSave();
      return true;
    } catch (error) {
      return false;
    }
  }

  function findCategory(id) {
    return catalogState.categories.find(function (category) { return category.id === id; }) || null;
  }

  function findGroup(categoryId, groupId) {
    const category = findCategory(categoryId);
    if (!category) return null;
    return category.subGroups.find(function (group) { return group.id === groupId; }) || null;
  }

  function findItemContext(itemId) {
    for (let i = 0; i < catalogState.categories.length; i += 1) {
      const category = catalogState.categories[i];
      for (let j = 0; j < category.subGroups.length; j += 1) {
        const group = category.subGroups[j];
        for (let k = 0; k < group.items.length; k += 1) {
          if (group.items[k].id === itemId) return { category: category, group: group, item: group.items[k] };
        }
      }
    }
    return null;
  }

  function countCategoryItems(category) {
    return category.subGroups.reduce(function (sum, group) { return sum + group.items.length; }, 0);
  }

  function telegramHandle() {
    return String(brandState.telegram || DEFAULT_TELEGRAM).replace(/^@+/, '') || DEFAULT_TELEGRAM;
  }

  function telegramHandle2() {
    const handle = String(brandState.telegram2 || '').replace(/^@+/, '');
    return /^[A-Za-z0-9_]{3,32}$/.test(handle) ? handle : '';
  }

  function supportHandles() {
    const first = telegramHandle();
    const second = telegramHandle2();
    return second && second !== first ? [first, second] : [first];
  }

  function hasSecondTelegram() {
    return supportHandles().length > 1;
  }

  function supportActionButtonsHTML(label) {
    const handles = supportHandles();
    if (handles.length < 2) {
      return '<button class="btn btn-primary btn-block" type="button" data-action="live-support">' + icon('chat') + ' ' + esc(label) + '</button>';
    }
    return '<button class="btn btn-primary btn-block" type="button" data-action="live-support-1">' + icon('chat') + ' Support 1 on Telegram</button>'
      + '<button class="btn btn-ghost btn-block" type="button" data-action="live-support-2">' + icon('chat') + ' Support 2 on Telegram</button>';
  }

  function supportLinksHTML() {
    const second = telegramHandle2();
    let html = '<a class="btn btn-primary btn-block" href="https://t.me/' + esc(telegramHandle()) + '" target="_blank" rel="noopener noreferrer">' + icon('chat') + ' ' + esc(second && second !== telegramHandle() ? 'Support 1 on Telegram' : 'Contact Support on Telegram') + '</a>';
    if (second && second !== telegramHandle()) {
      html += '<a class="btn btn-ghost btn-block" href="https://t.me/' + esc(second) + '" target="_blank" rel="noopener noreferrer">' + icon('chat') + ' Support 2 on Telegram</a>';
    }
    return html;
  }

  function openExternalUrl(url) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function styleTone(product) {
    return STYLE_TONES[product.style] || 'visa';
  }

  function orderMessage(product) {
    const context = findItemContext(product.id);
    const lines = [];
    if (context) lines.push('CATEGORY: ' + String(context.category.title).toUpperCase());
    if (context) lines.push('SUB-GROUP: ' + String(context.group.title).toUpperCase());
    lines.push('ITEM: ' + balanceText(product.name) + ' (' + product.id + ')');
    lines.push(String(product.label || DEFAULT_ITEM_LABEL).toUpperCase() + ': ' + balanceText(product.value) + ' |' + product.state + '|');
    const offPct = discountPercent(product);
    lines.push('PRICE: ' + (hasOriginalPrice(product) ? priceLabel(product.old) + ' - ' : '') + priceLabel(product.price) + (offPct > 0 ? ' (-' + offPct + '%)' : ''));
    lines.push('CARD: ' + styleLabel(product.style));
    return lines.join('\n');
  }

  function telegramOrderUrlFor(product, handle) {
    return 'https://t.me/' + handle + '?text=' + encodeURIComponent(orderMessage(product));
  }

  function telegramOrderUrl(product) {
    return telegramOrderUrlFor(product, telegramHandle());
  }

  function telegramPickSheet(opts) {
    const product = opts && opts.productId ? PRODUCT_MAP[opts.productId] : null;
    const handles = supportHandles();
    const lead = product
      ? 'Choose the Telegram account you want to write to. Your order details for <strong>' + esc(balanceText(product.name)) + '</strong> will be ready in the chat.'
      : 'Choose the Telegram account you want to write to. Both accounts can help you.';
    const buttons = handles.map(function (handle, index) {
      const href = product ? telegramOrderUrlFor(product, handle) : 'https://t.me/' + handle;
      const label = handles.length > 1 ? 'Support ' + (index + 1) + ' · @' + handle : 'Contact Support on Telegram';
      return '<a class="btn ' + (index === 0 ? 'btn-primary' : 'btn-ghost') + ' btn-block" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + icon('chat') + ' ' + esc(label) + '</a>';
    }).join('');
    return '<p class="sheet-lead">' + lead + '</p>'
      + '<div class="sheet-actions">' + buttons
      + '<button class="btn btn-ghost btn-block" type="button" data-close-sheet>Cancel</button>'
      + '</div>';
  }

  function openTelegramOrder(product) {
    openExternalUrl(telegramOrderUrl(product));
  }

  function openTelegramSupport() {
    openExternalUrl('https://t.me/' + telegramHandle());
  }

  function openTelegramSupport2() {
    const second = telegramHandle2();
    if (second) openExternalUrl('https://t.me/' + second);
  }

  function productRowHTML(product) {
    const tone = styleTone(product);
    const oldShown = hasOriginalPrice(product);
    const offPct = discountPercent(product);
    const priceAria = oldShown
      ? 'Price: was ' + priceLabel(product.old) + ', now ' + priceLabel(product.price) + (offPct > 0 ? ', ' + offPct + '% off' : '') + ', ' + product.style + ' style'
      : 'Price: ' + priceLabel(product.price) + ', ' + product.style + ' style';
    const oldHTML = oldShown ? '<s>' + priceLabel(product.old) + '</s><span class="price-dash" aria-hidden="true">-</span>' : '';
    const offHTML = offPct > 0 ? ' <span class="price-off">(-' + offPct + '%)</span>' : '';
    const specLabel = String(product.label || DEFAULT_ITEM_LABEL).toUpperCase();

    return '<article class="item-row" data-product="' + esc(product.id) + '">'
      + '<div class="item-copy">'
      + '<p class="item-spec"><span class="spec-label">' + esc(specLabel) + ':</span><span class="spec-value">' + esc(balanceText(product.value)) + '</span><span class="spec-state">|' + esc(product.state) + '|</span></p>'
      + '<div class="item-price" aria-label="' + esc(priceAria) + '"><span class="price-label">PRICE:</span> ' + oldHTML + '<strong>' + priceLabel(product.price) + '</strong>' + offHTML + '<span class="item-style item-style--' + tone + '">' + esc(product.style) + '</span><span class="style-badge" aria-hidden="true">' + STYLE_ICON + '</span></div>'
      + '</div>'
      + '<div class="item-actions">'
      + '<button class="item-btn item-btn-outline" type="button" data-action="copy-item" data-id="' + esc(product.id) + '" aria-label="Copy Telegram order message for ' + esc(balanceText(product.name)) + '">Copy</button>'
      + '<button class="item-btn item-btn-primary" type="button" data-action="buy" data-id="' + esc(product.id) + '" aria-label="Buy ' + esc(balanceText(product.name)) + ' on Telegram for ' + priceLabel(product.price) + '">Buy</button>'
      + '</div>'
      + '</article>';
  }

  function subgroupHTML(group, now) {
    const sub = group.sub ? '<p class="subgroup-sub">(' + esc(group.sub) + ')</p>' : '';
    const visibleItems = group.items.filter(function (item) {
      return isDropReleased(item.drop, now, selectedZone);
    });
    let items = '';
    if (visibleItems.length) {
      items = '<div class="item-list">' + visibleItems.map(productRowHTML).join('') + '</div>';
    } else {
      const when = nextDropWhen(group.items.map(function (item) { return item.drop; }), now, selectedZone);
      items = '<p class="empty-group">' + (when ? 'Nothing here yet. Items drop ' + esc(when) + '.' : 'No items yet.') + '</p>';
    }

    return '<section class="subgroup" data-group="' + esc(group.id) + '" aria-label="' + esc(group.title) + '">'
      + '<div class="subgroup-head"><div class="subgroup-title-row"><span class="subgroup-icon" aria-hidden="true">' + groupIconHTML() + '</span><h3 class="subgroup-title">' + esc(group.title) + '</h3></div>' + sub + '</div>'
      + items
      + '</section>';
  }

  function renderAccordions() {
    if (!catalogState.categories.length) {
      accordionList.innerHTML = '<p class="empty-group">No categories yet.</p>';
      return;
    }

    const now = new Date();
    accordionList.innerHTML = catalogState.categories.filter(function (category) {
      return isDropReleased(category.drop, now, selectedZone);
    }).map(function (category) {
      const isOpen = Boolean(category.open);
      const guideLinks = category.links.map(function (guide, index) {
        const separator = index ? '<span class="guide-sep" aria-hidden="true">|</span>' : '';
        const guideTarget = validInfoTarget(guide.sheet, 'how-it-works');
        const guideAttr = isInfoPageKey(guideTarget) ? 'data-page' : 'data-sheet';
        return separator + '<button class="guide-link" type="button" ' + guideAttr + '="' + guideTarget + '">' + esc(guide.label) + '</button>';
      }).join('');
      const toggleLabel = (isOpen ? 'Collapse ' : 'Expand ') + category.title;
      const visibleGroups = category.subGroups.filter(function (group) {
        return isDropReleased(group.drop, now, selectedZone);
      });
      let groups = '';
      if (visibleGroups.length) {
        groups = visibleGroups.map(function (group) { return subgroupHTML(group, now); }).join('');
      } else if (category.subGroups.length) {
        const pendingDrops = [];
        category.subGroups.forEach(function (group) {
          pendingDrops.push(group.drop);
          group.items.forEach(function (item) { pendingDrops.push(item.drop); });
        });
        const when = nextDropWhen(pendingDrops, now, selectedZone);
        groups = '<p class="empty-group">' + (when ? 'Nothing here yet. Items drop ' + esc(when) + '.' : 'No items yet.') + '</p>';
      } else {
        groups = '<p class="empty-group">No sub-groups yet.</p>';
      }

      return '<article class="accordion' + (isOpen ? ' is-open' : '') + '" data-category="' + esc(category.id) + '" data-label="' + esc(category.title) + '">'
        + '<div class="accordion-head">'
        + '<div class="accordion-copy">'
        + '<h2 class="accordion-heading"><button class="accordion-title" type="button" id="title-' + esc(category.id) + '" data-accordion-toggle="' + esc(category.id) + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '" aria-controls="panel-' + esc(category.id) + '"><span class="title-diamond" aria-hidden="true">◆</span><span>' + esc(category.title) + '</span><span class="title-diamond" aria-hidden="true">◆</span></button></h2>'
        + '<div class="accordion-links">' + guideLinks + '</div>'
        + '</div>'
        + '<button class="accordion-toggle" type="button" data-accordion-toggle="' + esc(category.id) + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '" aria-controls="panel-' + esc(category.id) + '" aria-label="' + esc(toggleLabel) + '">' + icon('chevron-down') + '</button>'
        + '</div>'
        + '<div class="accordion-panel" id="panel-' + esc(category.id) + '" role="region" aria-labelledby="title-' + esc(category.id) + '" aria-hidden="' + (isOpen ? 'false' : 'true') + '"' + (isOpen ? '' : ' inert') + '>'
        + '<div class="accordion-panel-inner"><div class="accordion-body">' + groups + '</div></div>'
        + '</div>'
        + '</article>';
    }).join('');
  }

  function toggleAccordion(categoryId) {
    const accordion = accordionList.querySelector('.accordion[data-category="' + categoryId + '"]');
    if (!accordion) return;
    const willOpen = !accordion.classList.contains('is-open');
    const panel = accordion.querySelector('.accordion-panel');

    accordion.classList.toggle('is-open', willOpen);
    if (willOpen) {
      panel.removeAttribute('inert');
      panel.setAttribute('aria-hidden', 'false');
    } else {
      panel.setAttribute('inert', '');
      panel.setAttribute('aria-hidden', 'true');
    }

    accordion.querySelectorAll('[data-accordion-toggle]').forEach(function (button) {
      button.setAttribute('aria-expanded', String(willOpen));
    });

    const toggle = accordion.querySelector('.accordion-toggle');
    if (toggle) {
      toggle.setAttribute('aria-label', (willOpen ? 'Collapse ' : 'Expand ') + (accordion.dataset.label || 'category'));
    }

    const category = findCategory(categoryId);
    if (category) category.open = willOpen;
  }

  function syncAfterCatalogChange() {
    lastVisibilityKey = null;
    rebuildProductMap();
    let cartChanged = false;
    Object.keys(state.cart).forEach(function (id) {
      const product = PRODUCT_MAP[id];
      if (!product) {
        delete state.cart[id];
        cartChanged = true;
      } else if (state.cart[id] > product.left) {
        state.cart[id] = product.left;
        cartChanged = true;
      }
    });
    if (!Object.keys(state.cart).length) state.promo = null;
    if (cartChanged) persistCart();

    renderAccordions();
    updateBagUI(false);

    if (sheetIsOpen) {
      if (currentView && currentView.key === 'product' && currentView.options && !PRODUCT_MAP[currentView.options.id]) {
        closeSheet();
      } else if (currentView && currentView.key === 'cart' && !cartDetails().items.length) {
        refreshSheet('[data-close-sheet][data-scroll-to]');
      } else {
        refreshSheet();
      }
    }
  }

  /* ------------------------------------------------------------------------
     Admin panel: categories, sub-groups, items, header + Telegram settings
     ------------------------------------------------------------------------ */

  const adminLayer = $('adminLayer');
  const adminDialog = $('adminDialog');
  const adminBody = $('adminBody');
  const adminStatusEl = $('adminStatus');
  const adminImportInput = $('adminImportInput');
  const adminTabs = adminLayer ? Array.prototype.slice.call(adminLayer.querySelectorAll('[data-admin-tab]')) : [];
  const pinLayer = $('pinLayer');
  const pinDialog = $('pinDialog');
  const pinForm = $('pinForm');
  const pinInput = $('pinInput');
  const pinError = $('pinError');
  const DEFAULT_ADMIN_PIN = '1234';

  let pinIsOpen = false;
  let pinOpener = null;
  let pinErrorTimer = null;
  let logoTapCount = 0;
  let logoTapStart = 0;
  let logoTapTimer = null;

  const adminUi = {
    tab: 'catalog',
    pageKey: 'how-to-buy',
    editCategoryId: '',
    groupCategoryId: '',
    editGroupId: '',
    itemCategoryId: '',
    itemGroupId: '',
    editItemId: '',
    pendingDelete: '',
    bulkCategoryId: '',
    bulkGroupId: '',
    bulkConfirmDelete: false,
    pageImageInsertAt: null,
    expandedCategories: {}
  };
  let adminIsOpen = false;
  let adminOpener = null;

  function setAdminStatus(message, isError) {
    if (!adminStatusEl) return;
    if (!message) {
      adminStatusEl.hidden = true;
      adminStatusEl.textContent = '';
      adminStatusEl.classList.remove('is-error');
      return;
    }
    adminStatusEl.textContent = message;
    adminStatusEl.classList.toggle('is-error', Boolean(isError));
    adminStatusEl.hidden = false;
  }

  function setFormMessage(form, message, isError) {
    if (!form) return;
    const node = form.querySelector('[data-form-msg]');
    if (!node) return;
    if (!message) {
      node.hidden = true;
      node.textContent = '';
      node.classList.remove('is-error');
      return;
    }
    node.textContent = message;
    node.classList.toggle('is-error', Boolean(isError));
    node.hidden = false;
  }

  function adminField(form, name) {
    const field = form ? form.querySelector('[name="' + name + '"]') : null;
    return field || null;
  }

  function adminFieldValue(form, name) {
    const field = adminField(form, name);
    return field ? field.value : '';
  }

  function focusAdminField(form, name) {
    const field = adminField(form, name);
    if (field && typeof field.focus === 'function') field.focus();
  }

  function ensureAdminSelections() {
    if (!findCategory(adminUi.groupCategoryId)) {
      adminUi.groupCategoryId = catalogState.categories.length ? catalogState.categories[0].id : '';
      adminUi.editGroupId = '';
    }
    if (adminUi.editGroupId && !findGroup(adminUi.groupCategoryId, adminUi.editGroupId)) adminUi.editGroupId = '';

    if (!findCategory(adminUi.itemCategoryId)) {
      adminUi.itemCategoryId = catalogState.categories.length ? catalogState.categories[0].id : '';
      adminUi.editItemId = '';
    }
    const itemCategory = findCategory(adminUi.itemCategoryId);
    if (!itemCategory || !itemCategory.subGroups.some(function (group) { return group.id === adminUi.itemGroupId; })) {
      adminUi.itemGroupId = itemCategory && itemCategory.subGroups.length ? itemCategory.subGroups[0].id : '';
      adminUi.editItemId = '';
    }
    if (adminUi.editItemId && !findItemContext(adminUi.editItemId)) adminUi.editItemId = '';
    if (adminUi.editCategoryId && !findCategory(adminUi.editCategoryId)) adminUi.editCategoryId = '';
    if (adminUi.bulkGroupId && !findGroup(adminUi.bulkCategoryId, adminUi.bulkGroupId)) {
      adminUi.bulkCategoryId = '';
      adminUi.bulkGroupId = '';
      adminUi.bulkConfirmDelete = false;
    }
  }

  function adminCategoryOptions(selectedId) {
    return catalogState.categories.map(function (category) {
      return '<option value="' + esc(category.id) + '"' + (category.id === selectedId ? ' selected' : '') + '>' + esc(category.title) + '</option>';
    }).join('');
  }

  function adminLinkFieldsHTML(index, link) {
    const options = INFO_TARGETS.map(function (target) {
      return '<option value="' + target.value + '"' + (target.value === link.sheet ? ' selected' : '') + '>' + esc(target.label) + '</option>';
    }).join('');
    return '<div class="admin-field"><label for="adminCatLink' + index + 'Label">Info link ' + (index + 1) + ' label</label>'
      + '<input id="adminCatLink' + index + 'Label" name="link' + index + 'Label" type="text" maxlength="24" autocomplete="off" value="' + esc(link.label) + '" placeholder="' + (index === 0 ? 'Product Guide' : 'Delivery Info') + '"></div>'
      + '<div class="admin-field"><label for="adminCatLink' + index + 'Target">Info link ' + (index + 1) + ' opens</label>'
      + '<select id="adminCatLink' + index + 'Target" name="link' + index + 'Target">' + options + '</select></div>';
  }

  function adminDeleteButton(kind, id, action, categoryId) {
    const confirming = adminUi.pendingDelete === kind + ':' + id;
    return '<button class="admin-mini-btn admin-mini-btn--danger' + (confirming ? ' is-confirming' : '') + '" type="button" data-admin-action="' + action + '" data-id="' + esc(id) + '"' + (categoryId ? ' data-cat="' + esc(categoryId) + '"' : '') + '>' + (confirming ? 'Confirm delete' : 'Delete') + '</button>';
  }

  function adminCatalogHTML() {
    const editingCategory = adminUi.editCategoryId ? findCategory(adminUi.editCategoryId) : null;
    const categoryValues = editingCategory
      ? { title: editingCategory.title, links: editingCategory.links, drop: editingCategory.drop }
      : { title: '', links: [{ label: 'Product Guide', sheet: 'vouchers' }, { label: 'Delivery Info', sheet: 'how-it-works' }], drop: -1 };

    const categoryForm = '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>' + (editingCategory ? 'Edit category' : 'Create a new category') + '</h3><p>Each category shows a bold uppercase title with red diamonds and two blue info links. Choose which page each link opens.</p></div></div>'
      + '<form class="admin-form" data-admin-form="admin-category" novalidate>'
      + '<div class="admin-grid">'
      + '<div class="admin-field admin-field--wide"><label for="adminCatTitle">Category title</label><input id="adminCatTitle" name="title" type="text" maxlength="48" autocomplete="off" value="' + esc(categoryValues.title) + '" placeholder="e.g. Gaming Top-Ups"></div>'
      + adminLinkFieldsHTML(0, categoryValues.links[0])
      + adminLinkFieldsHTML(1, categoryValues.links[1])
      + '<div class="admin-field"><label for="adminCatDrop">Drop time</label><select id="adminCatDrop" name="drop">' + dropOptionsHTML(categoryValues.drop) + '</select><p class="admin-hint">Instant shows the category now. A drop shows it only from that drop time, in each visitor\u2019s own time zone.</p></div>'
      + '</div>'
      + '<p class="admin-form-msg" data-form-msg role="alert" hidden></p>'
      + '<div class="admin-form-actions"><button class="admin-btn admin-btn-primary" type="submit">' + (editingCategory ? 'Update category' : 'Create category') + '</button>'
      + (editingCategory ? '<button class="admin-btn admin-btn-ghost" type="button" data-admin-action="cancel-category-edit">Cancel</button>' : '') + '</div>'
      + '</form></div>';

    const categoryList = '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>Existing categories</h3><p>Open a category to see and edit its sub-groups. Use the arrows to change the order on the storefront. Deleting a category also deletes its sub-groups and items.</p></div></div>'
      + (catalogState.categories.length
        ? '<div class="admin-cat-list">' + catalogState.categories.map(function (category, index) {
            const groupCount = category.subGroups.length;
            const itemCount = countCategoryItems(category);
            const linkText = category.links.map(function (link) { return link.label; }).join(' | ');
            const isOpen = Boolean(adminUi.expandedCategories[category.id]);
            const badge = groupCount + ' sub-group' + (groupCount === 1 ? '' : 's') + ' \u2022 ' + itemCount + ' item' + (itemCount === 1 ? '' : 's') + (normalizeDrop(category.drop) >= 0 ? ' \u2022 ' + dropName(category.drop) : '');
            const groupList = groupCount
              ? '<div class="admin-group-list">' + category.subGroups.map(function (group) {
                  const groupItemCount = group.items.length;
                  return '<div class="admin-group-row"><div class="admin-list-main"><span class="admin-list-title">' + esc(group.title) + '</span><span class="admin-list-meta">' + (group.sub ? '(' + esc(group.sub) + ') \u00b7 ' : '') + groupItemCount + ' item' + (groupItemCount === 1 ? '' : 's') + (normalizeDrop(group.drop) >= 0 ? ' \u00b7 ' + dropName(group.drop) : '') + '</span></div>'
                    + '<div class="admin-list-actions"><button class="admin-mini-btn" type="button" data-admin-action="bulk-edit-group" data-id="' + esc(group.id) + '" data-cat="' + esc(category.id) + '">Bulk Edit</button>'
                    + '<button class="admin-mini-btn" type="button" data-admin-action="add-item-to-group" data-id="' + esc(group.id) + '" data-cat="' + esc(category.id) + '">+ Item</button>'
                    + '<button class="admin-mini-btn" type="button" data-admin-action="edit-group" data-id="' + esc(group.id) + '" data-cat="' + esc(category.id) + '">Edit</button>'
                    + adminDeleteButton('group', group.id, 'delete-group', category.id) + '</div></div>';
                }).join('') + '</div>'
              : '<p class="admin-empty">No sub-groups yet. Use "+ Sub-group" on this row to add one.</p>';
            return '<section class="admin-cat' + (isOpen ? ' is-open' : '') + '" data-cat="' + esc(category.id) + '">'
              + '<div class="admin-cat-head">'
              + '<button class="admin-cat-toggle" type="button" data-admin-action="toggle-category-row" data-id="' + esc(category.id) + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '" aria-label="' + (isOpen ? 'Hide' : 'Show') + ' sub-groups in ' + esc(category.title) + '">' + icon('chevron-down') + '</button>'
              + '<div class="admin-cat-main"><span class="admin-list-title">' + esc(category.title) + '</span><span class="admin-list-meta">' + esc(linkText) + '</span><span class="admin-cat-badge">' + badge + '</span></div>'
              + '<div class="admin-cat-controls">'
              + '<button class="admin-mini-btn admin-move-btn" type="button" data-admin-action="move-category-up" data-id="' + esc(category.id) + '" aria-label="Move ' + esc(category.title) + ' up" title="Move up"' + (index === 0 ? ' disabled' : '') + '>\u2191</button>'
              + '<button class="admin-mini-btn admin-move-btn" type="button" data-admin-action="move-category-down" data-id="' + esc(category.id) + '" aria-label="Move ' + esc(category.title) + ' down" title="Move down"' + (index === catalogState.categories.length - 1 ? ' disabled' : '') + '>\u2193</button>'
              + '<button class="admin-mini-btn" type="button" data-admin-action="add-subgroup" data-id="' + esc(category.id) + '">+ Sub-group</button>'
              + '<button class="admin-mini-btn" type="button" data-admin-action="edit-category" data-id="' + esc(category.id) + '">Edit</button>'
              + adminDeleteButton('category', category.id, 'delete-category') + '</div></div>'
              + '<div class="admin-cat-body"' + (isOpen ? '' : ' hidden') + '>' + groupList + '</div>'
              + '</section>';
          }).join('') + '</div>'
        : '<p class="admin-empty">No categories yet. Create one with the form above.</p>')
      + '</div>';

    const selectedCategory = findCategory(adminUi.groupCategoryId);
    const editingGroup = selectedCategory && adminUi.editGroupId
      ? selectedCategory.subGroups.find(function (group) { return group.id === adminUi.editGroupId; }) || null
      : null;

    let groupContent = '';
    if (!catalogState.categories.length) {
      groupContent = '<p class="admin-empty">Create a category first. Then you can add sub-groups to it here.</p>';
    } else {
      groupContent = '<form class="admin-form" data-admin-form="admin-group" novalidate>'
        + '<div class="admin-grid">'
        + '<div class="admin-field admin-field--wide"><label for="adminGroupCategorySelect">Category</label><select id="adminGroupCategorySelect" name="groupCategory">' + adminCategoryOptions(adminUi.groupCategoryId) + '</select></div>'
        + '<div class="admin-field"><label for="adminGroupTitle">Sub-group title</label><input id="adminGroupTitle" name="title" type="text" maxlength="60" autocomplete="off" value="' + esc(editingGroup ? editingGroup.title : '') + '" placeholder="e.g. STREAMING PLANS"></div>'
        + '<div class="admin-field"><span class="admin-label">Icon</span><span class="admin-group-icon" role="img" aria-label="Bank icon">' + groupIconHTML() + '</span></div>'
        + '<div class="admin-field admin-field--wide"><label for="adminGroupSub">Subtitle (shown in parentheses)</label><input id="adminGroupSub" name="sub" type="text" maxlength="120" autocomplete="off" value="' + esc(editingGroup ? editingGroup.sub : '') + '" placeholder="instant delivery | verified codes"></div>'
        + '<div class="admin-field admin-field--wide"><label for="adminGroupDrop">Drop time</label><select id="adminGroupDrop" name="drop">' + dropOptionsHTML(editingGroup ? editingGroup.drop : -1) + '</select><p class="admin-hint">Instant shows the sub-group now. A drop shows it only from that drop time, in each visitor\u2019s own time zone.</p></div>'
        + '</div>'
        + '<p class="admin-form-msg" data-form-msg role="alert" hidden></p>'
        + '<div class="admin-form-actions"><button class="admin-btn admin-btn-primary" type="submit">' + (editingGroup ? 'Update sub-group' : 'Add sub-group') + '</button>'
        + (editingGroup ? '<button class="admin-btn admin-btn-ghost" type="button" data-admin-action="cancel-group-edit">Cancel</button>' : '') + '</div>'
        + '</form>';

    }

    const groupCard = '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>Add or edit a sub-group</h3><p>Pick a category, then add a bold title, a subtitle in parentheses, and an icon for the inner white box.</p></div></div>'
      + groupContent
      + '</div>';

    return categoryForm + categoryList + groupCard;
  }

  function bulkTierOptions(selected) {
    return STYLE_OPTIONS.map(function (style) {
      return '<option value="' + style + '"' + (style === selected ? ' selected' : '') + '>' + esc(styleLabel(style)) + '</option>';
    }).join('');
  }

  function adminBulkPickerHTML() {
    const list = catalogState.categories.length
      ? catalogState.categories.map(function (category) {
          const rows = category.subGroups.length
            ? '<div class="admin-group-list">' + category.subGroups.map(function (group) {
                const n = group.items.length;
                return '<div class="admin-group-row admin-bulk-pick-row" role="button" tabindex="0" data-admin-action="bulk-edit-group" data-id="' + esc(group.id) + '" data-cat="' + esc(category.id) + '"><div class="admin-list-main"><span class="admin-list-title">' + esc(group.title) + '</span><span class="admin-list-meta">' + (group.sub ? '(' + esc(group.sub) + ') \u00b7 ' : '') + n + ' product' + (n === 1 ? '' : 's') + '</span></div>'
                  + '<div class="admin-list-actions"><span class="admin-bulk-pick-open" aria-hidden="true">Open \u2192</span></div></div>';
              }).join('') + '</div>'
            : '<p class="admin-empty">No sub-groups in this category yet.</p>';
          return '<section class="admin-bulk-pick-cat"><h4 class="admin-bulk-pick-title">' + esc(category.title) + '</h4>' + rows + '</section>';
        }).join('')
      : '<p class="admin-empty">No categories yet. Add a category in Categories &amp; Sub-Groups first.</p>';

    return '<div class="admin-card admin-bulk-card">'
      + '<div class="admin-card-head admin-bulk-head"><div><h3>Bulk Edit</h3>'
      + '<p>Click a sub-group to see all the products inside it. Then edit each product one by one and click Save All Changes once.</p></div></div>'
      + list + '</div>';
  }

  function adminBulkEditHTML() {
    const category = findCategory(adminUi.bulkCategoryId);
    const group = category ? findGroup(category.id, adminUi.bulkGroupId) : null;
    if (!category || !group) return adminBulkPickerHTML();
    const count = group.items.length;
    const rowsHtml = count
      ? group.items.map(function (entry, index) {
          const label = esc(entry.name);
          return '<div class="admin-bulk-item" data-bulk-row="' + esc(entry.id) + '">'
            + '<div class="admin-bulk-item-head">'
            + '<label class="admin-bulk-item-check"><input type="checkbox" data-bulk-check aria-label="Select ' + label + '"><span class="admin-bulk-item-no">#' + (index + 1) + '</span></label>'
            + '<span class="admin-bulk-item-title" data-bulk-title>' + label + '</span>'
            + '</div>'
            + '<div class="admin-bulk-grid">'
            + '<label class="admin-bulk-field admin-bulk-field--wide"><span>Product name</span><input class="admin-bulk-input" data-bulk-field="name" type="text" maxlength="80" autocomplete="off" value="' + label + '" aria-label="Product name"></label>'
            + '<label class="admin-bulk-field"><span>Spec label</span><input class="admin-bulk-input" data-bulk-field="label" type="text" maxlength="40" autocomplete="off" value="' + esc(entry.label) + '" aria-label="Spec label for ' + label + '"></label>'
            + '<label class="admin-bulk-field"><span>Spec value</span><input class="admin-bulk-input" data-bulk-field="value" type="text" maxlength="40" autocomplete="off" value="' + esc(entry.value) + '" aria-label="Spec value for ' + label + '"></label>'
            + '<label class="admin-bulk-field"><span>State code</span><input class="admin-bulk-input admin-bulk-input--state" data-bulk-field="state" type="text" maxlength="2" autocomplete="off" autocapitalize="characters" spellcheck="false" value="' + esc(entry.state) + '" aria-label="State code for ' + label + '"></label>'
            + '<label class="admin-bulk-field"><span>Original price ($)</span><input class="admin-bulk-input admin-bulk-input--price" data-bulk-field="old" type="number" inputmode="decimal" min="0.01" step="0.01" value="' + esc(hasOriginalPrice(entry) ? String(entry.old) : '') + '" placeholder="None" aria-label="Original price for ' + label + '"></label>'
            + '<label class="admin-bulk-field"><span>Actual price ($)</span><input class="admin-bulk-input admin-bulk-input--price" data-bulk-field="price" type="number" inputmode="decimal" min="0.01" step="0.01" value="' + esc(String(entry.price)) + '" aria-label="Actual price for ' + label + '"></label>'
            + '<label class="admin-bulk-field"><span>Tier tag</span><select class="admin-bulk-input" data-bulk-field="style" aria-label="Tier tag for ' + label + '">' + bulkTierOptions(entry.style) + '</select></label>'
            + '</div></div>';
        }).join('')
      : '<p class="admin-bulk-empty">No products in this sub-group yet. Use + Item in Categories &amp; Sub-Groups to add one.</p>';

    return '<div class="admin-card admin-bulk-card">'
      + '<div class="admin-card-head admin-bulk-head"><div><h3>Bulk Edit: ' + esc(group.title) + '</h3>'
      + '<p>' + esc(category.title) + ' \u00b7 ' + count + ' product' + (count === 1 ? '' : 's') + '. Edit each product below, one by one. Click Save All Changes once when you are done.</p></div>'
      + '<button class="admin-btn admin-btn-ghost admin-bulk-back" type="button" data-admin-action="close-bulk-edit">\u2190 Back</button></div>'
      + '<div class="admin-bulk-bar">'
      + '<div class="admin-bulk-bar-head"><strong>Batch apply to selected</strong><label class="admin-bulk-select-all"><input type="checkbox" id="bulkSelectAll"><span>Select all</span></label><span class="admin-bulk-count" id="bulkSelectedCount">0 selected</span></div>'
      + '<div class="admin-bulk-bar-row"><label for="bulkSetPrice">Set price ($)</label><input id="bulkSetPrice" type="number" inputmode="decimal" min="0.01" step="0.01" placeholder="195"><button class="admin-btn admin-btn-outline admin-bulk-btn" type="button" data-admin-action="bulk-apply-price">Apply Price</button></div>'
      + '<div class="admin-bulk-bar-row"><label for="bulkSetOld">Set optional original price ($)</label><input id="bulkSetOld" type="number" inputmode="decimal" min="0.01" step="0.01" placeholder="235"><button class="admin-btn admin-btn-outline admin-bulk-btn" type="button" data-admin-action="bulk-apply-old">Apply Original Price</button><button class="admin-btn admin-btn-outline admin-bulk-btn" type="button" data-admin-action="bulk-clear-old">Clear All Discounts</button></div>'
      + '<div class="admin-bulk-bar-row"><label for="bulkSetTier">Set tier tag</label><select id="bulkSetTier">' + bulkTierOptions('Master') + '</select><button class="admin-btn admin-btn-outline admin-bulk-btn" type="button" data-admin-action="bulk-apply-tier">Apply Tier Tag</button></div>'
      + '<div class="admin-bulk-bar-row"><button class="admin-btn admin-btn-outline admin-bulk-btn admin-bulk-delete" type="button" data-admin-action="bulk-delete-selected">Delete Selected</button><span class="admin-bulk-hint">Delete asks you to confirm first.</span></div>'
      + '</div>'
      + '<div class="admin-bulk-list">' + rowsHtml + '</div>'
      + '<div class="admin-bulk-savebar"><span class="admin-bulk-savehint">Save stores every change in this sub-group.</span><button class="admin-btn admin-btn-primary" type="button" data-admin-action="bulk-save-all">Save All Changes</button>'
      + '<button class="admin-btn admin-btn-ghost" type="button" data-admin-action="close-bulk-edit">Back to list</button></div>'
      + '</div>';
  }

  function adminItemsHTML() {
    if (!catalogState.categories.length) {
      return '<div class="admin-card"><p class="admin-empty">No categories yet. Create a category and a sub-group first, then come back to add items.</p>'
        + '<div class="admin-form-actions"><button class="admin-btn admin-btn-primary" type="button" data-admin-action="go-catalog">Go to Categories &amp; Sub-Groups</button></div></div>';
    }

    const itemCategory = findCategory(adminUi.itemCategoryId);
    if (!itemCategory || !itemCategory.subGroups.length) {
      return '<div class="admin-card"><p class="admin-empty">This category has no sub-groups yet. Add a sub-group first, then add items to it.</p>'
        + '<div class="admin-form-actions"><button class="admin-btn admin-btn-primary" type="button" data-admin-action="go-catalog">Go to Categories &amp; Sub-Groups</button></div></div>';
    }

    const groupOptions = itemCategory.subGroups.map(function (group) {
      return '<option value="' + esc(group.id) + '"' + (group.id === adminUi.itemGroupId ? ' selected' : '') + '>' + esc(group.title) + '</option>';
    }).join('');
    const editing = adminUi.editItemId ? findItemContext(adminUi.editItemId) : null;
    const item = editing ? editing.item : null;
    const styleOptions = STYLE_OPTIONS.map(function (style) {
      return '<option value="' + style + '"' + ((item ? item.style : 'Master') === style ? ' selected' : '') + '>' + esc(styleLabel(style)) + '</option>';
    }).join('');

    const itemForm = '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>' + (item ? 'Edit product item' : 'Add a product item') + '</h3><p>Choose the category and sub-group, then enter the row text, prices, state code, and style tag.</p></div></div>'
      + '<form class="admin-form" data-admin-form="admin-item" novalidate>'
      + '<div class="admin-grid">'
      + '<div class="admin-field"><label for="adminItemCategory">Category</label><select id="adminItemCategory" name="itemCategory">' + adminCategoryOptions(adminUi.itemCategoryId) + '</select></div>'
      + '<div class="admin-field"><label for="adminItemGroup">Sub-group</label><select id="adminItemGroup" name="itemGroup">' + groupOptions + '</select></div>'
      + '<div class="admin-field admin-field--wide"><label for="adminItemName">Item name (shown in bag, details and order message) — optional</label><input id="adminItemName" name="itemName" type="text" maxlength="80" autocomplete="off" value="' + esc(item ? item.name : '') + '" placeholder="Leave blank to build a name from the label and value"></div>'
      + '<div class="admin-field"><label for="adminItemLabel">Spec label</label><input id="adminItemLabel" name="label" type="text" maxlength="40" autocomplete="off" value="' + esc(item ? item.label : DEFAULT_ITEM_LABEL) + '" placeholder="AVAILABLE VALUE"></div>'
      + '<div class="admin-field"><label for="adminItemValue">Spec value</label><input id="adminItemValue" name="value" type="text" maxlength="40" autocomplete="off" value="' + esc(item ? item.value : '') + '" placeholder="e.g. 50,000"></div>'
      + '<div class="admin-field"><label for="adminItemState">State abbreviation (2 letters)</label><input id="adminItemState" name="state" type="text" maxlength="2" autocomplete="off" autocapitalize="characters" spellcheck="false" value="' + esc(item ? item.state : '') + '" placeholder="OH"></div>'
      + '<div class="admin-field"><label for="adminItemStyle">Style tag</label><select id="adminItemStyle" name="style">' + styleOptions + '</select></div>'
      + '<div class="admin-field"><label for="adminItemDrop">Drop time</label><select id="adminItemDrop" name="drop">' + dropOptionsHTML(item ? item.drop : -1) + '</select><p class="admin-hint">Instant shows the item now. A drop shows it only from that drop time, in each visitor\u2019s own time zone.</p></div>'
      + '<div class="admin-field"><label for="adminItemOld">Original price ($) — optional</label><input id="adminItemOld" name="oldPrice" type="number" inputmode="decimal" min="0.01" step="0.01" value="' + esc(item && hasOriginalPrice(item) ? String(item.old) : '') + '" placeholder="Leave blank for no strikethrough"><p class="admin-hint">Leave blank to show only the price. Enter a value to show it crossed out before the price.</p></div>'
      + '<div class="admin-field"><label for="adminItemPrice">Price ($)</label><input id="adminItemPrice" name="price" type="number" inputmode="decimal" min="0.01" step="0.01" value="' + esc(item ? String(item.price) : '') + '" placeholder="170"></div>'
      + '</div>'
      + '<p class="admin-form-msg" data-form-msg role="alert" hidden></p>'
      + '<div class="admin-form-actions"><button class="admin-btn admin-btn-primary" type="submit">' + (item ? 'Update item' : 'Add item') + '</button>'
      + (item ? '<button class="admin-btn admin-btn-ghost" type="button" data-admin-action="cancel-item-edit">Cancel</button>' : '') + '</div>'
      + '</form></div>';

    const rows = [];
    catalogState.categories.forEach(function (category) {
      category.subGroups.forEach(function (group) {
        group.items.forEach(function (entry) { rows.push({ category: category, group: group, item: entry }); });
      });
    });

    const itemList = '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>All items</h3><p>' + rows.length + ' item' + (rows.length === 1 ? '' : 's') + ' in the store. Edit or delete any item here.</p></div></div>'
      + (rows.length
        ? '<div class="admin-list">' + rows.map(function (row) {
            const entry = row.item;
            return '<div class="admin-list-item"><div class="admin-list-main"><span class="admin-list-title">' + esc(balanceText(entry.name)) + '</span>'
              + '<span class="admin-list-meta">' + esc(row.category.title) + ' · ' + esc(row.group.title) + ' · ' + esc(entry.state) + ' · ' + esc(entry.style) + (normalizeDrop(entry.drop) >= 0 ? ' · ' + dropName(entry.drop) : '') + '</span>'
              + '<span class="admin-list-meta admin-list-meta--spec">' + esc(String(entry.label || DEFAULT_ITEM_LABEL).toUpperCase()) + ': ' + esc(balanceText(entry.value)) + ' |' + esc(entry.state) + '| · ' + (hasOriginalPrice(entry) ? '<s>' + priceLabel(entry.old) + '</s> - ' : '') + '<strong>' + priceLabel(entry.price) + '</strong></span></div>'
              + '<div class="admin-list-actions"><button class="admin-mini-btn" type="button" data-admin-action="edit-item" data-id="' + esc(entry.id) + '">Edit</button>'
              + '<button class="admin-mini-btn" type="button" data-admin-action="duplicate-item" data-id="' + esc(entry.id) + '" aria-label="Duplicate ' + esc(entry.name) + '">Duplicate</button>'
              + adminDeleteButton('item', entry.id, 'delete-item') + '</div></div>';
          }).join('') + '</div>'
        : '<p class="admin-empty">No items yet. Add your first item with the form above.</p>')
      + '</div>';

    return itemForm + itemList;
  }

  function adminPagesHTML() {
    const key = isInfoPageKey(adminUi.pageKey) ? adminUi.pageKey : 'how-to-buy';
    adminUi.pageKey = key;
    const page = getInfoPage(key);
    const label = INFO_PAGE_LABELS[key];
    const isArticle = isArticlePage(key);
    const hasShots = !isArticle && Array.isArray(page.images) && page.images.length === 2;
    const options = INFO_PAGE_KEYS.map(function (pageKey) {
      return '<option value="' + pageKey + '"' + (pageKey === key ? ' selected' : '') + '>' + esc(INFO_PAGE_LABELS[pageKey]) + '</option>';
    }).join('');
    const itemsText = isArticle
      ? (page.body || editorialBodyFromItems(page.items))
      : page.items.map(function (item) {
          return item.heading + (item.text ? ' | ' + item.text : '');
        }).join('\n');
    const itemsLabel = isArticle
      ? 'Article text — use the format buttons above the box'
      : (key === 'terms' ? 'Policy sections — one per line' : 'Text paragraphs — one per line');
    const itemsHint = key === 'terms'
      ? 'Write each rule on its own line. Write the heading first, then a vertical bar (|), then the text. Example: 1. Order Verification | All orders are checked in Telegram before payment. Start sub-rules with a number like 1.1. or 1.2.'
      : (isArticle
        ? 'Write your guide on separate lines. Start a line with ## for a centered heading, > for a left-bar quote, or - for a bullet point. Use **bold** and *italic* inside any line. To add a picture under any heading, tap on that heading or the line under it, then tap + Image. Each picture shows as a marker line like [[image:0]]. Delete that line to remove the picture. The preview below updates as you type.'
        : 'Write each paragraph on its own line. Write the heading first, then a vertical bar (|), then the text. Example: Browse a category | Open a category and tap a product to see its details.');
    const formatBarHTML = !isArticle ? '' : '<div class="admin-format-bar" role="toolbar" aria-label="Article text formatting">'
      + '<button class="admin-format-btn" type="button" data-format-action="heading">+ Centered Heading</button>'
      + '<button class="admin-format-btn" type="button" data-format-action="quote">+ Left-Bar Quote</button>'
      + '<button class="admin-format-btn" type="button" data-format-action="bold">+ Bold</button>'
      + '<button class="admin-format-btn" type="button" data-format-action="italic">+ Italic</button>'
      + '<button class="admin-format-btn" type="button" data-format-action="bullet">+ Bullet Point</button>'
      + '<button class="admin-format-btn" type="button" data-format-action="image">+ Image</button>'
      + '</div>';
    const previewHTML = !isArticle ? '' : '<div class="admin-editor-preview-wrap"><span class="admin-label">Live preview</span>'
      + '<div class="admin-editor-preview" id="adminPagePreview" aria-live="polite">'
      + (editorialBodyHTML(itemsText, page.inlineImages || []) || '<p class="admin-preview-empty">Your formatted article shows here as you type.</p>')
      + '</div></div>';
    const featuredHTML = !isArticle ? '' : '<div class="admin-field admin-field--wide">'
      + '<span class="admin-label">Featured image</span>'
      + '<p class="admin-hint">This image shows at the top of the article on the ' + esc(label) + ' page. JPG, PNG, WebP or AVIF works.</p>'
      + '<div class="admin-upload-grid"><div class="admin-upload-card">'
      + '<span class="admin-page-shot-preview" id="adminFeaturedPreview" aria-hidden="true">' + (page.featured ? '<img alt="" src="' + esc(page.featured) + '">' : icon('image')) + '</span>'
      + '<label class="upload-btn admin-upload-btn" for="adminPageFeaturedInput">' + icon('upload') + ' Upload featured image</label>'
      + '<input class="file-input" id="adminPageFeaturedInput" type="file" accept="image/jpeg,image/png,image/webp,image/avif" data-page-featured="0">'
      + '<span class="admin-upload-remove" id="adminFeaturedRemove">' + (page.featured ? '<button class="admin-link-btn" type="button" data-admin-action="remove-page-featured">Remove featured image</button>' : '') + '</span>'
      + '</div></div></div>';
    const shotsHTML = !hasShots ? '' : '<div class="admin-field admin-field--wide">'
      + '<span class="admin-label">Tutorial screenshots</span>'
      + '<p class="admin-hint">Two rounded image slots show between the steps on this page. Upload a screenshot for each slot. JPG, PNG, WebP or AVIF works.</p>'
      + '<div class="admin-upload-grid">'
      + page.images.map(function (src, index) {
          const n = index + 1;
          return '<div class="admin-upload-card"><span class="admin-label">Screenshot ' + n + '</span>'
            + '<span class="admin-page-shot-preview" id="adminPageShotPreview' + index + '" aria-hidden="true">' + (src ? '<img alt="" src="' + esc(src) + '">' : icon('image')) + '</span>'
            + '<label class="upload-btn admin-upload-btn" for="adminPageShotInput' + index + '">' + icon('upload') + ' Upload screenshot</label>'
            + '<input class="file-input" id="adminPageShotInput' + index + '" type="file" accept="image/jpeg,image/png,image/webp,image/avif" data-page-shot="' + index + '">'
            + (src ? '<button class="admin-link-btn" type="button" data-admin-action="remove-page-shot" data-shot="' + index + '">Remove screenshot ' + n + '</button>' : '')
            + '</div>';
        }).join('')
      + '</div></div>';

    return '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>Pages editor</h3><p>Edit the title, sub-heading, paragraphs and tutorial screenshots for each page that opens from the top navigation links. Pick a page, make your changes, then save. Visitors see the change at once.</p></div></div>'
      + '<div class="admin-field"><label for="adminPageSelect">Page to edit</label><select id="adminPageSelect">' + options + '</select></div>'
      + '</div>'
      + '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>' + esc(label) + '</h3><p>These fields control the heading and white card on the ' + esc(label) + ' page.</p></div></div>'
      + '<form class="admin-form" data-admin-form="admin-pages" novalidate>'
      + '<input type="hidden" name="pageKey" value="' + key + '">'
      + '<div class="admin-grid">'
      + '<div class="admin-field"><label for="adminPageTitle">Page title</label><input id="adminPageTitle" name="pageTitle" type="text" maxlength="48" autocomplete="off" value="' + esc(page.title) + '"></div>'
      + '<div class="admin-field"><label for="adminPageSubheading">Sub-heading at the top of the card</label><input id="adminPageSubheading" name="pageSubheading" type="text" maxlength="60" autocomplete="off" value="' + esc(page.subheading) + '"></div>'
      + '<div class="admin-field admin-field--wide"><label for="adminPageLead">Intro paragraph</label><textarea id="adminPageLead" name="pageLead" maxlength="1000" rows="3">' + esc(page.lead) + '</textarea></div>'
      + '<div class="admin-field admin-field--wide"><label for="adminPageItems">' + itemsLabel + '</label>'
      + formatBarHTML
      + '<textarea id="adminPageItems" name="pageItems" rows="' + (isArticle ? '16' : (key === 'terms' ? '14' : '9')) + '" maxlength="500000">' + esc(itemsText) + '</textarea>'
      + '<input class="file-input" id="adminPageInlineImageInput" type="file" accept="image/jpeg,image/png,image/webp,image/avif" data-page-inline-image="0">'
      + '<p class="admin-hint">' + itemsHint + '</p>'
      + previewHTML + '</div>'
      + shotsHTML
      + featuredHTML
      + '</div>'
      + '<p class="admin-form-msg" data-form-msg role="alert" hidden></p>'
      + '<div class="admin-form-actions"><button class="admin-btn admin-btn-primary" type="submit">Save page</button></div>'
      + '</form>'
      + '</div>';
  }

  function adminSettingsHTML() {
    const hasBanner = Boolean(brandState.banner);
    const hasLogo = Boolean(brandState.logo);
    const hasFooter = Boolean(brandState.footer);
    const hasFavicon = Boolean(brandState.favicon);

    return '<form class="admin-form" data-admin-form="admin-settings" novalidate>'
      + '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>Header &amp; footer images</h3><p>Layer 1 is the full-width background banner. Layer 2 is your foreground logo, or bold stacked brand text when no logo is uploaded. The bottom footer image sits at the very bottom of every page.</p></div></div>'
      + '<div class="admin-upload-grid">'
      + '<div class="admin-upload-card"><span class="admin-label">1. Background banner image</span>'
      + '<span class="upload-preview upload-preview--banner admin-upload-preview" id="adminBannerPreview" aria-hidden="true"></span>'
      + '<p class="admin-hint" id="adminBannerMeta">' + (hasBanner ? 'Custom banner added.' : 'Default: light marble texture.') + '</p>'
      + '<label class="upload-btn admin-upload-btn" for="adminBannerInput">' + icon('upload') + ' Upload banner</label>'
      + '<input class="file-input" id="adminBannerInput" type="file" accept="image/jpeg,image/png,image/webp">'
      + '</div>'
      + '<div class="admin-upload-card"><span class="admin-label">2. Foreground logo image</span>'
      + '<span class="upload-preview upload-preview--logo admin-upload-preview admin-upload-preview--logo' + (hasLogo ? ' has-image' : '') + '" id="adminLogoPreview" aria-hidden="true">' + icon('image') + '<img id="adminLogoPreviewImg" alt=""' + (hasLogo ? ' src="' + esc(brandState.logo) + '"' : ' hidden') + '></span>'
      + '<p class="admin-hint" id="adminLogoMeta">' + (hasLogo ? 'Custom logo added.' : 'No logo uploaded. The stacked brand text is shown instead.') + '</p>'
      + '<label class="upload-btn admin-upload-btn" for="adminLogoInput">' + icon('upload') + ' Upload logo</label>'
      + '<input class="file-input" id="adminLogoInput" type="file" accept="image/png,image/svg+xml,image/webp">'
      + '</div>'
      + '<div class="admin-upload-card"><span class="admin-label">3. Bottom footer image</span>'
      + '<span class="upload-preview upload-preview--footer admin-upload-preview admin-upload-preview--footer" id="adminFooterPreview" aria-hidden="true"><img id="adminFooterPreviewImg" alt="" src="' + esc(brandState.footer || 'footer-default.svg') + '"></span>'
      + '<p class="admin-hint" id="adminFooterMeta">' + (hasFooter ? 'Custom footer image added.' : 'Default: red silk and card artwork.') + '</p>'
      + '<label class="upload-btn admin-upload-btn" for="adminFooterInput">' + icon('upload') + ' Upload footer image</label>'
      + '<input class="file-input" id="adminFooterInput" type="file" accept="image/jpeg,image/png,image/webp">'
      + '<button class="admin-link-btn" type="button" data-admin-action="reset-footer" id="adminFooterReset"' + (hasFooter ? '' : ' hidden') + '>Use default footer image</button>'
      + '</div>'
      + '<div class="admin-upload-card"><span class="admin-label">4. Browser tab image (favicon)</span>'
      + '<span class="upload-preview upload-preview--footer admin-upload-preview admin-upload-preview--footer" id="adminFaviconPreview" aria-hidden="true"><img id="adminFaviconPreviewImg" alt="" src="' + esc(brandState.favicon || 'favicon.svg') + '"></span>'
      + '<p class="admin-hint">JPG, PNG or WebP works best. A square image such as 128 × 128 fits best. The image stays in your browser until you press Publish to live site.</p>'
      + '<p class="admin-hint" id="adminFaviconMeta">' + (brandState.favicon ? 'Custom browser tab image added.' : 'Default: the red drop icon.') + '</p>'
      + '<label class="upload-btn admin-upload-btn" for="adminFaviconInput">' + icon('upload') + ' Upload browser tab image</label>'
      + '<input class="file-input" id="adminFaviconInput" type="file" accept="image/jpeg,image/png,image/webp">'
      + '<button class="admin-link-btn" type="button" data-admin-action="reset-favicon" id="adminFaviconReset"' + (hasFavicon ? '' : ' hidden') + '>Use default browser tab image</button>'
      + '</div>'
      + '</div>'
      + '</div>'
      + '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>Brand text &amp; Telegram checkout</h3><p>Buy and Copy use the first Telegram username. Support 1 uses it too. Add a second username to show a Support 2 button on the site. The brand text shows in the header only when no logo is uploaded.</p></div></div>'
      + '<div class="admin-grid">'
      + '<div class="admin-field admin-field--wide"><label for="adminBrandNameInput">Brand text (shown when no logo is uploaded)</label><input id="adminBrandNameInput" name="brandName" type="text" maxlength="20" autocomplete="off" spellcheck="false" value="' + esc(brandState.name) + '"></div>'
      + '<div class="admin-field"><label for="adminTelegramInput">Telegram username (without @)</label><div class="admin-prefix"><span>t.me/</span><input id="adminTelegramInput" name="telegram" type="text" maxlength="32" autocomplete="off" autocapitalize="none" spellcheck="false" value="' + esc(brandState.telegram || '') + '"></div><p class="admin-hint">Letters, numbers and underscores only. Do not type the @ sign.</p></div>'
      + '<div class="admin-field"><label for="adminTelegram2Input">Second Telegram username (optional)</label><div class="admin-prefix"><span>t.me/</span><input id="adminTelegram2Input" name="telegram2" type="text" maxlength="32" autocomplete="off" autocapitalize="none" spellcheck="false" value="' + esc(brandState.telegram2 || '') + '"></div><p class="admin-hint">Leave empty to show one support button. Letters, numbers and underscores only. Do not type the @ sign.</p></div>'
      + '<div class="admin-field admin-field--wide"><label for="adminTabTitleInput">Browser tab title</label><input id="adminTabTitleInput" name="tabTitle" type="text" maxlength="80" autocomplete="off" value="' + esc(brandState.title) + '"><p class="admin-hint">Shown in the browser tab on the storefront. Page views show the page title first, then your brand name.</p></div>'
      + '</div>'
      + '</div>'
      + '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>Navigation bar letters</h3><p>Edit the six labels in the white navigation bar under the header. Type the text exactly as you want visitors to see it. Clear a field to use the default label. Keep each label short; long labels wrap to a second line.</p></div></div>'
      + '<div class="admin-grid">'
      + NAV_KEYS.map(function (key) {
          return '<div class="admin-field"><label for="adminNav-' + key + '">' + esc(INFO_PAGE_LABELS[key] || key) + ' link label</label><input id="adminNav-' + key + '" name="nav-' + key + '" type="text" maxlength="24" autocomplete="off" spellcheck="false" placeholder="' + esc(NAV_DEFAULTS[key]) + '" value="' + esc(brandState.nav[key] || NAV_DEFAULTS[key]) + '"></div>';
        }).join('')
      + '</div>'
      + '<p class="admin-form-msg" data-form-msg role="alert" hidden></p>'
      + '<div class="admin-form-actions"><button class="admin-btn admin-btn-primary" type="submit">Save settings</button></div>'
      + '</div>'
      + '</form>'
      + '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>Change Admin PIN</h3><p>This PIN unlocks the Admin Panel after you tap the top-left logo 5 times. Use 4 to 8 digits. The default PIN is 1234.</p></div></div>'
      + '<form class="admin-form" data-admin-form="admin-pin" novalidate>'
      + '<div class="admin-grid">'
      + '<div class="admin-field"><label for="adminNewPin">New Admin PIN</label><input id="adminNewPin" name="newPin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="new-password" placeholder="4 to 8 digits"></div>'
      + '<div class="admin-field"><label for="adminConfirmPin">Confirm new PIN</label><input id="adminConfirmPin" name="confirmPin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="new-password" placeholder="Type it again"></div>'
      + '</div>'
      + '<p class="admin-form-msg" data-form-msg role="alert" hidden></p>'
                    + '<div class="admin-form-actions"><button class="admin-btn admin-btn-primary" type="submit">Update Admin PIN</button></div>'
      + '</form>'
      + '</div>'
      + '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>Catalog backup &amp; default seed</h3><p>Export saves all categories, sub-groups, products, header images, Telegram settings, page text (Rules/Pages Editor), the Admin PIN and the item photos in one JSON file. Import loads that file back. The default seed replaces only categories, sub-groups and items; your header images, Telegram username and Admin PIN stay the same.</p></div></div>'
      + '<div class="admin-form-actions">'
      + '<button class="admin-btn admin-btn-outline" type="button" data-admin-action="export">' + icon('download') + ' Export Catalog (JSON)</button>'
      + '<label class="admin-btn admin-btn-outline" for="adminImportInput">' + icon('upload') + ' Import Catalog (JSON)</label>'
      + '<button class="admin-btn admin-btn-outline" type="button" data-admin-action="reset-catalog">' + icon('refresh') + ' Load / Reset Default Seed Data</button>'
      + '</div>'
      + '</div>'
      + '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>GitHub save token</h3><p>Paste your GitHub token here. The site uses it to save your changes to GitHub. The token stays in this browser only.</p></div></div>'
      + '<form class="admin-form" data-admin-form="github-token" novalidate>'
      + '<div class="admin-grid">'
      + '<div class="admin-field admin-field--wide"><label for="adminGithubToken">GitHub token</label><input id="adminGithubToken" name="githubToken" type="password" autocomplete="off" spellcheck="false" placeholder="Paste your token" value="' + esc(getGithubToken()) + '"><p class="admin-hint">Leave empty and save to remove the token from this browser.</p></div>'
      + '</div>'
      + '<p class="admin-form-msg" data-form-msg role="alert" hidden></p>'
      + '<div class="admin-form-actions"><button class="admin-btn admin-btn-primary" type="submit">Save token</button></div>'
      + '</form>'
      + '</div>'
      + '<div class="admin-card">'
      + '<div class="admin-card-head"><div><h3>Save to the live site</h3><p>Every change you save in this admin panel is sent to GitHub automatically. Render then rebuilds your site. If something did not update, tap this button to send it again.</p></div></div>'
      + '<div class="admin-form-actions">'
      + '<button class="admin-btn admin-btn-primary" type="button" data-admin-action="publish-live">' + icon('upload') + ' Save to live site now</button>'
      + '</div>'
      + '</div>';
  }

  function updateAdminImagePreviews() {
    if (!adminBody) return;
    const bannerBg = $('adminBannerPreview');
    const bannerMeta = $('adminBannerMeta');
    const logoWrap = $('adminLogoPreview');
    const logoImg = $('adminLogoPreviewImg');
    const logoMeta = $('adminLogoMeta');
    const faviconPreview = $('adminFaviconPreviewImg');
    const faviconMeta = $('adminFaviconMeta');
    const faviconReset = $('adminFaviconReset');
    const footerImg = $('adminFooterPreviewImg');
    const footerMeta = $('adminFooterMeta');
    const footerReset = $('adminFooterReset');
    const hasFavicon = Boolean(brandState.favicon);
    const hasLogo = Boolean(brandState.logo);
    const hasFooter = Boolean(brandState.footer);

    if (bannerBg) bannerBg.style.backgroundImage = brandState.banner ? 'url("' + brandState.banner + '")' : '';
    if (bannerMeta) bannerMeta.textContent = brandState.banner
      ? 'Custom banner added. Wide images (about 1200 × 300) look best.'
      : 'Default: light marble texture. JPG, PNG or WebP; about 1200 × 300 works best.';
    if (logoWrap) logoWrap.classList.toggle('has-image', hasLogo);
    if (logoImg) {
      logoImg.hidden = !hasLogo;
      if (hasLogo) logoImg.src = brandState.logo;
      else logoImg.removeAttribute('src');
    }
    if (logoMeta) logoMeta.textContent = hasLogo
      ? 'Custom logo added. Height is fixed at 48px and width scales automatically.'
      : 'No logo uploaded. Stacked brand text is shown instead. PNG, SVG or WebP.';
    if (footerImg) footerImg.src = brandState.footer || 'footer-default.svg';
    if (footerMeta) footerMeta.textContent = hasFooter
      ? 'Custom footer image added. It is shown at the bottom of every page.'
      : 'Default: red silk and card artwork. JPG, PNG or WebP works best.';
    if (footerReset) footerReset.hidden = !hasFooter;
    if (faviconPreview) faviconPreview.src = brandState.favicon || FAVICON_DEFAULT;
    if (faviconMeta) faviconMeta.textContent = hasFavicon
      ? 'Custom browser tab image added. It shows next to your store name in the browser tab.'
      : 'Default: the red drop icon. JPG, PNG or WebP works best.';
    if (faviconReset) faviconReset.hidden = !hasFavicon;
    updateFaviconFallback();
  }

  function updateFaviconFallback() {
    /* faviconLink is only a presence check; the links are recreated below. */
    const hasCustom = Boolean(brandState.favicon);
    const href = hasCustom ? brandState.favicon : FAVICON_DEFAULT;
    const rels = ['icon', 'apple-touch-icon'];
    rels.forEach(function (rel) {
      const existing = document.querySelectorAll('link[rel="' + rel + '"]');
      Array.prototype.forEach.call(existing, function (el) { if (el && el.parentNode) el.parentNode.removeChild(el); });
      const link = document.createElement('link');
      link.rel = rel;
      link.href = href;
      if (rel === 'icon') {
        link.type = hasCustom ? 'image/png' : 'image/svg+xml';
        if (hasCustom) link.setAttribute('sizes', 'any');
      }
      document.head.appendChild(link);
    });
  }


  function renderAdmin(focusSelector) {
    if (!adminLayer || !adminBody) return;
    ensureAdminSelections();

    adminTabs.forEach(function (button) {
      const active = button.getAttribute('data-admin-tab') === adminUi.tab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
      button.tabIndex = active ? 0 : -1;
    });
    adminBody.setAttribute('aria-labelledby', 'adminTab-' + adminUi.tab);

    if (adminUi.tab === 'bulk') adminBody.innerHTML = adminUi.bulkGroupId ? adminBulkEditHTML() : adminBulkPickerHTML();
    else if (adminUi.tab === 'items') adminBody.innerHTML = adminItemsHTML();
    else if (adminUi.tab === 'pages') adminBody.innerHTML = adminPagesHTML();
    else if (adminUi.tab === 'settings') adminBody.innerHTML = adminSettingsHTML();
    else adminBody.innerHTML = adminCatalogHTML();

    if (adminUi.tab === 'settings') updateAdminImagePreviews();

    if (focusSelector) {
      const target = adminBody.querySelector(focusSelector);
      if (target) {
        target.focus({ preventScroll: true });
        if (typeof target.scrollIntoView === 'function') target.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  function openAdmin(opener) {
    if (!adminLayer || !adminDialog) return;
    if (customizerPanel && !customizerPanel.hidden) setCustomizerOpen(false);
    adminOpener = opener || document.activeElement;
    adminIsOpen = true;
    adminUi.editCategoryId = '';
    adminUi.editGroupId = '';
    adminUi.editItemId = '';
    adminUi.pendingDelete = '';
    adminUi.bulkCategoryId = '';
    adminUi.bulkGroupId = '';
    adminUi.bulkConfirmDelete = false;
    adminLayer.hidden = false;
    document.body.classList.add('is-locked');
    ensureAdminSelections();
    renderAdmin();
    setAdminStatus('', false);
    window.requestAnimationFrame(function () {
      if (adminIsOpen && adminDialog) adminDialog.focus({ preventScroll: true });
    });
  }

  function closeAdmin() {
    if (!adminLayer || !adminIsOpen) return;
    adminIsOpen = false;
    adminLayer.hidden = true;
    adminUi.pendingDelete = '';
    if (!sheetIsOpen) document.body.classList.remove('is-locked');
    if (adminOpener && typeof adminOpener.focus === 'function' && document.contains(adminOpener)) {
      adminOpener.focus({ preventScroll: true });
    }
    adminOpener = null;
  }

  /* Hidden 5-tap logo unlock + PIN modal */

  function getAdminPin() {
    const stored = load(STORAGE_KEYS.adminPin, null);
    return typeof stored === 'string' && /^\d{4,8}$/.test(stored) ? stored : DEFAULT_ADMIN_PIN;
  }

  function saveAdminPin(pin) {
    try {
      window.localStorage.setItem(STORAGE_KEYS.adminPin, JSON.stringify(pin));
      return true;
    } catch (error) {
      return false;
    }
  }

  function getGithubToken() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEYS.githubToken);
      return stored ? JSON.parse(stored) : '';
    } catch (error) {
      return '';
    }
  }

  function saveGithubToken(token) {
    try {
      window.localStorage.setItem(STORAGE_KEYS.githubToken, JSON.stringify(token || ''));
      return true;
    } catch (error) {
      return false;
    }
  }

  function resetLogoTaps() {
    logoTapCount = 0;
    logoTapStart = 0;
    if (logoTapTimer) {
      window.clearTimeout(logoTapTimer);
      logoTapTimer = null;
    }
  }

  function registerLogoTap() {
    if (pinIsOpen || adminIsOpen) return;
    const now = Date.now();
    if (logoTapCount && now - logoTapStart > 3000) resetLogoTaps();
    if (!logoTapCount) logoTapStart = now;
    logoTapCount += 1;
    if (logoTapTimer) window.clearTimeout(logoTapTimer);
    if (logoTapCount >= 5) {
      resetLogoTaps();
      openPinModal();
      return;
    }
    logoTapTimer = window.setTimeout(resetLogoTaps, Math.max(0, 3000 - (now - logoTapStart)));
  }

  function clearPinError() {
    if (pinErrorTimer) {
      window.clearTimeout(pinErrorTimer);
      pinErrorTimer = null;
    }
    if (pinError) {
      pinError.hidden = true;
      pinError.textContent = '';
    }
    if (pinInput) pinInput.removeAttribute('aria-invalid');
  }

  function openPinModal() {
    if (!pinLayer || !pinDialog || !pinInput || pinIsOpen || adminIsOpen) return;
    if (customizerPanel && !customizerPanel.hidden) setCustomizerOpen(false);
    pinIsOpen = true;
    pinOpener = brandLink || document.activeElement;
    if (pinForm) pinForm.reset();
    clearPinError();
    if (pinDialog) pinDialog.classList.remove('is-shaking');
    pinLayer.hidden = false;
    document.body.classList.add('is-locked');
    window.requestAnimationFrame(function () {
      if (pinIsOpen && pinInput) pinInput.focus({ preventScroll: true });
    });
  }

  function closePinModal(skipFocusRestore) {
    if (!pinLayer || !pinIsOpen) return;
    pinIsOpen = false;
    pinLayer.hidden = true;
    if (pinForm) pinForm.reset();
    clearPinError();
    if (pinDialog) pinDialog.classList.remove('is-shaking');
    if (!adminIsOpen && !sheetIsOpen) document.body.classList.remove('is-locked');
    const opener = pinOpener;
    pinOpener = null;
    if (!skipFocusRestore && opener && typeof opener.focus === 'function' && document.contains(opener)) {
      opener.focus({ preventScroll: true });
    }
  }

  function showPinError() {
    if (!pinError || !pinInput || !pinDialog) return;
    pinError.textContent = 'Incorrect PIN';
    pinError.hidden = false;
    pinInput.setAttribute('aria-invalid', 'true');
    pinInput.value = '';
    pinDialog.classList.remove('is-shaking');
    void pinDialog.offsetWidth;
    pinDialog.classList.add('is-shaking');
    if (pinErrorTimer) window.clearTimeout(pinErrorTimer);
    pinErrorTimer = window.setTimeout(function () {
      if (pinError) pinError.hidden = true;
      if (pinInput) pinInput.removeAttribute('aria-invalid');
      pinErrorTimer = null;
    }, 2400);
    pinInput.focus({ preventScroll: true });
  }

  function submitPin() {
    const entered = pinInput ? pinInput.value.trim() : '';
    if (entered && entered === getAdminPin()) {
      const opener = pinOpener || brandLink;
      closePinModal(true);
      openAdmin(opener);
      return;
    }
    showPinError();
  }

  function initAdminLock() {
    if (!brandLink || !pinLayer) return;
    brandLink.setAttribute('draggable', 'false');
    if (brandLogoImg) brandLogoImg.setAttribute('draggable', 'false');

    brandLink.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      registerLogoTap();
      if (pinIsOpen || adminIsOpen) return;
      if (pageKeyFromHash()) {
        goToStore();
      } else {
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (error) { /* Ignore scroll errors. */ }
      }
    });
    brandLink.addEventListener('dragstart', function (event) { event.preventDefault(); });
    brandLink.addEventListener('selectstart', function (event) { event.preventDefault(); });

    pinLayer.addEventListener('click', function (event) {
      if (event.target.closest('[data-pin-close]')) closePinModal(false);
    });
    pinLayer.addEventListener('submit', function (event) {
      if (event.target !== pinForm) return;
      event.preventDefault();
      submitPin();
    });

    if (pinInput) {
      pinInput.addEventListener('input', function () {
        const cleaned = pinInput.value.replace(/[^0-9]/g, '').slice(0, 8);
        if (pinInput.value !== cleaned) pinInput.value = cleaned;
        clearPinError();
      });
    }

    document.addEventListener('keydown', function (event) {
      if (!pinIsOpen) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closePinModal(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = Array.from(pinDialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter(function (element) {
        return element.getClientRects().length > 0 && !element.closest('[inert]');
      });

      if (!focusable.length) {
        event.preventDefault();
        pinDialog.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || active === pinDialog || !pinDialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  function createCatalogItem(fields, category, group) {
    const id = makeProductId();
    const name = fields.name || (fields.label + ' ' + fields.value + ' |' + fields.state + '|');
    return {
      id: id, cat: category.id, groupId: group.id, label: fields.label, value: fields.value, state: fields.state,
      style: fields.style, drop: normalizeDrop(fields.drop), old: fields.old, price: fields.price, left: 10, scope: 'GLOBAL', name: name, custom: true,
      sub: fields.label + ' ' + fields.value + ' |' + fields.state + '| · ' + fields.style + ' style',
      desc: name + ' is a digital item with ' + fields.label.toLowerCase() + ' ' + fields.value + ' |' + fields.state + '|. It arrives by email after payment.',
      icon: 'tag', tone: 'tone-red',
      badges: [{ text: fields.state, tone: 'soft' }, { text: fields.style.toUpperCase(), tone: 'soft' }, { text: 'DIGITAL', tone: 'soft' }],
      features: [
        'Spec: ' + fields.label + ' ' + fields.value + ' |' + fields.state + '|',
        'Style: ' + fields.style + ' · State code: ' + fields.state,
        'Digital delivery',
        'Saved in this browser with the rest of the catalog'
      ],
      delivery: 'This digital item is delivered by email after payment.',
      guarantee: 'If a code fails to work, support will replace it.'
    };
  }

  function deleteAdminEntry(kind, id) {
    adminUi.pendingDelete = '';
    let message = '';

    if (kind === 'category') {
      const index = catalogState.categories.findIndex(function (category) { return category.id === id; });
      if (index === -1) return;
      catalogState.categories.splice(index, 1);
      if (adminUi.editCategoryId === id) adminUi.editCategoryId = '';
      if (adminUi.groupCategoryId === id) adminUi.groupCategoryId = '';
      message = 'Category deleted with its sub-groups and items.';
    } else if (kind === 'group') {
      const category = findCategory(adminUi.groupCategoryId);
      if (!category) return;
      const index = category.subGroups.findIndex(function (group) { return group.id === id; });
      if (index === -1) return;
      category.subGroups.splice(index, 1);
      if (adminUi.editGroupId === id) adminUi.editGroupId = '';
      message = 'Sub-group deleted with its items.';
    } else if (kind === 'item') {
      const context = findItemContext(id);
      if (!context) return;
      context.group.items.splice(context.group.items.indexOf(context.item), 1);
      if (adminUi.editItemId === id) adminUi.editItemId = '';
      message = 'Item deleted.';
    } else {
      return;
    }

    if (!persistCatalog()) {
      setAdminStatus('The browser could not save this change. Check your browser storage and try again.', true);
      return;
    }
    ensureAdminSelections();
    syncAfterCatalogChange();
    renderAdmin();
    setAdminStatus(message, false);
  }

  function handleAdminDelete(kind, id, action) {
    const key = kind + ':' + id;
    if (adminUi.pendingDelete === key) {
      deleteAdminEntry(kind, id);
      return;
    }
    adminUi.pendingDelete = key;
    renderAdmin();
    setAdminStatus('Click "Confirm delete" to remove this ' + kind + '. This cannot be undone.', false);
  }

  function handleAdminCategorySubmit(form) {
    const title = cleanText(adminFieldValue(form, 'title'), 48);
    const drop = normalizeDrop(adminFieldValue(form, 'drop'));
    const link0 = cleanText(adminFieldValue(form, 'link0Label'), 24);
    const link1 = cleanText(adminFieldValue(form, 'link1Label'), 24);

    if (!title) {
      setFormMessage(form, 'Enter a category title.', true);
      focusAdminField(form, 'title');
      return;
    }
    if (!link0) {
      setFormMessage(form, 'Enter a label for info link 1.', true);
      focusAdminField(form, 'link0Label');
      return;
    }
    if (!link1) {
      setFormMessage(form, 'Enter a label for info link 2.', true);
      focusAdminField(form, 'link1Label');
      return;
    }

    const links = [
      { label: link0, sheet: validInfoTarget(adminFieldValue(form, 'link0Target'), 'how-to-buy') },
      { label: link1, sheet: validInfoTarget(adminFieldValue(form, 'link1Target'), 'how-it-works') }
    ];
    let message = '';

    if (adminUi.editCategoryId) {
      const category = findCategory(adminUi.editCategoryId);
      if (!category) {
        adminUi.editCategoryId = '';
        renderAdmin();
        setAdminStatus('That category no longer exists. Nothing was changed.', true);
        return;
      }
      category.title = title;
      category.links = links;
      category.drop = drop;
      message = 'Category updated.';
    } else {
      const category = { id: makeId('cat'), title: title, open: true, drop: drop, links: links, subGroups: [] };
      catalogState.categories.push(category);
      adminUi.groupCategoryId = category.id;
      adminUi.editGroupId = '';
      adminUi.expandedCategories[category.id] = true;
      message = 'Category created. Add a sub-group to it next.';
    }

    if (!persistCatalog()) {
      setFormMessage(form, 'The browser could not save this category. Check your browser storage and try again.', true);
      return;
    }
    adminUi.editCategoryId = '';
    adminUi.pendingDelete = '';
    ensureAdminSelections();
    syncAfterCatalogChange();
    renderAdmin();
    setAdminStatus(message, false);
  }

  function handleAdminGroupSubmit(form) {
    const category = findCategory(adminUi.groupCategoryId);
    if (!category) {
      setFormMessage(form, 'Choose a category first.', true);
      return;
    }
    const title = cleanText(adminFieldValue(form, 'title'), 60);
    const sub = stripParens(cleanText(adminFieldValue(form, 'sub'), 120));
    const drop = normalizeDrop(adminFieldValue(form, 'drop'));
    const iconName = GROUP_ICON;

    if (!title) {
      setFormMessage(form, 'Enter a sub-group title.', true);
      focusAdminField(form, 'title');
      return;
    }

    let message = '';
    if (adminUi.editGroupId) {
      const group = findGroup(category.id, adminUi.editGroupId);
      if (!group) {
        adminUi.editGroupId = '';
        renderAdmin();
        setAdminStatus('That sub-group no longer exists. Nothing was changed.', true);
        return;
      }
      group.title = title;
      group.sub = sub;
      group.drop = drop;
      group.icon = iconName;
      message = 'Sub-group updated.';
    } else {
      const group = { id: makeId('grp'), icon: iconName, title: title, sub: sub, drop: drop, items: [] };
      category.subGroups.push(group);
      category.open = true;
      adminUi.itemCategoryId = category.id;
      adminUi.itemGroupId = group.id;
      adminUi.editItemId = '';
      message = 'Sub-group added to ' + category.title + '.';
    }

    if (!persistCatalog()) {
      setFormMessage(form, 'The browser could not save this sub-group. Check your browser storage and try again.', true);
      return;
    }
    adminUi.editGroupId = '';
    adminUi.pendingDelete = '';
    ensureAdminSelections();
    syncAfterCatalogChange();
    renderAdmin();
    setAdminStatus(message, false);
  }

  function applyItemFields(entry, fields) {
    const name = fields.name || '';
    const label = fields.label;
    const value = fields.value;
    const state = fields.state;
    const style = fields.style;
    const oldPrice = fields.old;
    const price = fields.price;
    const oldValue = entry.value;
    const oldState = entry.state;
    const oldName = entry.name;
    entry.label = label;
    entry.value = value;
    entry.state = state;
    entry.style = style;
    if (fields.drop !== undefined) entry.drop = normalizeDrop(fields.drop);
    entry.old = oldPrice;
    entry.price = price;
    const autoName = label + ' ' + value + ' |' + state + '|';
    if (entry.custom && name && name === oldName) {
      const oldSig = oldValue + ' |' + oldState + '|';
      const newSig = value + ' |' + state + '|';
      entry.name = oldName.indexOf(oldSig) !== -1 ? oldName.split(oldSig).join(newSig) : autoName;
    } else {
      entry.name = name || autoName;
    }
    if (entry.custom) {
      entry.sub = label + ' ' + value + ' |' + state + '| · ' + style + ' style';
      entry.desc = entry.name + ' is a digital item with ' + label.toLowerCase() + ' ' + value + ' |' + state + '|. It arrives by email after payment.';
      entry.badges = [{ text: state, tone: 'soft' }, { text: style.toUpperCase(), tone: 'soft' }, { text: 'DIGITAL', tone: 'soft' }];
      entry.features = [
        'Spec: ' + label + ' ' + value + ' |' + state + '|',
        'Style: ' + style + ' · State code: ' + state,
        'Digital delivery',
        'Saved in this browser with the rest of the catalog'
      ];
      entry.icon = ICON_OPTIONS.indexOf(entry.icon) !== -1 ? entry.icon : 'tag';
    }
    return entry;
  }

  function handleAdminItemSubmit(form) {
    const category = findCategory(adminUi.itemCategoryId);
    const group = findGroup(adminUi.itemCategoryId, adminUi.itemGroupId);
    if (!category || !group) {
      setFormMessage(form, 'Choose a category and a sub-group first.', true);
      return;
    }

    const name = cleanText(adminFieldValue(form, 'itemName'), 80);
    const label = cleanText(adminFieldValue(form, 'label'), 40);
    const value = cleanText(adminFieldValue(form, 'value'), 40);
    const state = normalizeStateCode(adminFieldValue(form, 'state'));
    const style = adminFieldValue(form, 'style');
    const drop = normalizeDrop(adminFieldValue(form, 'drop'));
    const oldRaw = String(adminFieldValue(form, 'oldPrice') == null ? '' : adminFieldValue(form, 'oldPrice')).trim();
    const oldPrice = oldRaw === '' ? 0 : roundMoney(Number(oldRaw));
    const price = roundMoney(Number(adminFieldValue(form, 'price')));

    if (!label) {
      setFormMessage(form, 'Enter a spec label, for example AVAILABLE VALUE.', true);
      focusAdminField(form, 'label');
      return;
    }
    if (!value) {
      setFormMessage(form, 'Enter a spec value, for example 50,000.', true);
      focusAdminField(form, 'value');
      return;
    }
    if (!state) {
      setFormMessage(form, 'Enter a 2-letter state code, for example OH, NY or TX.', true);
      focusAdminField(form, 'state');
      return;
    }
    if (oldRaw !== '' && (!isFinite(oldPrice) || oldPrice <= 0)) {
      setFormMessage(form, 'Enter an original price greater than 0, or leave it blank.', true);
      focusAdminField(form, 'oldPrice');
      return;
    }
    if (!isFinite(price) || price <= 0) {
      setFormMessage(form, 'Enter a price greater than 0.', true);
      focusAdminField(form, 'price');
      return;
    }
    if (oldPrice > 0 && price > oldPrice) {
      setFormMessage(form, 'The price must be the same as or lower than the original price.', true);
      focusAdminField(form, 'price');
      return;
    }
    if (!STYLE_TONES[style]) {
      setFormMessage(form, 'Choose Visa or Master.', true);
      focusAdminField(form, 'style');
      return;
    }

    let message = '';
    if (adminUi.editItemId) {
      const context = findItemContext(adminUi.editItemId);
      if (!context) {
        adminUi.editItemId = '';
        renderAdmin();
        setAdminStatus('That item no longer exists. Nothing was changed.', true);
        return;
      }
      const entry = context.item;
      applyItemFields(entry, { name: name, label: label, value: value, state: state, style: style, drop: drop, old: oldPrice, price: price });
      if (context.group.id !== group.id) {
        context.group.items.splice(context.group.items.indexOf(entry), 1);
        group.items.push(entry);
        entry.cat = category.id;
        entry.groupId = group.id;
      }
      message = 'Item updated.';
    } else {
      const entry = createCatalogItem({ name: name, label: label, value: value, state: state, style: style, drop: drop, old: oldPrice, price: price }, category, group);
      group.items.push(entry);
      category.open = true;
      message = 'Item added to ' + group.title + '.';
    }

    if (!persistCatalog()) {
      setFormMessage(form, 'The browser could not save this item. Check your browser storage and try again.', true);
      return;
    }
    adminUi.editItemId = '';
    adminUi.pendingDelete = '';
    syncAfterCatalogChange();
    renderAdmin();
    setAdminStatus(message, false);
  }

  function readBulkRowFields(row) {
    function valueOf(field) {
      const input = row.querySelector('[data-bulk-field="' + field + '"]');
      return input ? String(input.value == null ? '' : input.value) : '';
    }
    const oldRaw = valueOf('old').trim();
    return {
      name: cleanText(valueOf('name'), 80),
      label: cleanText(valueOf('label'), 40),
      value: cleanText(valueOf('value'), 40),
      state: normalizeStateCode(valueOf('state')),
      style: valueOf('style'),
      oldRaw: oldRaw,
      old: oldRaw === '' ? 0 : roundMoney(Number(oldRaw)),
      price: roundMoney(Number(valueOf('price')))
    };
  }

  function bulkFieldsError(fields) {
    if (!fields.name) return 'Enter a product name.';
    if (!fields.label) return 'Enter a spec label, for example AVAILABLE VALUE.';
    if (!fields.value) return 'Enter a spec value, for example 50,000.';
    if (!fields.state) return 'Enter a 2-letter state code, for example OH, NY or TX.';
    if (fields.oldRaw !== '' && (!isFinite(fields.old) || fields.old <= 0)) return 'Enter an original price greater than 0, or leave it blank.';
    if (!isFinite(fields.price) || fields.price <= 0) return 'Enter a price greater than 0.';
    if (fields.old > 0 && fields.price > fields.old) return 'The price must be the same as or lower than the original price.';
    if (!STYLE_TONES[fields.style]) return 'Choose Visa or Master.';
    return '';
  }

  function bulkFieldsChanged(entry, fields) {
    return entry.name !== fields.name
      || entry.label !== fields.label
      || entry.value !== fields.value
      || entry.state !== fields.state
      || entry.style !== fields.style
      || roundMoney(Number(entry.price)) !== fields.price
      || (hasOriginalPrice(entry) ? roundMoney(Number(entry.old)) : 0) !== fields.old;
  }

  function bulkSelectedRows() {
    return Array.prototype.slice.call(adminBody.querySelectorAll('[data-bulk-row]')).filter(function (row) {
      const box = row.querySelector('[data-bulk-check]');
      return Boolean(box && box.checked);
    });
  }

  function resetBulkDeleteConfirm() {
    adminUi.bulkConfirmDelete = false;
    const button = adminBody.querySelector('[data-admin-action="bulk-delete-selected"]');
    if (!button) return;
    button.classList.remove('is-confirming');
    button.textContent = 'Delete Selected';
  }

  function updateBulkSelectionUi() {
    const rows = adminBody.querySelectorAll('[data-bulk-row]');
    let selected = 0;
    Array.prototype.forEach.call(rows, function (row) {
      const box = row.querySelector('[data-bulk-check]');
      if (box && box.checked) selected += 1;
    });
    const count = adminBody.querySelector('#bulkSelectedCount');
    if (count) count.textContent = selected + ' selected';
    const all = adminBody.querySelector('#bulkSelectAll');
    if (all) {
      all.checked = rows.length > 0 && selected === rows.length;
      all.indeterminate = selected > 0 && selected < rows.length;
    }
    resetBulkDeleteConfirm();
  }

  function bulkGroupContext() {
    const category = findCategory(adminUi.bulkCategoryId);
    const group = category ? findGroup(category.id, adminUi.bulkGroupId) : null;
    return category && group ? { category: category, group: group } : null;
  }

  function handleBulkSaveAll() {
    const context = bulkGroupContext();
    if (!context) {
      adminUi.bulkCategoryId = '';
      adminUi.bulkGroupId = '';
      renderAdmin();
      setAdminStatus('That sub-group no longer exists. Nothing was changed.', true);
      return;
    }
    const rows = Array.prototype.slice.call(adminBody.querySelectorAll('[data-bulk-row]'));
    const changes = [];
    for (let i = 0; i < rows.length; i += 1) {
      const row = rows[i];
      const fields = readBulkRowFields(row);
      const error = bulkFieldsError(fields);
      if (error) {
        setAdminStatus('Product ' + (i + 1) + ': ' + error, true);
        const firstField = row.querySelector('input, select');
        if (firstField && typeof firstField.focus === 'function') firstField.focus();
        return;
      }
      const id = row.getAttribute('data-bulk-row');
      const entry = context.group.items.find(function (item) { return item.id === id; });
      if (entry && bulkFieldsChanged(entry, fields)) changes.push({ entry: entry, fields: fields });
    }
    if (!changes.length) {
      setAdminStatus('No changes to save. Edit a row or use Batch Apply first.', false);
      return;
    }
    changes.forEach(function (change) {
      applyItemFields(change.entry, {
        name: change.fields.name,
        label: change.fields.label,
        value: change.fields.value,
        state: change.fields.state,
        style: change.fields.style,
        old: change.fields.old,
        price: change.fields.price
      });
    });
    if (!persistCatalog()) {
      renderAdmin();
      setAdminStatus('The browser could not save these changes. Check your browser storage and try again.', true);
      return;
    }
    adminUi.bulkConfirmDelete = false;
    syncAfterCatalogChange();
    renderAdmin();
    setAdminStatus('Saved ' + changes.length + ' item' + (changes.length === 1 ? '' : 's') + ' in ' + context.group.title + '.', false);
  }

  function handleBulkApplyPrice() {
    const input = adminBody.querySelector('#bulkSetPrice');
    const raw = input ? String(input.value == null ? '' : input.value).trim() : '';
    const price = roundMoney(Number(raw));
    if (raw === '' || !isFinite(price) || price <= 0) {
      setAdminStatus('Enter a price greater than 0 in Set price.', true);
      if (input) input.focus();
      return;
    }
    const rows = bulkSelectedRows();
    if (!rows.length) {
      setAdminStatus('Select at least one item first.', true);
      return;
    }
    for (let i = 0; i < rows.length; i += 1) {
      const fields = readBulkRowFields(rows[i]);
      if (fields.old > 0 && price > fields.old) {
        setAdminStatus('The new price is higher than the original price on one selected item. Change or clear that original price first.', true);
        return;
      }
    }
    rows.forEach(function (row) {
      const target = row.querySelector('[data-bulk-field="price"]');
      if (target) target.value = String(price);
    });
    setAdminStatus('Applied price ' + money(price) + ' to ' + rows.length + ' selected item' + (rows.length === 1 ? '' : 's') + '. Click Save All Changes to store them.', false);
  }

  function handleBulkApplyOldPrice() {
    const input = adminBody.querySelector('#bulkSetOld');
    const raw = input ? String(input.value == null ? '' : input.value).trim() : '';
    const oldPrice = roundMoney(Number(raw));
    if (raw === '' || !isFinite(oldPrice) || oldPrice <= 0) {
      setAdminStatus('Enter an original price greater than 0 in Set optional original price.', true);
      if (input) input.focus();
      return;
    }
    const rows = bulkSelectedRows();
    if (!rows.length) {
      setAdminStatus('Select at least one item first.', true);
      return;
    }
    for (let i = 0; i < rows.length; i += 1) {
      const fields = readBulkRowFields(rows[i]);
      if (isFinite(fields.price) && fields.price > oldPrice) {
        setAdminStatus('The original price must be the same as or higher than the price on every selected item.', true);
        return;
      }
    }
    rows.forEach(function (row) {
      const target = row.querySelector('[data-bulk-field="old"]');
      if (target) target.value = String(oldPrice);
    });
    setAdminStatus('Applied original price ' + money(oldPrice) + ' to ' + rows.length + ' selected item' + (rows.length === 1 ? '' : 's') + '. Click Save All Changes to store them.', false);
  }

  function handleBulkClearDiscounts() {
    const rows = bulkSelectedRows();
    if (!rows.length) {
      setAdminStatus('Select at least one item first.', true);
      return;
    }
    rows.forEach(function (row) {
      const target = row.querySelector('[data-bulk-field="old"]');
      if (target) target.value = '';
    });
    setAdminStatus('Cleared the original price on ' + rows.length + ' selected item' + (rows.length === 1 ? '' : 's') + '. Click Save All Changes to store them.', false);
  }

  function handleBulkApplyTier() {
    const select = adminBody.querySelector('#bulkSetTier');
    const style = select ? select.value : '';
    if (!STYLE_TONES[style]) {
      setAdminStatus('Choose Visa or Master.', true);
      return;
    }
    const rows = bulkSelectedRows();
    if (!rows.length) {
      setAdminStatus('Select at least one item first.', true);
      return;
    }
    rows.forEach(function (row) {
      const target = row.querySelector('[data-bulk-field="style"]');
      if (target) target.value = style;
    });
    setAdminStatus('Applied tier tag ' + style + ' to ' + rows.length + ' selected item' + (rows.length === 1 ? '' : 's') + '. Click Save All Changes to store them.', false);
  }

  function handleBulkDeleteSelected() {
    const context = bulkGroupContext();
    if (!context) {
      adminUi.bulkCategoryId = '';
      adminUi.bulkGroupId = '';
      adminUi.bulkConfirmDelete = false;
      renderAdmin();
      setAdminStatus('That sub-group no longer exists. Nothing was changed.', true);
      return;
    }
    const rows = bulkSelectedRows();
    if (!rows.length) {
      setAdminStatus('Select at least one item first.', true);
      return;
    }
    if (!adminUi.bulkConfirmDelete) {
      adminUi.bulkConfirmDelete = true;
      const button = adminBody.querySelector('[data-admin-action="bulk-delete-selected"]');
      if (button) {
        button.classList.add('is-confirming');
        button.textContent = 'Confirm delete selected (' + rows.length + ')';
      }
      setAdminStatus('Click "Confirm delete selected" to remove ' + rows.length + ' item' + (rows.length === 1 ? '' : 's') + ' from ' + context.group.title + '. This cannot be undone.', false);
      return;
    }
    const ids = rows.map(function (row) { return row.getAttribute('data-bulk-row'); });
    context.group.items = context.group.items.filter(function (item) { return ids.indexOf(item.id) === -1; });
    adminUi.bulkConfirmDelete = false;
    if (adminUi.editItemId && ids.indexOf(adminUi.editItemId) !== -1) adminUi.editItemId = '';
    if (!persistCatalog()) {
      renderAdmin();
      setAdminStatus('The browser could not save this change. Check your browser storage and try again.', true);
      return;
    }
    syncAfterCatalogChange();
    ensureAdminSelections();
    renderAdmin();
    setAdminStatus('Deleted ' + ids.length + ' item' + (ids.length === 1 ? '' : 's') + ' from ' + context.group.title + '.', false);
  }

  function handleAdminSettingsSubmit(form) {
    const nameInput = adminField(form, 'brandName');
    const telegramInput = adminField(form, 'telegram');
    const telegram2Input = adminField(form, 'telegram2');
    const tabTitleInput = adminField(form, 'tabTitle');
    const name = cleanText(nameInput ? nameInput.value : '', 20) || BRAND_DEFAULTS.name;
    const tabTitle = cleanText(tabTitleInput ? tabTitleInput.value : '', 80) || BRAND_DEFAULTS.title;
    let telegram = String(telegramInput ? telegramInput.value : '').trim();
    telegram = telegram.replace(/^https?:\/\/(t\.me|telegram\.me)\//i, '').replace(/^@+/, '').replace(/\/+$/, '');
    let telegram2 = String(telegram2Input ? telegram2Input.value : '').trim();
    telegram2 = telegram2.replace(/^https?:\/\/(t\.me|telegram\.me)\//i, '').replace(/^@+/, '').replace(/\/+$/, '');

    if (!/^[A-Za-z0-9_]{3,32}$/.test(telegram)) {
      setFormMessage(form, 'Enter a Telegram username with 3 to 32 letters, numbers or underscores. Do not type the @ sign.', true);
      if (telegramInput) telegramInput.focus();
      return;
    }
    if (telegram2 && !/^[A-Za-z0-9_]{3,32}$/.test(telegram2)) {
      setFormMessage(form, 'Enter a second Telegram username with 3 to 32 letters, numbers or underscores, or leave it empty. Do not type the @ sign.', true);
      if (telegram2Input) telegram2Input.focus();
      return;
    }
    if (telegram2 && telegram2 === telegram) {
      setFormMessage(form, 'The second Telegram username must be different from the first one.', true);
      if (telegram2Input) telegram2Input.focus();
      return;
    }

    brandState.name = name;
    brandState.title = tabTitle;
    brandState.telegram = telegram;
    brandState.telegram2 = telegram2;
    NAV_KEYS.forEach(function (key) {
      const input = adminField(form, 'nav-' + key);
      brandState.nav[key] = cleanText(input ? input.value : '', 24) || NAV_DEFAULTS[key];
    });
    if (!persistBrand()) {
      setFormMessage(form, 'The browser could not save these settings. Check your browser storage and try again.', true);
      return;
    }
    applyBrand();
    if (nameInput) nameInput.value = brandState.name;
    if (tabTitleInput) tabTitleInput.value = brandState.title;
    if (telegramInput) telegramInput.value = telegram;
    if (telegram2Input) telegram2Input.value = telegram2;
    NAV_KEYS.forEach(function (key) {
      const input = adminField(form, 'nav-' + key);
      if (input) input.value = brandState.nav[key];
    });
    setFormMessage(form, '', false);
    setAdminStatus('Settings saved. Telegram buttons now open t.me/' + telegram + (telegram2 ? ' and t.me/' + telegram2 : '') + '. Navigation bar labels are updated.', false);
    showToast('Settings saved.');
  }

  function updatePageEditorPreview() {
    if (!adminBody) return;
    const form = adminBody.querySelector('form[data-admin-form="admin-pages"]');
    if (!form) return;
    const preview = form.querySelector('#adminPagePreview');
    if (!preview) return;
    const textarea = form.querySelector('#adminPageItems');
    const key = isInfoPageKey(adminUi.pageKey) ? adminUi.pageKey : '';
    const page = key ? getInfoPage(key) : null;
    const images = page && Array.isArray(page.inlineImages) ? page.inlineImages : [];
    const html = editorialBodyHTML(textarea ? textarea.value : '', images);
    preview.innerHTML = html || '<p class="admin-preview-empty">Your formatted article shows here as you type.</p>';
  }

  function replaceTextareaRange(textarea, start, end, replacement, nextStart, nextEnd) {
    textarea.focus();
    if (typeof textarea.setRangeText === 'function') {
      textarea.setRangeText(replacement, start, end, 'end');
    } else {
      textarea.value = textarea.value.slice(0, start) + replacement + textarea.value.slice(end);
    }
    if (typeof nextStart === 'number') {
      try {
        textarea.setSelectionRange(nextStart, typeof nextEnd === 'number' ? nextEnd : nextStart);
      } catch (error) { /* Ignore selection errors. */ }
    }
    updatePageEditorPreview();
  }

  function applyPageFormat(action) {
    if (!adminBody) return;
    const form = adminBody.querySelector('form[data-admin-form="admin-pages"]');
    const textarea = form ? form.querySelector('#adminPageItems') : null;
    if (!textarea) return;
    const value = textarea.value;
    const start = typeof textarea.selectionStart === 'number' ? textarea.selectionStart : value.length;
    const end = typeof textarea.selectionEnd === 'number' ? textarea.selectionEnd : start;
    const selected = value.slice(start, end);

    if (action === 'bold' || action === 'italic') {
      const mark = action === 'bold' ? '**' : '*';
      if (selected) {
        const isWrapped = selected.length > mark.length * 2 && selected.slice(0, mark.length) === mark && selected.slice(-mark.length) === mark;
        if (isWrapped) {
          const inner = selected.slice(mark.length, selected.length - mark.length);
          replaceTextareaRange(textarea, start, end, inner, start, start + inner.length);
        } else {
          const wrapped = mark + selected + mark;
          replaceTextareaRange(textarea, start, end, wrapped, start + mark.length, end + mark.length);
        }
        return;
      }
      const placeholder = action === 'bold' ? 'bold' : 'italic';
      const snippet = mark + placeholder + mark;
      replaceTextareaRange(textarea, start, end, snippet, start + mark.length, start + mark.length + placeholder.length);
      return;
    }

    let prefix = '';
    if (action === 'heading') prefix = '## ';
    else if (action === 'quote') prefix = '> ';
    else if (action === 'bullet') prefix = '- ';
    else return;

    const lineStart = value.lastIndexOf('\n', start - 1) + 1;
    let lineEnd = value.indexOf('\n', end);
    if (lineEnd === -1) lineEnd = value.length;
    const lines = value.slice(lineStart, lineEnd).split('\n');
    const stripped = lines.map(function (line) {
      return line.replace(/^\s*(#{2,6}\s+|>\s?|-\s+)/, '');
    });
    const allPrefixed = lines.every(function (line) {
      return !line.trim() || line.trim().indexOf(prefix.trim()) === 0;
    });
    const updated = allPrefixed
      ? stripped
      : stripped.map(function (line) { return line.trim() ? prefix + line.trim() : line; });
    const replacement = updated.join('\n');
    replaceTextareaRange(textarea, lineStart, lineEnd, replacement, lineStart, lineStart + replacement.length);
  }

  function requestInlineImageInsert() {
    if (!adminBody) return;
    const form = adminBody.querySelector('form[data-admin-form="admin-pages"]');
    const textarea = form ? form.querySelector('#adminPageItems') : null;
    const input = form ? form.querySelector('#adminPageInlineImageInput') : null;
    if (!textarea || !input) return;
    const value = textarea.value;
    adminUi.pageImageInsertAt = {
      start: typeof textarea.selectionStart === 'number' ? textarea.selectionStart : value.length,
      end: typeof textarea.selectionEnd === 'number' ? textarea.selectionEnd : value.length
    };
    input.value = '';
    input.click();
  }

  function insertInlineImageMarker(textarea, index, position) {
    const value = textarea.value;
    const marker = '[[image:' + index + ']]';
    const rawStart = position && typeof position.start === 'number' ? position.start : value.length;
    const rawEnd = position && typeof position.end === 'number' ? position.end : rawStart;
    const start = Math.max(0, Math.min(value.length, rawStart));
    const end = Math.max(start, Math.min(value.length, rawEnd));
    const lineStart = value.lastIndexOf('\n', start - 1) + 1;
    let lineEnd = value.indexOf('\n', end);
    if (lineEnd === -1) lineEnd = value.length;
    if (lineEnd < lineStart) lineEnd = lineStart;
    const lineEmpty = !value.slice(lineStart, lineEnd).trim();
    const replacement = lineEmpty
      ? marker
      : value.slice(lineStart, lineEnd) + '\n\n' + marker + (lineEnd < value.length ? '\n' : '');
    replaceTextareaRange(textarea, lineStart, lineEnd, replacement, lineStart + replacement.length, lineStart + replacement.length);
  }

  function handleAdminPagesSubmit(form) {
    const key = adminFieldValue(form, 'pageKey');
    if (!isInfoPageKey(key)) {
      setFormMessage(form, 'Choose a page to edit.', true);
      return;
    }
    const title = cleanText(adminFieldValue(form, 'pageTitle'), 48) || INFO_PAGE_DEFAULTS[key].title;
    const subheading = cleanText(adminFieldValue(form, 'pageSubheading'), 60) || INFO_PAGE_DEFAULTS[key].subheading;
    const lead = cleanText(adminFieldValue(form, 'pageLead'), 1000);
    const isArticle = isArticlePage(key);
    const items = [];
    if (!isArticle) {
      const rawItems = String(adminFieldValue(form, 'pageItems') || '').split('\n');
      for (let i = 0; i < rawItems.length; i += 1) {
        const line = rawItems[i].trim();
        if (!line) continue;
        const cut = line.indexOf('|');
        let heading = '';
        let text = '';
        if (cut === -1) {
          heading = cleanText(line, 200);
        } else {
          heading = cleanText(line.slice(0, cut), 200);
          text = cleanText(line.slice(cut + 1), 5000);
          if (!heading) heading = text;
        }
        if (!heading && !text) continue;
        items.push({ heading: heading || text, text: heading ? text : '' });
        if (items.length >= 300) break;
      }
    }

    const previous = infoPages[key];
    const images = previous && Array.isArray(previous.images) ? previous.images.slice() : [];
    const previousBody = previous && typeof previous.body === 'string' ? previous.body : '';
    const previousFeatured = previous && typeof previous.featured === 'string' ? previous.featured : '';
    const previousInlineImages = previous && Array.isArray(previous.inlineImages) ? previous.inlineImages.slice() : [];
    if (isArticle) {
      const body = cleanEditorialText(adminFieldValue(form, 'pageItems'), 500000);
      infoPages[key] = { subheading: subheading, title: title, lead: lead, images: images, items: [], body: body, featured: previousFeatured, inlineImages: previousInlineImages };
    } else {
      infoPages[key] = { subheading: subheading, title: title, lead: lead, images: images, items: items, body: previousBody, featured: previousFeatured, inlineImages: previousInlineImages };
    }
    if (!persistInfoPages()) {
      infoPages[key] = previous;
      setFormMessage(form, 'The browser could not save this page. Check your browser storage and try again.', true);
      return;
    }
    setFormMessage(form, '', false);
    if (pageKeyFromHash() === key) renderInfoPage(key);
    adminUi.pageKey = key;
    renderAdmin();
    setAdminStatus('Page saved for ' + INFO_PAGE_LABELS[key] + '.', false);
    showToast('Page saved.');
  }

  async function handleAdminPageShotUpload(input, slot) {
    const key = isInfoPageKey(adminUi.pageKey) ? adminUi.pageKey : '';
    const file = input.files && input.files[0];
    if (!key || !file) return;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
    if (!isAllowedImageFile(file, allowedTypes)) {
      setAdminStatus('Choose a JPG, PNG, WebP or AVIF image for the tutorial screenshot.', true);
      input.value = '';
      return;
    }
    const page = getInfoPage(key);
    if (!page || !Array.isArray(page.images) || page.images.length < 2) return;
    const previous = page.images.slice();
    setAdminStatus('Preparing screenshot…', false);
    input.disabled = true;

    try {
      const dataUrl = await prepareImage(file, 900, 1600, 'image/jpeg');
      page.images[slot] = dataUrl;
      if (!persistInfoPages()) {
        page.images = previous;
        throw new Error('The browser could not save this image. Try a smaller image.');
      }
      if (pageKeyFromHash() === key) renderInfoPage(key);
      adminUi.pageKey = key;
      renderAdmin();
      setAdminStatus('Tutorial screenshot ' + (slot + 1) + ' saved for ' + INFO_PAGE_LABELS[key] + '.', false);
    } catch (error) {
      setAdminStatus((error && error.message) || 'Could not use that image. Try another file.', true);
    } finally {
      input.disabled = false;
      input.value = '';
    }
  }

  async function handleAdminPageFeaturedUpload(input) {
    const key = isInfoPageKey(adminUi.pageKey) ? adminUi.pageKey : '';
    const file = input.files && input.files[0];
    if (!key || !file) return;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
    if (!isAllowedImageFile(file, allowedTypes)) {
      setAdminStatus('Choose a JPG, PNG, WebP or AVIF image for the featured image.', true);
      input.value = '';
      return;
    }
    const page = getInfoPage(key);
    if (!page) return;
    const previous = page.featured || '';
    setAdminStatus('Preparing featured image…', false);
    input.disabled = true;

    try {
      const dataUrl = await prepareImage(file, 1200, 1600, 'image/jpeg');
      page.featured = dataUrl;
      if (!persistInfoPages()) {
        page.featured = previous;
        throw new Error('The browser could not save this image. Try a smaller image.');
      }
      if (pageKeyFromHash() === key) renderInfoPage(key);
      adminUi.pageKey = key;
      updatePageFeaturedUi();
      setAdminStatus('Featured image saved for ' + INFO_PAGE_LABELS[key] + '.', false);
    } catch (error) {
      setAdminStatus((error && error.message) || 'Could not use that image. Try another file.', true);
    } finally {
      input.disabled = false;
      input.value = '';
    }
  }

  function updatePageFeaturedUi() {
    if (!adminBody) return;
    const key = isInfoPageKey(adminUi.pageKey) ? adminUi.pageKey : '';
    const page = key ? getInfoPage(key) : null;
    if (!page) return;
    const preview = adminBody.querySelector('#adminFeaturedPreview');
    if (preview) preview.innerHTML = page.featured ? '<img alt="" src="' + esc(page.featured) + '">' : icon('image');
    const removeWrap = adminBody.querySelector('#adminFeaturedRemove');
    if (removeWrap) {
      removeWrap.innerHTML = page.featured
        ? '<button class="admin-link-btn" type="button" data-admin-action="remove-page-featured">Remove featured image</button>'
        : '';
    }
  }

  async function handleAdminPageInlineImageUpload(input) {
    const key = isInfoPageKey(adminUi.pageKey) ? adminUi.pageKey : '';
    const file = input.files && input.files[0];
    if (!key || !file) return;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
    if (!isAllowedImageFile(file, allowedTypes)) {
      setAdminStatus('Choose a JPG, PNG, WebP or AVIF image for the article.', true);
      input.value = '';
      return;
    }
    const page = getInfoPage(key);
    if (!page) return;
    if (!Array.isArray(page.inlineImages)) page.inlineImages = [];
    if (page.inlineImages.length >= 60) {
      setAdminStatus('This article already has the maximum number of images.', true);
      input.value = '';
      return;
    }
    adminUi.pageKey = key;
    setAdminStatus('Preparing image…', false);
    input.disabled = true;

    try {
      const dataUrl = await prepareImage(file, 1000, 1500, 'image/jpeg');
      page.inlineImages.push(dataUrl);
      const index = page.inlineImages.length - 1;
      if (!persistInfoPages()) {
        page.inlineImages.pop();
        throw new Error('The browser could not save this image. Try a smaller image.');
      }
      const form = adminBody ? adminBody.querySelector('form[data-admin-form="admin-pages"]') : null;
      const textarea = form ? form.querySelector('#adminPageItems') : null;
      if (textarea) insertInlineImageMarker(textarea, index, adminUi.pageImageInsertAt);
      adminUi.pageImageInsertAt = null;
      if (pageKeyFromHash() === key) renderInfoPage(key);
      updatePageEditorPreview();
      setAdminStatus('Image added to the article. Tap Save page to keep it.', false);
    } catch (error) {
      setAdminStatus((error && error.message) || 'Could not use that image. Try another file.', true);
    } finally {
      input.disabled = false;
      input.value = '';
    }
  }

  function removeAdminPageFeatured() {
    const key = isInfoPageKey(adminUi.pageKey) ? adminUi.pageKey : '';
    if (!key) return;
    const page = getInfoPage(key);
    if (!page || !page.featured) return;
    const previous = page.featured;
    page.featured = '';
    if (!persistInfoPages()) {
      page.featured = previous;
      setAdminStatus('The browser could not remove this image. Check your browser storage and try again.', true);
      return;
    }
    if (pageKeyFromHash() === key) renderInfoPage(key);
    adminUi.pageKey = key;
    updatePageFeaturedUi();
    setAdminStatus('Featured image removed from ' + INFO_PAGE_LABELS[key] + '.', false);
    showToast('Featured image removed.');
  }

  function removeAdminPageShot(slot) {
    const key = isInfoPageKey(adminUi.pageKey) ? adminUi.pageKey : '';
    if (!key || !(slot === 0 || slot === 1)) return;
    const page = getInfoPage(key);
    if (!page || !Array.isArray(page.images) || !page.images[slot]) return;
    const previous = page.images.slice();
    page.images[slot] = '';
    if (!persistInfoPages()) {
      page.images = previous;
      setAdminStatus('The browser could not remove this screenshot. Check your browser storage and try again.', true);
      return;
    }
    if (pageKeyFromHash() === key) renderInfoPage(key);
    adminUi.pageKey = key;
    renderAdmin();
    setAdminStatus('Screenshot ' + (slot + 1) + ' removed from ' + INFO_PAGE_LABELS[key] + '.', false);
    showToast('Screenshot removed.');
  }

  function handleAdminPinSubmit(form) {
    const newInput = adminField(form, 'newPin');
    const confirmInput = adminField(form, 'confirmPin');
    const newPin = String(newInput ? newInput.value : '').replace(/[^0-9]/g, '');
    const confirmPin = String(confirmInput ? confirmInput.value : '').replace(/[^0-9]/g, '');

    if (!/^\d{4,8}$/.test(newPin)) {
      setFormMessage(form, 'Enter a new Admin PIN with 4 to 8 digits.', true);
      if (newInput) newInput.focus();
      return;
    }
    if (confirmPin !== newPin) {
      setFormMessage(form, 'The PINs do not match. Type the new PIN again.', true);
      if (confirmInput) confirmInput.focus();
      return;
    }
    if (!saveAdminPin(newPin)) {
      setFormMessage(form, 'The browser could not save the new PIN. Check your browser storage and try again.', true);
      return;
    }

    if (newInput) newInput.value = '';
    if (confirmInput) confirmInput.value = '';
    setFormMessage(form, '', false);
    if (liveSaveReady) scheduleLiveSave();
    setAdminStatus('Admin PIN changed. Use the new PIN the next time you unlock the Admin Panel.', false);
    showToast('Admin PIN changed.');
  }

  function handleGithubTokenSubmit(form) {
    const input = adminField(form, 'githubToken');
    const token = String(input ? input.value : '').trim();
    if (!saveGithubToken(token)) {
      setFormMessage(form, 'The browser could not save the token. Check your browser storage and try again.', true);
      return;
    }
    setFormMessage(form, '', false);
    if (token) {
      setAdminStatus('GitHub token saved in this browser. You can now save changes to the live site.', false);
      showToast('GitHub token saved.');
    } else {
      setAdminStatus('GitHub token removed from this browser.', false);
      showToast('GitHub token removed.');
    }
  }

  async function handleAdminImageUpload(input, kind) {
    const file = input.files && input.files[0];
    if (!file) return;
    const isBanner = kind === 'banner';
    const isFavicon = kind === 'favicon';
    const isFooter = kind === 'footer';
    const allowedTypes = (isBanner || isFooter || isFavicon) ? ['image/jpeg', 'image/png', 'image/webp'] : ['image/png', 'image/svg+xml', 'image/webp'];

    if (allowedTypes.indexOf(file.type) === -1) {
      setAdminStatus(isFavicon ? 'Choose a JPG, PNG or WebP image for the browser tab.' : (isFooter ? 'Choose a JPG, PNG or WebP image for the footer.' : (isBanner ? 'Choose a JPG, PNG or WebP image for the banner.' : 'Choose a PNG, SVG or WebP image for the logo.')), true);
      input.value = '';
      return;
    }

    const previous = isFavicon ? brandState.favicon : (isFooter ? brandState.footer : (isBanner ? brandState.banner : brandState.logo));
    setAdminStatus(isFavicon ? 'Preparing browser tab image…' : (isFooter ? 'Preparing footer image…' : (isBanner ? 'Preparing banner…' : 'Preparing logo…')), false);
    input.disabled = true;

    try {
      const dataUrl = isFavicon
        ? await prepareImage(file, 256, 256, 'image/png')
        : (isFooter ? await prepareImage(file, 1600, 500, 'image/jpeg') : (isBanner ? await prepareImage(file, 1600, 360, 'image/jpeg') : await prepareImage(file, 360, 160, 'image/png')));
      if (isFavicon) brandState.favicon = dataUrl;
      else if (isFooter) brandState.footer = dataUrl;
      else if (isBanner) brandState.banner = dataUrl;
      else brandState.logo = dataUrl;

      if (!persistBrand()) {
        if (isFavicon) brandState.favicon = previous;
        else if (isFooter) brandState.footer = previous;
        else if (isBanner) brandState.banner = previous;
        else brandState.logo = previous;
        throw new Error('The browser could not save this image. Try a smaller image.');
      }
      applyBrand();
      updateAdminImagePreviews();
      setAdminStatus(isFavicon ? 'Browser tab image saved. It now shows next to your store name in the browser tab.' : (isFooter ? 'Footer image saved. It now shows at the bottom of every page.' : (isBanner ? 'Banner image saved. It now shows across the top of the store.' : 'Logo image saved. It now shows in the header.')), false);
    } catch (error) {
      setAdminStatus((error && error.message) || 'Could not use that image. Try another file.', true);
    } finally {
      input.disabled = false;
      input.value = '';
    }
  }


  function handleResetFooterFromAdmin() {
    brandState.footer = '';
    if (!persistBrand()) {
      setAdminStatus('The browser could not reset the footer image.', true);
      return;
    }
    applyBrand();
    updateAdminImagePreviews();
    setAdminStatus('Footer image reset to the default artwork.', false);
    showToast('Default footer image restored.');
  }

  function handleResetHeaderFromAdmin() {
    brandState.banner = '';
    brandState.logo = '';
    brandState.name = BRAND_DEFAULTS.name;
    brandState.title = BRAND_DEFAULTS.title;
    NAV_KEYS.forEach(function (key) { brandState.nav[key] = NAV_DEFAULTS[key]; });
    if (!persistBrand()) {
      setAdminStatus('The browser could not reset the header.', true);
      return;
    }
    applyBrand();
    updateAdminImagePreviews();
    const nameInput = $('adminBrandNameInput');
    if (nameInput) nameInput.value = brandState.name;
    const tabTitleInput = $('adminTabTitleInput');
    if (tabTitleInput) tabTitleInput.value = brandState.title;
    NAV_KEYS.forEach(function (key) {
      const navInput = $('adminNav-' + key);
      if (navInput) navInput.value = brandState.nav[key];
    });
    setAdminStatus('Header reset to the default marble banner, brand text, browser tab title and navigation bar labels. Telegram settings were kept.', false);
  }

  function moveCategory(id, direction) {
    const index = catalogState.categories.findIndex(function (category) { return category.id === id; });
    const target = index + direction;
    if (index === -1 || target < 0 || target >= catalogState.categories.length) return;
    const list = catalogState.categories;
    const moved = list[index];
    list[index] = list[target];
    list[target] = moved;
    if (!persistCatalog()) {
      list[target] = list[index];
      list[index] = moved;
      setAdminStatus('The browser could not save the new category order. Check your browser storage and try again.', true);
      return;
    }
    adminUi.pendingDelete = '';
    syncAfterCatalogChange();
    renderAdmin();
    setAdminStatus('Moved "' + moved.title + '" to position ' + (target + 1) + ' of ' + list.length + '. The storefront now uses this order.', false);
  }

  function duplicateCatalogItem(id) {
    const context = findItemContext(id);
    if (!context) return;
    const source = context.item;
    const clone = Object.assign({}, source, { id: makeProductId(), custom: true });
    clone.features = Array.isArray(source.features) ? source.features.slice() : source.features;
    clone.badges = Array.isArray(source.badges) ? source.badges.map(function (badge) { return Object.assign({}, badge); }) : source.badges;
    clone.cat = context.category.id;
    clone.groupId = context.group.id;
    const insertAt = context.group.items.indexOf(source) + 1;
    context.group.items.splice(insertAt, 0, clone);
    if (!persistCatalog()) {
      context.group.items.splice(insertAt, 1);
      setAdminStatus('The browser could not save the duplicate. Check your browser storage and try again.', true);
      return;
    }
    adminUi.tab = 'items';
    adminUi.itemCategoryId = context.category.id;
    adminUi.itemGroupId = context.group.id;
    adminUi.editItemId = clone.id;
    adminUi.pendingDelete = '';
    syncAfterCatalogChange();
    renderAdmin();
    setAdminStatus('Item duplicated. Change the state code or price, then press Update item.', false);
    const target = adminBody.querySelector('#adminItemState');
    if (target) { target.focus(); if (target.scrollIntoView) target.scrollIntoView({ block: 'nearest' }); }
  }

  function resetCatalogToSeed() {
    if (!window.confirm('Load the default seed? This replaces all categories, sub-groups and items. Your header images, Telegram username and Admin PIN stay the same.')) return;
    const previousCatalog = catalogState;
    catalogState = buildDefaultCatalog();
    if (!persistCatalog()) {
      catalogState = previousCatalog;
      setAdminStatus('The browser could not load the default seed. Check your browser storage and try again.', true);
      return;
    }
    adminUi.editCategoryId = '';
    adminUi.editGroupId = '';
    adminUi.editItemId = '';
    adminUi.pendingDelete = '';
    adminUi.groupCategoryId = '';
    adminUi.itemCategoryId = '';
    adminUi.itemGroupId = '';
    adminUi.expandedCategories = {};
    ensureAdminSelections();
    syncAfterCatalogChange();
    renderAdmin();
    let groupCount = 0;
    let itemCount = 0;
    catalogState.categories.forEach(function (category) {
      groupCount += category.subGroups.length;
      itemCount += countCategoryItems(category);
    });
    setAdminStatus('Default seed loaded: ' + catalogState.categories.length + ' categories, ' + groupCount + ' sub-groups, ' + itemCount + ' items. Header images, Telegram settings and Admin PIN were kept.', false);
  }

  function getInfoPagesSnapshot() {
    if (!infoPages) loadInfoPages();
    return infoPages || {};
  }

  function buildBackupPayload() {
    return {
      app: 'drop-store',
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: {
        brandName: brandState.name,
        tabTitle: brandState.title,
        telegram: brandState.telegram || DEFAULT_TELEGRAM,
        telegram2: brandState.telegram2 || '',
        banner: brandState.banner,
        logo: brandState.logo,
        footer: brandState.footer,
        favicon: brandState.favicon,
        nav: Object.assign({}, brandState.nav),
        adminPin: getAdminPin()
      },
      catalog: catalogState,
      infoPages: { version: 1, pages: getInfoPagesSnapshot() }
    };
  }

  var liveSaveTimer = 0;
  var liveSaveReady = false;
  var liveSaveBusy = false;
  var liveSaveQueued = false;

  function saveToLiveSite(opts) {
    opts = opts || {};
    if (!window.fetch) {
      if (!opts.silent) setAdminStatus('This browser cannot save to the live site. Use a newer browser.', true);
      return Promise.resolve(false);
    }
    var token = getGithubToken();
    if (!token) {
      if (!opts.silent) setAdminStatus('No GitHub token saved. Open Admin > Settings and paste your GitHub token first.', true);
      return Promise.resolve(false);
    }
    if (liveSaveBusy) { liveSaveQueued = true; return Promise.resolve(false); }
    liveSaveBusy = true;
    if (!opts.silent) setAdminStatus('Saving to the live site…', false);

    var GITHUB_REPO = 'mamooni/drop-store';
    var GITHUB_BRANCH = 'main';
    var GITHUB_FILE = 'site-data.json';
    var api = 'https://api.github.com/repos/' + GITHUB_REPO + '/contents/' + GITHUB_FILE;
    var headers = {
      'authorization': 'Bearer ' + token,
      'accept': 'application/vnd.github+json',
      'content-type': 'application/json',
      'user-agent': 'drop-store-save'
    };

    var text = JSON.stringify(buildBackupPayload());

    function attempt(tryNo) {
      return window.fetch(api + '?ref=' + encodeURIComponent(GITHUB_BRANCH) + '&_ts=' + Date.now(), { headers: headers, cache: 'no-store' }).then(function (headRes) {
        var sha = '';
        if (headRes.ok) {
          return headRes.json().then(function (info) {
            if (info && info.sha) sha = info.sha;
            return sha;
          }).catch(function () { return sha; });
        }
        return sha;
      }).then(function (sha) {
        var bytes = new TextEncoder().encode(text);
        var binary = '';
        for (var i = 0; i < bytes.length; i += 0x8000) {
          binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        }
        var content = btoa(binary);
        var body = {
          message: 'Update store data from admin panel',
          content: content,
          branch: GITHUB_BRANCH
        };
        if (sha) body.sha = sha;
        return window.fetch(api, {
          method: 'PUT',
          headers: headers,
          body: JSON.stringify(body)
        });
      }).then(function (response) {
        if (!response.ok) {
          return response.json().catch(function () { return {}; }).then(function (info) {
            var msg = (info && (info.message || info.error)) || 'Could not save to GitHub.';
            if (response.status === 401 || response.status === 403) msg = 'GitHub token is invalid or lacks write access. Check the token in Admin > Settings.';
            if (response.status === 409 && tryNo < 2) {
              return attempt(tryNo + 1);
            }
            throw new Error(msg);
          });
        }
        if (!opts.silent) {
          setAdminStatus('Saved to GitHub. Render will show the new content after it rebuilds.', false);
          showToast('Saved to live site.');
        }
        return true;
      });
    }

    return attempt(0).catch(function (error) {
      if (!opts.silent) setAdminStatus((error && error.message) || 'Could not reach GitHub. Check your internet connection and try again.', true);
      return false;
    }).then(function (ok) {
      liveSaveBusy = false;
      if (liveSaveQueued) { liveSaveQueued = false; return saveToLiveSite({ silent: true }); }
      return ok;
    });
  }

  function scheduleLiveSave() {
    window.clearTimeout(liveSaveTimer);
    liveSaveTimer = window.setTimeout(function () { saveToLiveSite({ silent: false }); }, 400);
  }

  // Backward name (old button/action).
  function publishLiveSite() { return saveToLiveSite({ silent: false }); }

  function exportAdminBackup() {
    const payload = buildBackupPayload();

    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'drop-store-backup.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      setAdminStatus('Backup exported as drop-store-backup.json.', false);
    } catch (error) {
      setAdminStatus('Could not export the backup in this browser.', true);
    }
  }

  async function importAdminBackup(file) {
    if (!file) return;
    setAdminStatus('Reading backup…', false);

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      let rawCatalog = null;
      if (data && data.catalog && Array.isArray(data.catalog.categories)) rawCatalog = data.catalog;
      else if (data && Array.isArray(data.categories)) rawCatalog = { categories: data.categories };
      else if (Array.isArray(data)) rawCatalog = { categories: data };
      if (!rawCatalog) throw new Error('This JSON file has no store categories. Choose a backup exported from this Admin Panel.');

      const rawPages = data && typeof data === 'object' ? (data.infoPages || data.pages || null) : null;
      const importedPages = rawPages && typeof rawPages === 'object' ? normalizeInfoPages(rawPages) : null;
      const previousPages = getInfoPagesSnapshot();
      const nextCatalog = normalizeCatalog(rawCatalog);
      const settings = data && typeof data === 'object' ? (data.settings || data.brand || null) : null;
      const previousCatalog = catalogState;
      const previousBrand = { name: brandState.name, title: brandState.title, banner: brandState.banner, logo: brandState.logo, footer: brandState.footer, favicon: brandState.favicon, telegram: brandState.telegram, telegram2: brandState.telegram2, nav: Object.assign({}, brandState.nav) };
      const previousPin = getAdminPin();
      let nextPin = previousPin;

      catalogState = nextCatalog;
      if (settings && typeof settings === 'object') {
        const importedName = typeof settings.brandName === 'string' ? settings.brandName : settings.name;
        if (typeof importedName === 'string') brandState.name = cleanText(importedName, 20) || BRAND_DEFAULTS.name;
        if (typeof settings.tabTitle === 'string') brandState.title = cleanText(settings.tabTitle, 80) || BRAND_DEFAULTS.title;
        if (Object.prototype.hasOwnProperty.call(settings, 'banner')) brandState.banner = isImageData(settings.banner) ? settings.banner : '';
        if (Object.prototype.hasOwnProperty.call(settings, 'logo')) brandState.logo = isImageData(settings.logo) ? settings.logo : '';
        if (Object.prototype.hasOwnProperty.call(settings, 'footer')) brandState.footer = isImageData(settings.footer) ? settings.footer : '';
        if (Object.prototype.hasOwnProperty.call(settings, 'favicon')) brandState.favicon = isImageData(settings.favicon) ? settings.favicon : '';
        if (typeof settings.telegram === 'string') {
          const importedHandle = settings.telegram.trim().replace(/^@+/, '');
          if (/^[A-Za-z0-9_]{3,32}$/.test(importedHandle)) brandState.telegram = importedHandle;
        }
        brandState.telegram2 = '';
        if (typeof settings.telegram2 === 'string') {
          const importedHandle2 = settings.telegram2.trim().replace(/^@+/, '');
          if (/^[A-Za-z0-9_]{3,32}$/.test(importedHandle2)) brandState.telegram2 = importedHandle2;
        }
        if (settings.nav && typeof settings.nav === 'object') {
          NAV_KEYS.forEach(function (key) {
            brandState.nav[key] = typeof settings.nav[key] === 'string' && settings.nav[key].trim()
              ? cleanText(settings.nav[key], 24)
              : NAV_DEFAULTS[key];
          });
        }
        if (typeof settings.adminPin === 'string' && /^\d{4,8}$/.test(settings.adminPin)) nextPin = settings.adminPin;
      }

      const pinChanged = nextPin !== previousPin;
      const pinSaved = pinChanged ? saveAdminPin(nextPin) : true;
      const catalogSaved = persistCatalog();
      const brandSaved = settings ? persistBrand() : true;
      if (importedPages) infoPages = importedPages;
      const pagesSaved = importedPages ? persistInfoPages() : true;
      if (!catalogSaved || !brandSaved || !pinSaved || !pagesSaved) {
        catalogState = previousCatalog;
        brandState.name = previousBrand.name;
        brandState.title = previousBrand.title;
        brandState.banner = previousBrand.banner;
        brandState.logo = previousBrand.logo;
        brandState.footer = previousBrand.footer;
        brandState.favicon = previousBrand.favicon;
        brandState.telegram = previousBrand.telegram;
        brandState.telegram2 = previousBrand.telegram2;
        brandState.nav = Object.assign({}, previousBrand.nav);
        infoPages = previousPages;
        rebuildProductMap();
        persistCatalog();
        if (settings) persistBrand();
        persistInfoPages();
        if (pinChanged) saveAdminPin(previousPin);
        applyBrand();
        throw new Error('The browser could not save the imported backup. Try a smaller backup file.');
      }

      adminUi.editCategoryId = '';
      adminUi.editGroupId = '';
      adminUi.editItemId = '';
      adminUi.pendingDelete = '';
      adminUi.groupCategoryId = '';
      adminUi.itemCategoryId = '';
      adminUi.itemGroupId = '';
      adminUi.expandedCategories = {};
      applyBrand();
      ensureAdminSelections();
      syncAfterCatalogChange();
      renderAdmin();
      setAdminStatus('Backup imported. Categories, items, images, Telegram settings, page text and the Admin PIN are now live.', false);
      showToast('Backup imported.');
    } catch (error) {
      setAdminStatus((error && error.message) || 'Could not import that file. Choose a valid JSON backup.', true);
    } finally {
      if (adminImportInput) adminImportInput.value = '';
    }
  }

  function initAdmin() {
    if (!adminLayer) return;

    adminLayer.addEventListener('click', function (event) {
      if (event.target.closest('[data-admin-close]')) {
        closeAdmin();
        return;
      }

      const tabButton = event.target.closest('[data-admin-tab]');
      if (tabButton) {
        adminUi.tab = tabButton.getAttribute('data-admin-tab');
        adminUi.pendingDelete = '';
        adminUi.bulkCategoryId = '';
        adminUi.bulkGroupId = '';
        adminUi.bulkConfirmDelete = false;
        setAdminStatus('', false);
        renderAdmin();
        return;
      }

      const formatButton = event.target.closest('[data-format-action]');
      if (formatButton) {
        const formatAction = formatButton.getAttribute('data-format-action');
        if (formatAction === 'image') requestInlineImageInsert();
        else applyPageFormat(formatAction);
        return;
      }

      const actionButton = event.target.closest('[data-admin-action]');
      if (!actionButton) return;
      const action = actionButton.getAttribute('data-admin-action');
      const id = actionButton.getAttribute('data-id') || '';
      const categoryId = actionButton.getAttribute('data-cat') || '';

      if (action === 'export') {
        exportAdminBackup();
        return;
      }
      if (action === 'publish-live') {
        publishLiveSite();
        return;
      }
      if (action !== 'delete-category' && action !== 'delete-group' && action !== 'delete-item') {
        adminUi.pendingDelete = '';
      }
      if (action !== 'bulk-delete-selected') resetBulkDeleteConfirm();

      switch (action) {
        case 'delete-category':
          handleAdminDelete('category', id, action);
          break;
        case 'delete-group':
          if (categoryId) adminUi.groupCategoryId = categoryId;
          handleAdminDelete('group', id, action);
          break;
        case 'delete-item':
          handleAdminDelete('item', id, action);
          break;
        case 'edit-category':
          adminUi.editCategoryId = id;
          adminUi.tab = 'catalog';
          setAdminStatus('', false);
          renderAdmin();
          {
            const target = adminBody.querySelector('#adminCatTitle');
            if (target) { target.focus(); if (target.scrollIntoView) target.scrollIntoView({ block: 'nearest' }); }
          }
          break;
        case 'cancel-category-edit':
          adminUi.editCategoryId = '';
          renderAdmin();
          break;
        case 'edit-group': {
          if (categoryId) adminUi.groupCategoryId = categoryId;
          const category = findCategory(adminUi.groupCategoryId);
          if (!category) break;
          const group = category.subGroups.find(function (entry) { return entry.id === id; });
          if (!group) break;
          adminUi.editGroupId = id;
          adminUi.tab = 'catalog';
          adminUi.expandedCategories[category.id] = true;
          setAdminStatus('', false);
          renderAdmin();
          const target = adminBody.querySelector('#adminGroupTitle');
          if (target) { target.focus(); if (target.scrollIntoView) target.scrollIntoView({ block: 'nearest' }); }
          break;
        }
        case 'toggle-category-row':
          adminUi.expandedCategories[id] = !adminUi.expandedCategories[id];
          adminUi.pendingDelete = '';
          renderAdmin();
          break;
        case 'move-category-up':
          moveCategory(id, -1);
          break;
        case 'move-category-down':
          moveCategory(id, 1);
          break;
        case 'add-subgroup': {
          const category = findCategory(id);
          if (!category) break;
          adminUi.groupCategoryId = category.id;
          adminUi.editGroupId = '';
          adminUi.expandedCategories[category.id] = true;
          adminUi.tab = 'catalog';
          setAdminStatus('Add a sub-group to ' + category.title + ' with the form below.', false);
          renderAdmin();
          const target = adminBody.querySelector('#adminGroupTitle');
          if (target) { target.focus(); if (target.scrollIntoView) target.scrollIntoView({ block: 'center' }); }
          break;
        }
        case 'bulk-edit-group': {
          if (!categoryId) break;
          const bulkCategory = findCategory(categoryId);
          const bulkGroup = bulkCategory ? findGroup(categoryId, id) : null;
          if (!bulkCategory || !bulkGroup) break;
          adminUi.tab = 'bulk';
          adminUi.bulkCategoryId = bulkCategory.id;
          adminUi.bulkGroupId = bulkGroup.id;
          adminUi.bulkConfirmDelete = false;
          adminUi.pendingDelete = '';
          setAdminStatus('', false);
          renderAdmin();
          {
            const card = adminBody.querySelector('.admin-bulk-card');
            if (card && typeof card.scrollIntoView === 'function') card.scrollIntoView({ block: 'start' });
          }
          break;
        }
        case 'close-bulk-edit':
          adminUi.tab = 'bulk';
          adminUi.bulkCategoryId = '';
          adminUi.bulkGroupId = '';
          adminUi.bulkConfirmDelete = false;
          setAdminStatus('', false);
          renderAdmin();
          break;
        case 'bulk-apply-price':
          handleBulkApplyPrice();
          break;
        case 'bulk-apply-old':
          handleBulkApplyOldPrice();
          break;
        case 'bulk-clear-old':
          handleBulkClearDiscounts();
          break;
        case 'bulk-apply-tier':
          handleBulkApplyTier();
          break;
        case 'bulk-delete-selected':
          handleBulkDeleteSelected();
          break;
        case 'bulk-save-all':
          handleBulkSaveAll();
          break;
        case 'add-item-to-group': {
          if (categoryId) adminUi.itemCategoryId = categoryId;
          adminUi.itemGroupId = id;
          adminUi.editItemId = '';
          adminUi.tab = 'items';
          setAdminStatus('', false);
          ensureAdminSelections();
          renderAdmin();
          const target = adminBody.querySelector('#adminItemValue');
          if (target) { target.focus(); if (target.scrollIntoView) target.scrollIntoView({ block: 'nearest' }); }
          break;
        }
        case 'duplicate-item':
          duplicateCatalogItem(id);
          break;
        case 'cancel-group-edit':
          adminUi.editGroupId = '';
          renderAdmin();
          break;
        case 'edit-item': {
          const context = findItemContext(id);
          if (!context) break;
          adminUi.tab = 'items';
          adminUi.itemCategoryId = context.category.id;
          adminUi.itemGroupId = context.group.id;
          adminUi.editItemId = id;
          setAdminStatus('', false);
          renderAdmin();
          const target = adminBody.querySelector('#adminItemName');
          if (target) { target.focus(); if (target.scrollIntoView) target.scrollIntoView({ block: 'nearest' }); }
          break;
        }
        case 'cancel-item-edit':
          adminUi.editItemId = '';
          renderAdmin();
          break;
        case 'go-catalog':
          adminUi.tab = 'catalog';
          setAdminStatus('', false);
          renderAdmin();
          break;
        case 'remove-page-shot':
          removeAdminPageShot(Number(actionButton.getAttribute('data-shot')));
          break;
        case 'remove-page-featured':
          removeAdminPageFeatured();
          break;
        case 'reset-header':
          handleResetHeaderFromAdmin();
          break;
        case 'reset-footer':
          handleResetFooterFromAdmin();
          break;
        case 'reset-favicon':
          brandState.favicon = '';
          if (persistBrand()) {
            applyBrand();
            updateAdminImagePreviews();
            setAdminStatus('Browser tab image reset to the default drop icon.', false);
            showToast('Default browser tab image restored.');
          } else {
            setAdminStatus('The browser could not reset the browser tab image.', true);
          }
          break;
        case 'reset-catalog':
          resetCatalogToSeed();
          break;
        default:
          break;
      }
    });

    adminLayer.addEventListener('submit', function (event) {
      const form = event.target.closest('form[data-admin-form]');
      if (!form) return;
      event.preventDefault();
      const formType = form.getAttribute('data-admin-form');
      if (formType === 'admin-category') handleAdminCategorySubmit(form);
      else if (formType === 'admin-group') handleAdminGroupSubmit(form);
      else if (formType === 'admin-item') handleAdminItemSubmit(form);
      else if (formType === 'admin-pages') handleAdminPagesSubmit(form);
      else if (formType === 'admin-settings') handleAdminSettingsSubmit(form);
      else if (formType === 'admin-pin') handleAdminPinSubmit(form);
      else if (formType === 'github-token') handleGithubTokenSubmit(form);
    });

    adminLayer.addEventListener('change', function (event) {
      const target = event.target;
      if (!target) return;

      if (target === adminImportInput) {
        importAdminBackup(target.files && target.files[0]);
        return;
      }
      if (target.id === 'adminBannerInput') {
        handleAdminImageUpload(target, 'banner');
        return;
      }
      if (target.id === 'adminLogoInput') {
        handleAdminImageUpload(target, 'logo');
        return;
      }
      if (target.id === 'adminFooterInput') {
        handleAdminImageUpload(target, 'footer');
        return;
      }
      if (target.id === 'adminFaviconInput') {
        handleAdminImageUpload(target, 'favicon');
        return;
      }
      if (target.getAttribute && target.getAttribute('data-page-shot') !== null) {
        handleAdminPageShotUpload(target, Number(target.getAttribute('data-page-shot')));
        return;
      }
      if (target.getAttribute && target.getAttribute('data-page-inline-image') !== null) {
        handleAdminPageInlineImageUpload(target);
        return;
      }
      if (target.getAttribute && target.getAttribute('data-page-featured') !== null) {
        handleAdminPageFeaturedUpload(target);
        return;
      }
      if (target.id === 'adminPageSelect') {
        adminUi.pageKey = isInfoPageKey(target.value) ? target.value : 'how-to-buy';
        adminUi.pageImageInsertAt = null;
        setAdminStatus('', false);
        renderAdmin();
        return;
      }

      if (target.id === 'bulkSelectAll') {
        const checked = Boolean(target.checked);
        Array.prototype.forEach.call(adminBody.querySelectorAll('[data-bulk-check]'), function (box) { box.checked = checked; });
        updateBulkSelectionUi();
        return;
      }
      if (target.hasAttribute && target.hasAttribute('data-bulk-check')) {
        updateBulkSelectionUi();
        return;
      }

      if (target.name === 'groupCategory') {
        adminUi.groupCategoryId = target.value;
        adminUi.editGroupId = '';
        adminUi.pendingDelete = '';
        setAdminStatus('', false);
        renderAdmin();
      } else if (target.name === 'itemCategory') {
        adminUi.itemCategoryId = target.value;
        adminUi.editItemId = '';
        adminUi.pendingDelete = '';
        setAdminStatus('', false);
        ensureAdminSelections();
        renderAdmin();
      } else if (target.name === 'itemGroup') {
        adminUi.itemGroupId = target.value;
        adminUi.editItemId = '';
        adminUi.pendingDelete = '';
        setAdminStatus('', false);
        renderAdmin();
      }
    });

    adminLayer.addEventListener('input', function (event) {
      const target = event.target;
      if (!target || !target.closest) return;
      if (target.name === 'state' && target.closest('form[data-admin-form="admin-item"]')) {
        const cleaned = target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 2);
        if (target.value !== cleaned) target.value = cleaned;
      }
      if (target.getAttribute && target.getAttribute('data-bulk-field') === 'state') {
        const cleanedBulk = target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 2);
        if (target.value !== cleanedBulk) target.value = cleanedBulk;
      }
      if (target.getAttribute && target.getAttribute('data-bulk-field') === 'name') {
        const bulkItem = target.closest('[data-bulk-row]');
        const title = bulkItem ? bulkItem.querySelector('[data-bulk-title]') : null;
        if (title) title.textContent = target.value;
      }
      if ((target.name === 'newPin' || target.name === 'confirmPin') && target.closest('form[data-admin-form="admin-pin"]')) {
        const cleanedPin = target.value.replace(/[^0-9]/g, '').slice(0, 8);
        if (target.value !== cleanedPin) target.value = cleanedPin;
      }
      if (target.id === 'adminPageItems' && target.closest('form[data-admin-form="admin-pages"]')) {
        updatePageEditorPreview();
      }
      const form = target.closest('form');
      if (form) setFormMessage(form, '', false);
    });

    document.addEventListener('keydown', function (event) {
      if (!adminIsOpen) return;
      const keyTarget = event.target;
      if ((event.key === 'Enter' || event.key === ' ')
        && keyTarget && keyTarget.getAttribute
        && keyTarget.getAttribute('data-admin-action')
        && keyTarget.tagName !== 'BUTTON'
        && keyTarget.tagName !== 'A') {
        event.preventDefault();
        keyTarget.click();
        return;
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        closeAdmin();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = Array.from(adminDialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter(function (element) {
        return element.getClientRects().length > 0 && !element.closest('[inert]');
      });

      if (!focusable.length) {
        event.preventDefault();
        adminDialog.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || active === adminDialog || !adminDialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Sheet content builders
     ------------------------------------------------------------------------ */

  function howToBuySheet() {
    return '<p class="sheet-lead">New here? You can go from browsing to a confirmed order in under a minute.</p>'
      + '<ol class="step-list">'
      + '<li class="step-item"><span class="step-num">01</span><div><h3>Pick your item</h3><p>Open a category and tap <strong>Buy</strong> to open Telegram with your order filled in. Tap <strong>Copy</strong> to copy the same order message for chat.</p></div></li>'
      + '<li class="step-item"><span class="step-num">02</span><div><h3>Check your bag</h3><p>Change quantities or add a promo code. Try <strong>DROP10</strong> for 10% off.</p></div></li>'
      + '<li class="step-item"><span class="step-num">03</span><div><h3>Confirm and pay</h3><p>Send your order message in Telegram. Confirm the item is in stock, then complete payment as support directs.</p></div></li>'
      + '<li class="step-item"><span class="step-num">04</span><div><h3>Get your order number</h3><p>Your order number is saved on this device. Use <strong>Order Lookup</strong> to find it again. Your digital item arrives on Telegram after payment.</p></div></li>'
      + '</ol>'
      + '<div class="sheet-actions">'
      + '<button class="btn btn-primary btn-block" type="button" data-close-sheet data-scroll-to="catalog">Browse today\'s drop</button>'
      + '<button class="btn btn-ghost btn-block" type="button" data-sheet="support">Contact support</button>'
      + '</div>';
  }

  function tutorialsSheet() {
    const page = getInfoPage('tutorials');
    return (page.lead ? '<p class="sheet-lead">' + esc(page.lead) + '</p>' : '')
      + editorialArticleHTML(page, page.items.slice())
      + '<div class="sheet-actions">'
      + '<button class="btn btn-primary btn-block" type="button" data-close-sheet data-scroll-to="catalog">Start shopping</button>'
      + '<button class="btn btn-ghost btn-block" type="button" data-sheet="support">Ask support</button>'
      + '</div>';
  }

  function howItWorksSheet() {
    return '<p class="sheet-lead">The store runs on a simple rhythm: limited stock, three drops a day, one live countdown.</p>'
      + '<div class="feature-stack">'
      + '<div class="info-card"><span class="info-icon">' + icon('clock') + '</span><div><h3>Three drops, every day</h3><p>Stock refreshes at 14:00, 17:00 and 20:00 in the time zone you choose. Every drop brings new prices and limited quantities.</p></div></div>'
      + '<div class="info-card"><span class="info-icon">' + icon('refresh') + '</span><div><h3>The timer keeps you ready</h3><p>The countdown always points to the next drop. When it reaches zero, it resets to the following drop by itself.</p></div></div>'
      + '<div class="info-card"><span class="info-icon">' + icon('globe') + '</span><div><h3>Times follow your zone</h3><p>Pick your city in the Time Zone card. The schedule, timer and next-drop label all update for that zone.</p></div></div>'
      + '<div class="info-card"><span class="info-icon">' + icon('bolt') + '</span><div><h3>Digital delivery, no shipping</h3><p>Every item is a code, voucher or subscription. It arrives on Telegram after payment. Nothing is shipped.</p></div></div>'
      + '</div>'
      + '<div class="sheet-actions">'
      + '<button class="btn btn-primary btn-block" type="button" data-close-sheet data-scroll-to="drops">View the live countdown</button>'
      + '<button class="btn btn-ghost btn-block" type="button" data-sheet="how-to-buy">How to buy</button>'
      + '</div>';
  }

  function termsSheet() {
    return '<p class="sheet-lead">The short, plain-language version of how this store works.</p>'
      + '<ul class="terms-list">'
      + '<li><strong>Digital goods only.</strong> Every item is a code, voucher or subscription. Nothing is shipped.</li>'
      + '<li><strong>Prices and stock.</strong> Prices are in US dollars. Stock is limited, and prices can change at each drop.</li>'
      + '<li><strong>Orders.</strong> Checkout confirms the items in your bag. Payment is completed on Telegram as support directs, before delivery.</li>'
      + '<li><strong>Delivery.</strong> Digital items are sent to you on Telegram after payment, usually within minutes. Order updates go to the email used at checkout.</li>'
      + '<li><strong>Promo codes.</strong> One code per order. Codes cannot be exchanged for cash or combined unless stated.</li>'
      + '<li><strong>Refunds.</strong> Digital codes are final sale once shared. If a code does not work, support will replace it.</li>'
      + '<li><strong>Time zones.</strong> Drop times follow the zone you choose and adjust for daylight saving where that zone uses it.</li>'
      + '</ul>'
      + '<div class="sheet-actions"><button class="btn btn-primary btn-block" type="button" data-close-sheet>Got it</button></div>';
  }

  function vouchersSheet() {
    const page = getInfoPage('vouchers');
    return (page.lead ? '<p class="sheet-lead">' + esc(page.lead) + '</p>' : '')
      + editorialArticleHTML(page, page.items.slice())
      + '<div class="sheet-actions">'
      + '<button class="btn btn-primary btn-block" type="button" data-close-sheet data-scroll-to="catalog">Shop gift cards</button>'
      + '<button class="btn btn-ghost btn-block" type="button" data-sheet="support">Contact support</button>'
      + '</div>';
  }

  function supportSheet() {
    return '<div class="support-hero">'
      + '<span class="support-icon" aria-hidden="true">' + icon('headset') + '</span>'
      + '<div><h3>How can we help?</h3><p>Most answers are one tap away. For order-specific help, contact support on Telegram.</p></div>'
      + '</div>'
      + '<div class="quick-grid">'
      + '<button class="quick-card" type="button" data-sheet="how-to-buy">' + icon('bag') + '<span><strong>Buying guide</strong><small>Step-by-step help</small></span></button>'
      + '<button class="quick-card" type="button" data-sheet="order-lookup">' + icon('search') + '<span><strong>Order lookup</strong><small>Track your order</small></span></button>'
      + '<button class="quick-card" type="button" data-sheet="tutorials">' + icon('play-circle') + '<span><strong>Tutorials</strong><small>Activate and redeem</small></span></button>'
      + '<button class="quick-card" type="button" data-sheet="terms">' + icon('file') + '<span><strong>Terms &amp; rules</strong><small>The fine print</small></span></button>'
      + '</div>'
      + '<h3 class="sheet-subhead">Common questions</h3>'
      + '<div class="faq-list">'
      + '<details class="faq-item"><summary><span>My code has not arrived</span>' + icon('chevron-down', 'faq-chevron') + '</summary><div class="faq-body"><p>Check your spam or promotions folder first. Codes usually arrive within minutes of payment. If you still need help, contact support on Telegram with your order number.</p></div></details>'
      + '<details class="faq-item"><summary><span>Can I change the time zone?</span>' + icon('chevron-down', 'faq-chevron') + '</summary><div class="faq-body"><p>Yes. Open the <strong>Time Zone</strong> card at the top of the page and choose your city. The countdown and drop schedule update at once.</p></div></details>'
      + '<details class="faq-item"><summary><span>How do I use a promo code?</span>' + icon('chevron-down', 'faq-chevron') + '</summary><div class="faq-body"><p>Add an item to your bag, then enter the code in the promo field. You can also open <strong>Vouchers</strong> from the menu and copy <strong>DROP10</strong>.</p></div></details>'
      + '</div>'
      + '<div class="sheet-actions">' + supportLinksHTML() + '</div>';
  }

  function trustBadgesHTML() {
    return '<div class="trust-badges">'
      + '<div class="trust-badge">' + icon('bolt') + '<div><strong>Instant delivery</strong><small>Codes by email</small></div></div>'
      + '<div class="trust-badge">' + icon('shield') + '<div><strong>Secure checkout</strong><small>Clear totals before you order</small></div></div>'
      + '<div class="trust-badge">' + icon('headset') + '<div><strong>Human support</strong><small>Help when a code misbehaves</small></div></div>'
      + '</div>';
  }

  function trustSheet() {
    const base = INFO_PAGE_DEFAULTS.trust;
    return '<p class="sheet-lead">' + esc(base.lead) + '</p>'
      + editorialBodyHTML(base.body, [])
      + trustBadgesHTML()
      + '<div class="sheet-actions">' + supportActionButtonsHTML('Ask the admin on Telegram') + '</div>';
  }

  function communityExtrasHTML() {
    return '<div class="community-share">'
      + '<div><h3>Share the drop</h3><p>Send this storefront to a friend.</p></div>'
      + '<button class="btn btn-outline btn-sm" type="button" data-action="share">' + icon('copy') + ' Copy link</button>'
      + '</div>';
  }

  function communitySheet() {
    return '<p class="sheet-lead">Get a nudge before each drop and share the store with friends.</p>' + communityExtrasHTML();
  }

  function orderResultHTML(order) {
    const itemLines = order.items.map(function (item) {
      return '<li><span>' + esc(balanceText(item.name)) + ' × ' + item.qty + '</span><span>' + money(item.price * item.qty) + '</span></li>';
    }).join('');
    const discountLine = order.discount > 0
      ? '<li><span>' + esc(order.promoCode || 'Promo') + ' discount</span><span>-' + money(order.discount) + '</span></li>'
      : '';

    return '<div class="order-result">'
      + '<div class="order-result-head"><div><span class="mini-kicker">ORDER</span><h3>' + esc(order.id) + '</h3></div><span class="status-chip">Confirmed</span></div>'
      + '<ul class="order-lines">' + itemLines + discountLine + '</ul>'
      + '<div class="order-total"><span>Order total</span><strong>' + money(order.total) + '</strong></div>'
      + '<p class="mini-note">Placed ' + esc(formatOrderDate(order.createdAt)) + ' · ' + esc(order.payment) + ' · ' + esc(order.email) + '</p>'
      + '</div>';
  }

  function orderLookupSheet(options) {
    const prefillId = options && options.orderId ? String(options.orderId).toUpperCase() : '';
    const prefillEmail = options && options.email ? String(options.email) : '';
    const existing = prefillId
      ? state.orders.find(function (order) { return order.id.toUpperCase() === prefillId; })
      : null;
    const latestHint = state.orders.length
      ? 'Your latest order number is <strong>' + esc(state.orders[0].id) + '</strong>.'
      : 'Place an order to see it here.';
    const emailValue = prefillEmail || (existing ? existing.email : '');

    return '<p class="sheet-lead">Enter the order number from your confirmation and the email used at checkout.</p>'
      + '<form class="form-stack" id="orderLookupForm" data-form="order-lookup" novalidate>'
      + '<div class="field"><label for="lookupOrderId">Order number</label><input id="lookupOrderId" name="orderId" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="DRP-8K2F4A" value="' + esc(prefillId) + '" required></div>'
      + '<div class="field"><label for="lookupEmail">Email address</label><input id="lookupEmail" name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" value="' + esc(emailValue) + '" required></div>'
      + '<p class="form-error" id="lookupError" data-lookup-error role="alert" hidden></p>'
      + '<button class="btn btn-primary btn-block" type="submit">' + icon('search') + ' Find my order</button>'
      + '</form>'
      + '<div id="lookupResult" data-lookup-result aria-live="polite">' + (existing ? orderResultHTML(existing) : '') + '</div>'
      + '<p class="mini-note">' + latestHint + ' Order records are saved in this browser.</p>';
  }

  function productDetailHTML(product) {
    const oldShown = hasOriginalPrice(product);
    const save = oldShown ? savePercent(product.old, product.price) : 0;
    const priceAria = oldShown
      ? 'Was ' + priceLabel(product.old) + ', now ' + priceLabel(product.price)
      : 'Price: ' + priceLabel(product.price);
    const priceHTML = oldShown
      ? '<s>' + priceLabel(product.old) + '</s><span class="price-dash" aria-hidden="true">-</span><strong>' + priceLabel(product.price) + '</strong><span class="save-chip">Save ' + save + '%</span>'
      : '<strong>' + priceLabel(product.price) + '</strong>';
    const features = product.features.map(function (feature) {
      return '<li>' + icon('check') + '<span>' + esc(balanceText(feature)) + '</span></li>';
    }).join('');

    return '<div class="detail-hero">'
      + '<span class="product-icon ' + product.tone + '" aria-hidden="true">' + icon(product.icon) + '</span>'
      + '<div><h3>' + esc(balanceText(product.name)) + '</h3><p>' + esc(balanceText(product.sub)) + '</p></div>'
      + '</div>'
      + '<div class="detail-price" aria-label="' + esc(priceAria) + '">' + priceHTML + '</div>'
      + '<div class="sheet-actions detail-cta"><button class="btn btn-primary btn-block" type="button" data-action="add-to-bag" data-id="' + product.id + '">' + icon('bag') + ' Add to bag · ' + priceLabel(product.price) + '</button></div>'
      + '<p class="detail-desc">' + esc(balanceText(product.desc)) + '</p>'
      + '<div class="detail-block"><h4>What\'s included</h4><ul class="check-list">' + features + '</ul></div>'
      + '<div class="detail-block"><h4>Good to know</h4><ul class="check-list">'
      + '<li>' + icon('bolt') + '<span>' + esc(balanceText(product.delivery)) + '</span></li>'
      + '<li>' + icon('shield') + '<span>' + esc(balanceText(product.guarantee)) + '</span></li>'
      + '</ul></div>'
      + '<div class="detail-block"><div class="detail-id-row"><span>Product ID</span><code>' + esc(product.id) + '</code><button class="btn btn-outline btn-sm" type="button" data-action="copy-id" data-id="' + product.id + '">' + icon('copy') + ' Copy ID</button></div></div>';
  }

  function emptyBagHTML() {
    return '<div class="empty-state">'
      + '<span class="empty-icon" aria-hidden="true">' + icon('bag') + '</span>'
      + '<h3>Your bag is empty</h3>'
      + '<p>Open today\'s drop and add something good. Fresh stock is waiting.</p>'
      + '<button class="btn btn-primary" type="button" data-close-sheet data-scroll-to="catalog">Browse the drop</button>'
      + '</div>';
  }

  function cartHTML() {
    const cart = cartDetails();
    if (!cart.items.length) return emptyBagHTML();

    const itemRows = cart.items.map(function (item) {
      const product = item.product;
      return '<div class="cart-item">'
        + '<span class="cart-item-icon ' + product.tone + '" aria-hidden="true">' + icon(product.icon) + '</span>'
        + '<div class="cart-item-info">'
        + '<h3>' + esc(balanceText(product.name)) + '</h3>'
        + '<p>' + priceLabel(product.price) + ' each · ' + product.left + ' in stock</p>'
        + '<div class="qty-control" role="group" aria-label="Quantity for ' + esc(balanceText(product.name)) + '">'
        + '<button class="qty-btn" type="button" data-action="qty-decrease" data-id="' + product.id + '" aria-label="Decrease quantity of ' + esc(balanceText(product.name)) + '"' + (item.qty <= 1 ? ' disabled' : '') + '>' + icon('minus') + '</button>'
        + '<span class="qty-value" aria-label="Quantity">' + item.qty + '</span>'
        + '<button class="qty-btn" type="button" data-action="qty-increase" data-id="' + product.id + '" aria-label="Increase quantity of ' + esc(balanceText(product.name)) + '"' + (item.qty >= product.left ? ' disabled' : '') + '>' + icon('plus') + '</button>'
        + '</div>'
        + '</div>'
        + '<div class="cart-item-side">'
        + '<span class="cart-line-total">' + money(item.lineTotal) + '</span>'
        + '<button class="icon-btn" type="button" data-action="remove-item" data-id="' + product.id + '" aria-label="Remove ' + esc(balanceText(product.name)) + ' from bag">' + icon('trash') + '</button>'
        + '</div>'
        + '</div>';
    }).join('');

    const promoArea = cart.promo
      ? '<div class="promo-applied"><span class="promo-applied-info">' + icon('check') + esc(cart.promo.code) + ' · ' + esc(cart.promo.label) + ' applied</span><button class="promo-remove" type="button" data-action="remove-promo">Remove</button></div>'
      : '<form class="promo-form" id="promoForm" data-form="promo" novalidate>'
        + '<label class="sr-only" for="promoInput">Promo code</label>'
        + '<input id="promoInput" name="promo" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Promo code (try DROP10)">'
        + '<button class="btn btn-ghost btn-sm" type="submit">Apply</button>'
        + '</form>'
        + '<p class="form-error" id="promoError" role="alert" hidden></p>';

    const discountRow = cart.discount > 0
      ? '<div class="summary-discount"><dt>' + esc(cart.promo.code) + ' · ' + cart.promo.percent + '% off</dt><dd>-' + money(cart.discount) + '</dd></div>'
      : '';

    return '<p class="sheet-lead">' + cart.count + (cart.count === 1 ? ' item' : ' items') + ' in your bag. Digital delivery, no waiting.</p>'
      + '<div class="cart-list">' + itemRows + '</div>'
      + promoArea
      + '<dl class="summary">'
      + '<div><dt>Subtotal</dt><dd>' + money(cart.subtotal) + '</dd></div>'
      + discountRow
      + '<div class="summary-total"><dt>Total</dt><dd>' + money(cart.total) + '</dd></div>'
      + '</dl>'
      + '<div class="sheet-actions">'
      + '<button class="btn btn-primary btn-block" type="button" data-action="go-checkout">Checkout · ' + money(cart.total) + '</button>'
      + '<button class="btn btn-ghost btn-block" type="button" data-close-sheet>Keep shopping</button>'
      + '</div>'
      + '<p class="mini-note">Prices are in USD. Payment is completed on Telegram as support directs.</p>';
  }

  function checkoutHTML() {
    const cart = cartDetails();
    const lastOrder = state.orders[0];
    const overviewLines = cart.items.map(function (item) {
      return '<div class="checkout-line"><span>' + esc(balanceText(item.product.name)) + ' × ' + item.qty + '</span><span>' + money(item.lineTotal) + '</span></div>';
    }).join('');
    const discountLine = cart.discount > 0
      ? '<div class="checkout-line"><span>' + esc(cart.promo.code) + ' · ' + cart.promo.percent + '% off</span><span>-' + money(cart.discount) + '</span></div>'
      : '';
    const defaultName = lastOrder && typeof lastOrder.name === 'string' ? lastOrder.name : '';
    const defaultEmail = lastOrder && typeof lastOrder.email === 'string' ? lastOrder.email : '';

    return '<p class="sheet-lead">Almost there. Add your details to place your order.</p>'
      + '<div class="checkout-overview" aria-label="Order summary">'
      + '<h3>Order summary</h3>' + overviewLines + discountLine
      + '<div class="checkout-line total"><span>Total</span><span>' + money(cart.total) + '</span></div>'
      + '</div>'
      + '<form class="form-stack" id="checkoutForm" data-form="checkout">'
      + '<div class="field"><label for="checkoutName">Full name</label><input id="checkoutName" name="name" type="text" autocomplete="name" placeholder="Your full name" maxlength="80" value="' + esc(defaultName) + '" required></div>'
      + '<div class="field"><label for="checkoutEmail">Email address</label><input id="checkoutEmail" name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" maxlength="120" value="' + esc(defaultEmail) + '" required></div>'
      + '<fieldset class="field"><legend>Payment method</legend><div class="pay-options">'
      + '<label class="pay-option"><input type="radio" name="payment" value="Card" checked><span>Card</span></label>'
      + '<label class="pay-option"><input type="radio" name="payment" value="Bank transfer"><span>Bank transfer</span></label>'
      + '<label class="pay-option"><input type="radio" name="payment" value="Crypto"><span>Crypto</span></label>'
      + '</div></fieldset>'
      + '<button class="btn btn-primary btn-block" type="submit">' + icon('lock') + ' Place order · ' + money(cart.total) + '</button>'
      + '<button class="btn btn-ghost btn-block" type="button" data-action="open-cart">Back to bag</button>'
      + '</form>'
      + '<p class="mini-note">Your order is saved on this device. Support will confirm payment with you on Telegram.</p>';
  }

  function confirmationHTML(order) {
    const firstName = String(order.name || '').trim().split(/\s+/)[0] || 'friend';
    const itemRows = order.items.map(function (item) {
      return '<div><dt>' + esc(balanceText(item.name)) + ' × ' + item.qty + '</dt><dd>' + money(item.price * item.qty) + '</dd></div>';
    }).join('');
    const discountRow = order.discount > 0
      ? '<div class="summary-discount"><dt>' + esc(order.promoCode || 'Promo') + ' · discount</dt><dd>-' + money(order.discount) + '</dd></div>'
      : '';

    return '<div class="success-state">'
      + '<span class="success-icon" aria-hidden="true">' + icon('check') + '</span>'
      + '<h3>Order confirmed</h3>'
      + '<p>Thanks, ' + esc(firstName) + '. Your order is confirmed. Your digital items are sent on Telegram after payment, and order updates go to <strong>' + esc(order.email) + '</strong>.</p>'
      + '<div class="order-id-row"><span class="order-id">' + esc(order.id) + '</span><button class="btn btn-outline btn-sm" type="button" data-action="copy-order" data-id="' + esc(order.id) + '">' + icon('copy') + ' Copy order ID</button></div>'
      + '<dl class="summary">' + itemRows + discountRow + '<div class="summary-total"><dt>Total</dt><dd>' + money(order.total) + '</dd></div></dl>'
      + '<div class="sheet-actions">'
      + '<button class="btn btn-primary btn-block" type="button" data-sheet="order-lookup" data-order-id="' + esc(order.id) + '" data-order-email="' + esc(order.email) + '">' + icon('search') + ' Track this order</button>'
      + '<button class="btn btn-ghost btn-block" type="button" data-close-sheet>Keep shopping</button>'
      + '</div>'
      + '</div>';
  }

  const SHEETS = {
    'how-to-buy': { eyebrow: 'QUICK GUIDE', title: 'How to buy', render: howToBuySheet },
    'tutorials': { eyebrow: 'STEP-BY-STEP', title: 'Tutorials', render: tutorialsSheet },
    'how-it-works': { eyebrow: 'THE DROP MODEL', title: 'How it works', render: howItWorksSheet },
    'terms': { eyebrow: 'THE FINE PRINT', title: 'Terms & rules', render: termsSheet },
    'vouchers': { eyebrow: 'DIGITAL VOUCHERS', title: 'Vouchers', render: vouchersSheet },
    'order-lookup': { eyebrow: 'FIND YOUR ORDER', title: 'Order lookup', render: orderLookupSheet },
    'support': { eyebrow: 'WE ARE HERE TO HELP', title: 'Live support', render: supportSheet },
    'choose-support': { eyebrow: 'CHOOSE SUPPORT', title: 'Choose support', render: telegramPickSheet },
    'trust': { eyebrow: 'WHY SHOP WITH US', title: 'Why shop with us', render: trustSheet },
    'community': { eyebrow: 'DROP ALERTS & SHARING', title: 'Community', render: communitySheet }
  };

  /* ------------------------------------------------------------------------
     Sheet controller
     ------------------------------------------------------------------------ */

  const sheetLayer = $('sheetLayer');
  const sheet = $('sheet');
  const sheetClose = $('sheetClose');
  const sheetTitle = $('sheetTitle');
  const sheetEyebrow = $('sheetEyebrow');
  const sheetBody = $('sheetBody');

  let sheetIsOpen = false;
  let lastFocused = null;
  let currentView = null;

  function resolveSheet(key, options) {
    const opts = options || {};
    if (key === 'product') {
      const product = PRODUCT_MAP[opts.id];
      if (!product) return null;
      return { eyebrow: 'PRODUCT DETAILS', title: balanceText(product.name), html: productDetailHTML(product) };
    }
    if (key === 'cart') {
      return { eyebrow: 'YOUR BAG', title: 'Your bag', html: cartHTML() };
    }
    if (key === 'checkout') {
      if (!cartDetails().items.length) return { eyebrow: 'YOUR BAG', title: 'Your bag', html: emptyBagHTML() };
      return { eyebrow: 'CHECKOUT', title: 'Checkout', html: checkoutHTML() };
    }
    if (key === 'confirmation') {
      if (!opts.order) return null;
      return { eyebrow: 'ORDER CONFIRMED', title: 'You\'re in!', html: confirmationHTML(opts.order) };
    }
    const definition = SHEETS[key];
    if (!definition) return null;
    return { eyebrow: definition.eyebrow, title: definition.title, html: definition.render(opts) };
  }

  function paintSheet(meta) {
    sheetTitle.textContent = meta.title;
    sheetEyebrow.textContent = meta.eyebrow;
    sheetBody.innerHTML = meta.html;
  }

  function openSheet(key, options) {
    const opts = options || {};
    const meta = resolveSheet(key, opts);
    if (!meta) return;
    currentView = { key: key, options: opts };

    if (!sheetIsOpen) {
      lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      sheetIsOpen = true;
      sheetLayer.classList.add('is-open');
      sheetLayer.removeAttribute('inert');
      sheetLayer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
    }

    paintSheet(meta);
    sheetBody.scrollTop = 0;
    window.requestAnimationFrame(function () {
      if (sheetIsOpen) sheet.focus({ preventScroll: true });
    });
  }

  function refreshSheet(focusSelector) {
    if (!sheetIsOpen || !currentView) return;
    const meta = resolveSheet(currentView.key, currentView.options);
    if (!meta) return;
    const previousScroll = sheetBody.scrollTop;
    paintSheet(meta);
    sheetBody.scrollTop = currentView.key === 'cart' ? previousScroll : 0;

    let target = focusSelector ? sheetBody.querySelector(focusSelector) : null;
    if (target && target.disabled) target = null;
    if (target) {
      target.focus({ preventScroll: true });
    } else {
      sheet.focus({ preventScroll: true });
    }
  }

  function closeSheet() {
    if (!sheetIsOpen) return;
    sheetIsOpen = false;
    sheetLayer.classList.remove('is-open');
    sheetLayer.setAttribute('inert', '');
    sheetLayer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    currentView = null;
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus({ preventScroll: true });
    }
    lastFocused = null;
  }

  sheetClose.addEventListener('click', closeSheet);

  document.addEventListener('keydown', function (event) {
    if (!sheetIsOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeSheet();
      return;
    }
    if (event.key !== 'Tab') return;

    const focusable = Array.from(sheet.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
    )).filter(function (element) {
      return element.getClientRects().length > 0 && !element.closest('[inert]');
    });

    if (!focusable.length) {
      event.preventDefault();
      sheet.focus({ preventScroll: true });
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || active === sheet || !sheet.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ------------------------------------------------------------------------
     Full-page info views (top navigation links)
     ------------------------------------------------------------------------ */

  const storeView = $('storeView');
  const pageView = $('pageView');
  const pageTitle = $('pageViewTitle');
  const pageSubheadingText = $('pageSubheadingText');
  const pageBody = $('pageBody');

  function pageKeyFromHash() {
    let raw = String(window.location.hash || '').replace(/^#/, '');
    try { raw = decodeURIComponent(raw); } catch (error) { /* Keep the raw hash. */ }
    raw = raw.toLowerCase();
    return isInfoPageKey(raw) ? raw : '';
  }

  function stepListHTML(items) {
    return '<ol class="step-list">' + items.map(function (item, index) {
      return '<li class="step-item"><span class="step-num">' + pad2(index + 1) + '</span><div><h3>' + esc(item.heading) + '</h3>'
        + (item.text ? '<p>' + esc(item.text) + '</p>' : '') + '</div></li>';
    }).join('') + '</ol>';
  }

  function infoCardsHTML(items) {
    const cardIcons = ['clock', 'refresh', 'globe', 'bolt', 'shield', 'gift', 'star', 'users', 'layers', 'tag', 'card', 'spark'];
    return '<div class="feature-stack">' + items.map(function (item, index) {
      return '<div class="info-card"><span class="info-icon">' + icon(cardIcons[index % cardIcons.length]) + '</span><div><h3>' + esc(item.heading) + '</h3>'
        + (item.text ? '<p>' + esc(item.text) + '</p>' : '') + '</div></div>';
    }).join('') + '</div>';
  }

  function shotHTML(src, index) {
    const label = 'Tutorial screenshot ' + (index + 1);
    if (src) {
      return '<figure class="tutorial-shot"><img src="' + esc(src) + '" alt="' + label + '" loading="lazy"><figcaption>' + label + '</figcaption></figure>';
    }
    return '<div class="tutorial-shot tutorial-shot--empty" role="img" aria-label="' + label + ' slot"><span class="tutorial-shot-icon">' + icon('image') + '</span><span>' + label + '</span></div>';
  }

  function tutorialStepItemsHTML(items, offset) {
    return '<ol class="step-list"' + (offset ? ' start="' + (offset + 1) + '"' : '') + '>' + items.map(function (item, index) {
      return '<li class="step-item"><span class="step-num">' + pad2(offset + index + 1) + '</span><div><h3>' + esc(item.heading) + '</h3>'
        + (item.text ? '<p>' + esc(item.text) + '</p>' : '') + '</div></li>';
    }).join('') + '</ol>';
  }

  function tutorialStepsHTML(items, images) {
    const shots = Array.isArray(images) && images.length ? images.slice(0, 2) : [];
    while (shots.length < 2) shots.push('');
    const splitOne = Math.min(2, items.length);
    const splitTwo = Math.min(4, items.length);
    let html = '';
    if (splitOne) html += tutorialStepItemsHTML(items.slice(0, splitOne), 0);
    html += shotHTML(shots[0], 0);
    if (splitTwo > splitOne) html += tutorialStepItemsHTML(items.slice(splitOne, splitTwo), splitOne);
    html += shotHTML(shots[1], 1);
    if (items.length > splitTwo) html += tutorialStepItemsHTML(items.slice(splitTwo), splitTwo);
    return html;
  }

  function pageOrderLookupFormHTML() {
    const latestHint = state.orders.length
      ? 'Your latest order number is <strong>' + esc(state.orders[0].id) + '</strong>.'
      : 'Place an order to see it here.';
    return '<form class="form-stack" id="pageLookupForm" data-form="order-lookup" novalidate>'
      + '<div class="field"><label for="pageLookupOrderId">Order number</label><input id="pageLookupOrderId" name="orderId" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="DRP-8K2F4A" required></div>'
      + '<div class="field"><label for="pageLookupEmail">Email address</label><input id="pageLookupEmail" name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" required></div>'
      + '<p class="form-error" data-lookup-error role="alert" hidden></p>'
      + '<button class="btn btn-primary btn-block" type="submit">' + icon('search') + ' Find my order</button>'
      + '</form>'
      + '<div data-lookup-result aria-live="polite"></div>'
      + '<p class="mini-note">' + latestHint + ' Order records are saved in this browser.</p>';
  }

  function editorialArticleHTML(page, items) {
    const body = typeof page.body === 'string' && page.body ? page.body : editorialBodyFromItems(items);
    let html = '';
    if (typeof page.featured === 'string' && page.featured) {
      html += '<figure class="editorial-featured"><img src="' + esc(page.featured) + '" alt=""></figure>';
    }
    html += editorialBodyHTML(body, page.inlineImages || []) || '<p class="mini-note">No article yet. Add it in the Admin Panel.</p>';
    return html;
  }

  function pageHTML(key) {
    const page = getInfoPage(key);
    const items = page.items.slice();
    let html = page.lead ? '<p class="sheet-lead">' + esc(page.lead) + '</p>' : '';

    if (key === 'how-to-buy') {
      html += items.length ? tutorialStepsHTML(items, page.images) : '<p class="mini-note">No steps yet. Add them in the Admin Panel.</p>' + tutorialStepsHTML([], page.images);
      html += '<div class="page-actions">' + supportActionButtonsHTML('Contact Support on Telegram') + '</div>';
      return html;
    }

    if (key === 'tutorials') {
      html += editorialArticleHTML(page, items);
      html += '<div class="page-actions">'
        + supportActionButtonsHTML('Contact Support on Telegram')
        + '<button class="btn btn-ghost btn-block" type="button" data-page="how-to-buy">How to buy</button>'
        + '</div>';
      return html;
    }

    if (key === 'vouchers') {
      html += editorialArticleHTML(page, items);
      html += '<div class="page-actions">'
        + '<button class="btn btn-primary btn-block" type="button" data-page="how-to-buy">How to buy</button>'
        + '</div>';
      return html;
    }

    if (key === 'community') {
      html += editorialArticleHTML(page, items);
      html += communityExtrasHTML();
      html += '<div class="page-actions">'
        + supportActionButtonsHTML('Contact Support on Telegram')
        + '<button class="btn btn-ghost btn-block" type="button" data-page="how-to-buy">How to buy</button>'
        + '</div>';
      return html;
    }

    if (key === 'how-it-works') {
      html += editorialArticleHTML(page, items);
      html += '<div class="page-actions"><button class="btn btn-primary btn-block" type="button" data-page="how-to-buy">How to buy</button></div>';
      return html;
    }

    if (key === 'terms') {
      html += items.length
        ? '<div class="policy-list">' + items.map(function (item) {
            const isSub = /^\d+\.\d+/.test(item.heading);
            return '<section class="policy-section' + (isSub ? ' policy-section--sub' : '') + '">'
              + '<h3>' + esc(item.heading) + '</h3>'
              + (item.text ? '<p>' + esc(item.text) + '</p>' : '') + '</section>';
          }).join('') + '</div>'
        : '<p class="mini-note">No terms yet. Add them in the Admin Panel.</p>';
      return html;
    }

    if (key === 'order-lookup') {
      html += items.length ? infoCardsHTML(items) : '';
      html += pageOrderLookupFormHTML();
      return html;
    }

    if (key === 'trust') {
      html += editorialArticleHTML(page, items);
      html += trustBadgesHTML();
      html += '<div class="page-actions">'
        + supportActionButtonsHTML('Ask the admin on Telegram')
        + '<button class="btn btn-ghost btn-block" type="button" data-page="tutorials">Read the tutorials</button>'
        + '</div>';
      return html;
    }

    return html;
  }

  function renderInfoPage(key) {
    const page = getInfoPage(key);
    if (sheetIsOpen) closeSheet();
    if (pageTitle) pageTitle.textContent = page.title;
    if (pageSubheadingText) pageSubheadingText.textContent = page.subheading;
    const pageCard = pageView ? pageView.querySelector('.page-card') : null;
    if (pageCard) pageCard.classList.toggle('page-card--editorial', isArticlePage(key));
    if (pageBody) pageBody.innerHTML = pageHTML(key);
    if (storeView) storeView.hidden = true;
    if (pageView) pageView.hidden = false;
    document.title = page.title + ' — ' + (brandState.name || 'DROP STORE');
    const pageNodes = document.querySelectorAll('[data-page]');
    Array.prototype.forEach.call(pageNodes, function (node) {
      const isActive = node.getAttribute('data-page') === key;
      node.classList.toggle('is-active', isActive);
      if (isActive) node.setAttribute('aria-current', 'page');
      else node.removeAttribute('aria-current');
    });
  }

  function renderStoreView() {
    if (pageView) pageView.hidden = true;
    if (storeView) storeView.hidden = false;
    document.title = storeTitle(brandState.name || 'DROP STORE');
    const pageNodes = document.querySelectorAll('[data-page]');
    Array.prototype.forEach.call(pageNodes, function (node) {
      node.classList.remove('is-active');
      node.removeAttribute('aria-current');
    });
  }

  function applyRoute(scrollTop) {
    const key = pageKeyFromHash();
    if (key) renderInfoPage(key);
    else renderStoreView();
    if (scrollTop) {
      try { window.scrollTo(0, 0); } catch (error) { /* Ignore scroll errors. */ }
    }
  }

  function goToPage(key) {
    if (!isInfoPageKey(key)) return;
    if (pageKeyFromHash() === key) {
      applyRoute(true);
      return;
    }
    window.location.hash = key;
  }

  function goToStore() {
    if (pageKeyFromHash()) {
      try {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      } catch (error) {
        window.location.hash = '';
      }
    }
    applyRoute(true);
  }

  document.addEventListener('click', function (event) {
    const pageTrigger = event.target.closest('[data-page]');
    if (pageTrigger) {
      event.preventDefault();
      goToPage(pageTrigger.getAttribute('data-page'));
    }
  });

  function initInfoPages() {
    loadInfoPages();
    window.addEventListener('hashchange', function () { applyRoute(true); });
    window.addEventListener('popstate', function () { applyRoute(false); });
    applyRoute(false);
  }

  /* ------------------------------------------------------------------------
     Shopping actions
     ------------------------------------------------------------------------ */

  function addToCart(id) {
    const product = PRODUCT_MAP[id];
    if (!product) return false;
    const current = state.cart[id] || 0;
    if (current >= product.left) {
      showToast('Only ' + product.left + ' left — your bag already has the maximum.');
      return false;
    }
    state.cart[id] = Math.min(product.left, current + 1);
    persistCart();
    updateBagUI(true);
    showToast(balanceText(product.name) + ' added to your bag.');
    return true;
  }

  function applyPromo(code) {
    const promo = PROMOS[code];
    if (!promo) return false;
    state.promo = promo.code;
    persistCart();
    return true;
  }

  function removeItemFromCart(id) {
    const product = PRODUCT_MAP[id];
    if (!product || !state.cart[id]) return;
    delete state.cart[id];
    if (!Object.keys(state.cart).length) state.promo = null;
    persistCart();
    updateBagUI(true);
    showToast(balanceText(product.name) + ' removed from your bag.');

    if (currentView && currentView.key === 'cart') {
      const selector = Object.keys(state.cart).length
        ? '[data-action="qty-increase"]'
        : '[data-close-sheet][data-scroll-to]';
      refreshSheet(selector);
    }
  }

  function changeQuantity(id, delta) {
    const product = PRODUCT_MAP[id];
    const current = state.cart[id];
    if (!product || !current) return;
    const next = Math.min(product.left, Math.max(1, current + delta));
    if (next === current) return;
    state.cart[id] = next;
    persistCart();
    updateBagUI(true);
    const selector = '[data-action="' + (delta > 0 ? 'qty-increase' : 'qty-decrease') + '"][data-id="' + id + '"]';
    refreshSheet(selector);
  }

  function placeOrder(form) {
    const cart = cartDetails();
    if (!cart.items.length) {
      openSheet('cart');
      return;
    }

    const nameInput = form.querySelector('#checkoutName');
    const emailInput = form.querySelector('#checkoutEmail');
    if (!nameInput || !emailInput || !form.checkValidity()) {
      if (form.reportValidity) form.reportValidity();
      return;
    }

    const paymentInput = form.querySelector('input[name="payment"]:checked');
    const order = {
      id: makeOrderId(),
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      payment: paymentInput ? paymentInput.value : 'Card',
      items: cart.items.map(function (item) {
        return { id: item.product.id, name: item.product.name, price: item.product.price, qty: item.qty };
      }),
      subtotal: cart.subtotal,
      discount: cart.discount,
      promoCode: cart.promo ? cart.promo.code : null,
      total: cart.total,
      createdAt: new Date().toISOString()
    };

    state.orders.unshift(order);
    state.orders = state.orders.slice(0, 20);
    save(STORAGE_KEYS.orders, state.orders);

    state.cart = {};
    state.promo = null;
    persistCart();
    updateBagUI(true);
    openSheet('confirmation', { order: order });
  }

  /* ------------------------------------------------------------------------
     Event wiring
     ------------------------------------------------------------------------ */

  accordionList.addEventListener('click', function (event) {
    const toggle = event.target.closest('[data-accordion-toggle]');
    if (!toggle) return;
    toggleAccordion(toggle.getAttribute('data-accordion-toggle'));
  });

  tzSelect.addEventListener('change', handleTimezoneChange);

  document.addEventListener('click', function (event) {
    const trigger = event.target.closest('[data-sheet]');
    if (!trigger) return;
    event.preventDefault();
    openSheet(trigger.getAttribute('data-sheet'), {
      id: trigger.getAttribute('data-id') || undefined,
      orderId: trigger.getAttribute('data-order-id') || undefined,
      email: trigger.getAttribute('data-order-email') || undefined
    });
  });

  document.addEventListener('click', function (event) {
    const closer = event.target.closest('[data-close-sheet]');
    if (!closer) return;
    const scrollTarget = closer.getAttribute('data-scroll-to');
    closeSheet();
    if (scrollTarget) {
      const target = document.getElementById(scrollTarget);
      if (target) {
        window.requestAnimationFrame(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }
  });

  document.addEventListener('click', function (event) {
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.getAttribute('data-action');
    const id = actionEl.getAttribute('data-id');

    switch (action) {
      case 'open-cart':
        openSheet('cart');
        break;

      case 'details':
        if (PRODUCT_MAP[id]) openSheet('product', { id: id });
        break;

      case 'live-support':
        if (hasSecondTelegram()) {
          openSheet('choose-support');
        } else {
          openTelegramSupport();
          showToast('Opening LIVE SUPPORT on Telegram.');
        }
        break;

      case 'live-support-1':
        openTelegramSupport();
        showToast('Opening Support 1 on Telegram.');
        break;

      case 'live-support-2':
        openTelegramSupport2();
        showToast('Opening Support 2 on Telegram.');
        break;

      case 'buy':
        if (PRODUCT_MAP[id]) {
          if (hasSecondTelegram()) {
            openSheet('choose-support', { productId: id });
          } else {
            openTelegramOrder(PRODUCT_MAP[id]);
            showToast('Opening Telegram with your order filled in.');
          }
        }
        break;

      case 'add-to-bag':
        if (PRODUCT_MAP[id]) {
          addToCart(id);
          openSheet('cart');
        }
        break;

      case 'copy-item':
        if (PRODUCT_MAP[id]) {
          copyText(orderMessage(PRODUCT_MAP[id])).then(function (ok) {
            showToast(ok ? 'Copied!' : 'Copy failed. Select the text and copy it manually.');
          });
        }
        break;

      case 'copy-id':
        copyText(id).then(function (ok) {
          showToast(ok ? 'Product ID ' + id + ' copied.' : 'Copy failed. Select the ID and copy it manually.');
        });
        break;

      case 'copy-code': {
        const code = actionEl.getAttribute('data-code') || '';
        copyText(code).then(function (ok) {
          showToast(ok ? code + ' copied. Add an item, then apply it in your bag.' : 'Copy failed. Select the code and copy it manually.');
        });
        break;
      }

      case 'apply-voucher': {
        const code = actionEl.getAttribute('data-code') || '';
        const promo = PROMOS[code];
        if (!promo) break;
        if (!cartDetails().items.length) {
          copyText(code).then(function (ok) {
            showToast(ok ? code + ' copied. Add an item, then apply it in your bag.' : 'Add an item first, then apply ' + code + ' in your bag.');
          });
          break;
        }
        applyPromo(code);
        openSheet('cart');
        showToast(code + ' applied — ' + promo.percent + '% off.');
        break;
      }

      case 'remove-promo':
        state.promo = null;
        persistCart();
        refreshSheet('#promoInput');
        showToast('Promo code removed.');
        break;

      case 'qty-increase':
        changeQuantity(id, 1);
        break;

      case 'qty-decrease':
        changeQuantity(id, -1);
        break;

      case 'remove-item':
        removeItemFromCart(id);
        break;

      case 'go-checkout':
        if (cartDetails().items.length) openSheet('checkout');
        break;

      case 'copy-order':
        copyText(id).then(function (ok) {
          showToast(ok ? 'Order ID ' + id + ' copied.' : 'Copy failed. Select the order ID and copy it manually.');
        });
        break;

      case 'share':
        copyText(window.location.href).then(function (ok) {
          showToast(ok ? 'Store link copied. Share the drop.' : 'Copy failed. Copy the link from your browser address bar.');
        });
        break;

      default:
        break;
    }
  });

  document.addEventListener('submit', function (event) {
    const form = event.target;
    if (!form || !form.getAttribute) return;
    const formType = form.getAttribute('data-form');

    if (formType === 'promo') {
      event.preventDefault();
      const input = form.querySelector('#promoInput');
      const error = $('promoError');
      if (!input) return;
      const code = input.value.trim().toUpperCase();
      if (!code) {
        if (error) {
          error.textContent = 'Enter a promo code first. Try DROP10.';
          error.hidden = false;
        }
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      if (!PROMOS[code]) {
        if (error) {
          error.textContent = '“' + code + '” is not a valid code. Try DROP10.';
          error.hidden = false;
        }
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
      }
      applyPromo(code);
      refreshSheet('[data-action="remove-promo"]');
      showToast(code + ' applied — ' + PROMOS[code].percent + '% off.');
      return;
    }

    if (formType === 'order-lookup') {
      event.preventDefault();
      const idInput = form.querySelector('[name="orderId"]');
      const emailInput = form.querySelector('[name="email"]');
      const error = form.querySelector('[data-lookup-error]') || null;
      const scope = form.parentElement || form;
      const result = scope ? scope.querySelector('[data-lookup-result]') : null;
      if (!idInput || !emailInput || !error || !result) return;

      const id = idInput.value.trim().toUpperCase();
      const email = emailInput.value.trim();
      let firstInvalid = null;
      if (!id) firstInvalid = idInput;
      if (!email || !emailInput.checkValidity()) firstInvalid = firstInvalid || emailInput;

      if (firstInvalid) {
        error.textContent = 'Enter your order number and a valid email address.';
        error.hidden = false;
        firstInvalid.setAttribute('aria-invalid', 'true');
        firstInvalid.focus();
        result.innerHTML = '';
        return;
      }

      const match = state.orders.find(function (order) {
        return order.id.toUpperCase() === id && String(order.email || '').toLowerCase() === email.toLowerCase();
      });
      if (!match) {
        error.textContent = 'No order matches those details. Check the order number and email, then try again.';
        error.hidden = false;
        idInput.setAttribute('aria-invalid', 'true');
        emailInput.setAttribute('aria-invalid', 'true');
        result.innerHTML = '';
        idInput.focus();
        return;
      }

      error.hidden = true;
      idInput.removeAttribute('aria-invalid');
      emailInput.removeAttribute('aria-invalid');
      result.innerHTML = orderResultHTML(match);
      result.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      return;
    }

    if (formType === 'checkout') {
      event.preventDefault();
      placeOrder(form);
    }
  });

  document.addEventListener('input', function (event) {
    const input = event.target;
    if (!input || !input.id) return;

    if (input.id === 'promoInput') {
      const error = $('promoError');
      if (error) error.hidden = true;
      input.removeAttribute('aria-invalid');
    } else if (input.closest('form[data-form="order-lookup"]')) {
      const lookupForm = input.closest('form');
      const lookupScope = lookupForm && lookupForm.parentElement ? lookupForm.parentElement : lookupForm;
      const error = lookupForm ? lookupForm.querySelector('[data-lookup-error]') : null;
      const result = lookupScope ? lookupScope.querySelector('[data-lookup-result]') : null;
      if (error) error.hidden = true;
      if (result) result.innerHTML = '';
      input.removeAttribute('aria-invalid');
    }
  });

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  /* Published store content is the source of truth. */
  function applyPublishedBackup(data, force) {
    try {
      if (!data || typeof data !== 'object') return;
      const rawCatalog = data.catalog && Array.isArray(data.catalog.categories) ? data.catalog : null;
      const settings = data.settings && typeof data.settings === 'object' ? data.settings : null;
      const rawPages = data.infoPages && typeof data.infoPages === 'object' ? (data.infoPages.pages || data.infoPages) : null;
      const empty = function (key) { return window.localStorage.getItem(key) === null; };
      const canWrite = function (key) { return force || empty(key); };
      if (rawCatalog && canWrite(STORAGE_KEYS.catalog)) {
        window.localStorage.setItem(STORAGE_KEYS.catalog, JSON.stringify(rawCatalog));
      }
      if (settings) {
        if (canWrite(STORAGE_KEYS.brand)) {
          const nav = {};
          NAV_KEYS.forEach(function (key) {
            nav[key] = settings.nav && typeof settings.nav[key] === 'string' && settings.nav[key].trim()
              ? cleanText(settings.nav[key], 24)
              : NAV_DEFAULTS[key];
          });
          window.localStorage.setItem(STORAGE_KEYS.brand, JSON.stringify({
            name: typeof settings.brandName === 'string' ? cleanText(settings.brandName, 20) : BRAND_DEFAULTS.name,
            title: typeof settings.tabTitle === 'string' ? cleanText(settings.tabTitle, 80) : BRAND_DEFAULTS.title,
            banner: isImageData(settings.banner) ? settings.banner : '',
            logo: isImageData(settings.logo) ? settings.logo : '',
            footer: isImageData(settings.footer) ? settings.footer : '',
            favicon: isImageData(settings.favicon) ? settings.favicon : '',
            telegram: typeof settings.telegram === 'string' ? settings.telegram : DEFAULT_TELEGRAM,
            telegram2: typeof settings.telegram2 === 'string' ? settings.telegram2 : '',
            nav: nav
          }));
        }
        if (typeof settings.adminPin === 'string' && /^\d{4,8}$/.test(settings.adminPin) && canWrite(STORAGE_KEYS.adminPin)) {
          window.localStorage.setItem(STORAGE_KEYS.adminPin, JSON.stringify(settings.adminPin));
        }
      }
      if (rawPages && canWrite(STORAGE_KEYS.infoPages)) {
        window.localStorage.setItem(STORAGE_KEYS.infoPages, JSON.stringify({ version: 1, pages: rawPages }));
      }
    } catch (error) {
      /* Published content is optional; the built-in store still works. */
    }
  }

  function fetchPublishedJson(url, timeoutMs) {
    if (typeof window.AbortController !== 'function') {
      return window.fetch(url, { cache: 'no-store' }).then(function (response) {
        return response.ok ? response.json() : null;
      }).catch(function () { return null; });
    }
    const controller = new window.AbortController();
    const timer = window.setTimeout(function () { controller.abort(); }, timeoutMs);
    return window.fetch(url, { cache: 'no-store', signal: controller.signal }).then(function (response) {
      window.clearTimeout(timer);
      return response.ok ? response.json() : null;
    }).catch(function () {
      window.clearTimeout(timer);
      return null;
    });
  }

  function fetchPublishedData() {
    if (!window.fetch) return Promise.resolve(null);
    return fetchPublishedJson('site-data.json', 2500);
  }

  function init() {
    loadCatalog();
    initBrandCustomizer();
    normalizeState();
    initAdmin();
    initAdminLock();
    initInfoPages();
    liveSaveReady = true;
    populateTimezones();
    renderAccordions();
    updateBagUI(false);
    updateCountdown(true);
    window.setInterval(function () { updateCountdown(false); }, 250);
  }

  function hasLocalStore() {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.catalog) !== null
        && window.localStorage.getItem(STORAGE_KEYS.brand) !== null
        && window.localStorage.getItem(STORAGE_KEYS.infoPages) !== null
        && window.localStorage.getItem(STORAGE_KEYS.adminPin) !== null;
    } catch (error) {
      return false;
    }
  }

  function revealApp() {
    document.documentElement.classList.remove('app-booting');
  }

  function startApp() {
    try {
      init();
    } catch (error) {
      /* Keep the store visible even if a saved value is broken. */
    }
    revealApp();
  }

  /* Cover the page until the saved content is ready, so visitors never see the default store first. */
  fetchPublishedData().then(function (data) {
    if (data) {
      applyPublishedBackup(data, true);
    }
    startApp();
  });
})();
