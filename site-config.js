/* ===== EDIT ONLY THIS FILE =====
   Fill the values in quotes. The website, the admin panel, the billing app and
   every policy page all read from here.
   Anything still starting with "[" is treated as "not filled yet". */
window.SITE = {

  /* ---- 1. Connection (Supabase > Project Settings > API) ---- */
  supabaseUrl: 'https://hcabxubxidqzdtefdcrq.supabase.co',
  supabaseKey: 'sb_publishable_4Hq3sFjZDzZtIF8TQER1nQ_PdCq8Z3s',   // publishable key only. NEVER the secret / service_role key.
  cashfreeMode: 'sandbox',     // change to 'production' only after Cashfree activates your account
   ga4: 'G-6HRYRMHFN8',

  /* ---- 2. Business details ---- */
  brand:       'Baby Hub',
  legalName:   'Baby Hub',
  email:       'anandsureshsoni@gmail.com',
  phone:       '7405524820',
  whatsapp:    '7405524820',   // shows the WhatsApp button on the site
  address:     'A-19, 20, 21, Baby Hub, Ground Floor, Dr World Mall, Parvat Patiya, Surat, Gujarat - 395010',
  city:        'surat',
  hours:       'Monday to Saturday, 10 am to 7 pm IST',
 url:         'https://baby-hub.store',
instagram:   '@_babyhub',  

  /* ---- 3. Shipping and returns (used in the policy pages) ---- */
  dispatchDays:'2',            // orders ship within this many business days
  deliveryDays:'5 to 7',       // delivery time after dispatch, in business days
  shippingFee: 'A flat delivery charge of Rs 99 applies to every order.',   // keep in step with the fee set in the admin panel
  returnDays:  '7',            // size-exchange window after delivery, in days
  reportHours: '48',           // customer must report damaged / wrong item within this many hours
  refundDays:  '5 to 7',       // business days to refund to the original payment method
  updated:     'December 2026'
};
