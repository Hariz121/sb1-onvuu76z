import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'bn' | 'ms' | 'my' | 'es' | 'ar' | 'fr' | 'sw';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    home: 'Home',
    sendMoney: 'Send Money',
    receivers: 'Receivers',
    promotions: 'Promotions',
    help: 'Help',
    login: 'Login',
    logout: 'Logout',
    welcome: 'Welcome to Arakan',
    exchangeRates: 'Live Exchange Rates',
    recentTransfers: 'Recent Transfers',
    sendAgain: 'Send Again',
    noRecentTransfers: 'No recent transfers',
    loginToViewHistory: 'Login to view your transfer history',
    amount: 'Amount',
    sendingTo: 'Sending to',
    receiver: 'Receiver',
    selectCountry: 'Select Country',
    addReceiver: 'Add Receiver',
    noReceivers: 'No receivers added',
    loginToManageReceivers: 'Login to manage your receivers',
    promoCode: 'Promo Code',
    enterPromoCode: 'Enter promo code',
    applyCode: 'Apply Code',
    referralCode: 'Your Referral Code',
    shareAndEarn: 'Share and earn credits',
    bkashNumber: 'bKash Number',
    instantTransfer: 'Instant Transfer',
    availableImmediately: 'Available immediately'
  },
  bn: {
    home: 'হোম',
    sendMoney: 'টাকা পাঠান',
    receivers: 'প্রাপকরা',
    promotions: 'প্রচার',
    help: 'সাহায্য',
    login: 'লগইন',
    logout: 'লগআউট',
    welcome: 'আরাকানে স্বাগতম',
    exchangeRates: 'লাইভ এক্সচেঞ্জ রেট',
    recentTransfers: 'সাম্প্রতিক স্থানান্তর',
    sendAgain: 'আবার পাঠান',
    noRecentTransfers: 'কোন সাম্প্রতিক স্থানান্তর নেই',
    loginToViewHistory: 'আপনার স্থানান্তর ইতিহাস দেখতে লগইন করুন',
    amount: 'পরিমাণ',
    sendingTo: 'পাঠানো হচ্ছে',
    receiver: 'প্রাপক',
    selectCountry: 'দেশ নির্বাচন করুন',
    addReceiver: 'প্রাপক যোগ করুন',
    noReceivers: 'কোন প্রাপক যোগ করা হয়নি',
    loginToManageReceivers: 'আপনার প্রাপকদের পরিচালনা করতে লগইন করুন',
    promoCode: 'প্রোমো কোড',
    enterPromoCode: 'প্রোমো কোড লিখুন',
    applyCode: 'কোড প্রয়োগ করুন',
    referralCode: 'আপনার রেফারেল কোড',
    shareAndEarn: 'শেয়ার করুন এবং ক্রেডিট অর্জন করুন',
    bkashNumber: 'বিকাশ নম্বর',
    instantTransfer: 'তাৎক্ষণিক স্থানান্তর',
    availableImmediately: 'তাৎক্ষণিকভাবে উপলব্ধ'
  },
  ms: {
    home: 'Rumah',
    sendMoney: 'Hantar Wang',
    receivers: 'Penerima',
    promotions: 'Promosi',
    help: 'Bantuan',
    login: 'Log Masuk',
    logout: 'Log Keluar',
    welcome: 'Selamat datang ke Arakan',
    exchangeRates: 'Kadar Pertukaran Langsung',
    recentTransfers: 'Pemindahan Terkini',
    sendAgain: 'Hantar Lagi',
    noRecentTransfers: 'Tiada pemindahan terkini',
    loginToViewHistory: 'Log masuk untuk melihat sejarah pemindahan anda',
    amount: 'Jumlah',
    sendingTo: 'Menghantar ke',
    receiver: 'Penerima',
    selectCountry: 'Pilih Negara',
    addReceiver: 'Tambah Penerima',
    noReceivers: 'Tiada penerima ditambah',
    loginToManageReceivers: 'Log masuk untuk mengurus penerima anda',
    promoCode: 'Kod Promo',
    enterPromoCode: 'Masukkan kod promo',
    applyCode: 'Guna Kod',
    referralCode: 'Kod Rujukan Anda',
    shareAndEarn: 'Kongsi dan dapatkan kredit'
  },
  my: {
    home: 'အိမ်',
    sendMoney: 'ငွေပို့',
    receivers: 'လက်ခံသူများ',
    promotions: 'ပရိုမိုးရှင်းများ',
    help: 'အကူအညီ',
    login: 'လော့ဂ်အင်',
    logout: 'လော့ဂ်အောက်',
    welcome: 'အာရကန်သို့ကြိုဆိုပါသည်',
    exchangeRates: 'တိုက်ရိုက်လဲလှယ်နှုန်းများ',
    recentTransfers: 'လတ်တလောပြောင်းများ',
    sendAgain: 'ပြန်ပို့',
    noRecentTransfers: 'လတ်တလောပြောင်းမှုများမရှိ',
    loginToViewHistory: 'သင့်ပြောင်းမှုများသမိုင်းကြည့်ရန်လော့ဂ်အင်ဝင်ပါ',
    amount: 'ပမာණ',
    sendingTo: 'ပို့နေသည်',
    receiver: 'လက်ခံသူ',
    selectCountry: 'နိုင်ငံရွေးချယ်',
    addReceiver: 'လက်ခံသူထည့်',
    noReceivers: 'လက်ခံသူများမထည့်ရသေး',
    loginToManageReceivers: 'သင့်လက်ခံသူများကိုစီမံရန်လော့ဂ်အင်ဝင်ပါ',
    promoCode: 'ပရိုမိုကုဒ်',
    enterPromoCode: 'ပရိုမိုကုဒ်ထည့်ပါ',
    applyCode: 'ကုဒ်သုံး',
    referralCode: 'သင့်ညွှန်းကုဒ်',
    shareAndEarn: 'မျှဝေပြီးခရက်ဒစ်များရယူပါ'
  },
  es: {
    home: 'Inicio',
    sendMoney: 'Enviar Dinero',
    receivers: 'Destinatarios',
    promotions: 'Promociones',
    help: 'Ayuda',
    login: 'Iniciar Sesión',
    logout: 'Cerrar Sesión',
    welcome: 'Bienvenido a Arakan',
    exchangeRates: 'Tipos de Cambio en Vivo',
    recentTransfers: 'Transferencias Recientes',
    sendAgain: 'Enviar de Nuevo',
    noRecentTransfers: 'No hay transferencias recientes',
    loginToViewHistory: 'Inicia sesión para ver tu historial de transferencias',
    amount: 'Cantidad',
    sendingTo: 'Enviando a',
    receiver: 'Destinatario',
    selectCountry: 'Seleccionar País',
    addReceiver: 'Agregar Destinatario',
    noReceivers: 'No hay destinatarios agregados',
    loginToManageReceivers: 'Inicia sesión para gestionar tus destinatarios',
    promoCode: 'Código Promocional',
    enterPromoCode: 'Ingresa código promocional',
    applyCode: 'Aplicar Código',
    referralCode: 'Tu Código de Referencia',
    shareAndEarn: 'Comparte y gana créditos'
  },
  ar: {
    home: 'الرئيسية',
    sendMoney: 'إرسال الأموال',
    receivers: 'المستقبلين',
    promotions: 'العروض الترويجية',
    help: 'المساعدة',
    login: 'تسجيل الدخول',
    logout: 'تسجيل الخروج',
    welcome: 'مرحباً بك في أراكان',
    exchangeRates: 'أسعار الصرف المباشرة',
    recentTransfers: 'التحويلات الأخيرة',
    sendAgain: 'إرسال مرة أخرى',
    noRecentTransfers: 'لا توجد تحويلات حديثة',
    loginToViewHistory: 'قم بتسجيل الدخول لعرض تاريخ التحويلات',
    amount: 'المبلغ',
    sendingTo: 'الإرسال إلى',
    receiver: 'المستقبل',
    selectCountry: 'اختر البلد',
    addReceiver: 'إضافة مستقبل',
    noReceivers: 'لم يتم إضافة مستقبلين',
    loginToManageReceivers: 'قم بتسجيل الدخول لإدارة المستقبلين',
    promoCode: 'رمز ترويجي',
    enterPromoCode: 'أدخل الرمز الترويجي',
    applyCode: 'تطبيق الرمز',
    referralCode: 'رمز الإحالة الخاص بك',
    shareAndEarn: 'شارك واكسب نقاط'
  },
  fr: {
    home: 'Accueil',
    sendMoney: 'Envoyer de l\'Argent',
    receivers: 'Destinataires',
    promotions: 'Promotions',
    help: 'Aide',
    login: 'Se Connecter',
    logout: 'Se Déconnecter',
    welcome: 'Bienvenue sur Arakan',
    exchangeRates: 'Taux de Change en Direct',
    recentTransfers: 'Transferts Récents',
    sendAgain: 'Renvoyer',
    noRecentTransfers: 'Aucun transfert récent',
    loginToViewHistory: 'Connectez-vous pour voir votre historique de transferts',
    amount: 'Montant',
    sendingTo: 'Envoi vers',
    receiver: 'Destinataire',
    selectCountry: 'Sélectionner le Pays',
    addReceiver: 'Ajouter un Destinataire',
    noReceivers: 'Aucun destinataire ajouté',
    loginToManageReceivers: 'Connectez-vous pour gérer vos destinataires',
    promoCode: 'Code Promo',
    enterPromoCode: 'Entrez le code promo',
    applyCode: 'Appliquer le Code',
    referralCode: 'Votre Code de Parrainage',
    shareAndEarn: 'Partagez et gagnez des crédits'
  },
  sw: {
    home: 'Nyumbani',
    sendMoney: 'Tuma Pesa',
    receivers: 'Wapokeaji',
    promotions: 'Matangazo',
    help: 'Msaada',
    login: 'Ingia',
    logout: 'Toka',
    welcome: 'Karibu Arakan',
    exchangeRates: 'Viwango vya Ubadilishaji wa Moja kwa Moja',
    recentTransfers: 'Mihamishiko ya Hivi Karibuni',
    sendAgain: 'Tuma Tena',
    noRecentTransfers: 'Hakuna mihamishiko ya hivi karibuni',
    loginToViewHistory: 'Ingia ili kuona historia yako ya mihamishiko',
    amount: 'Kiasi',
    sendingTo: 'Kutuma kwa',
    receiver: 'Mpokeaji',
    selectCountry: 'Chagua Nchi',
    addReceiver: 'Ongeza Mpokeaji',
    noReceivers: 'Hakuna wapokeaji walioongezwa',
    loginToManageReceivers: 'Ingia ili kusimamia wapokeaji wako',
    promoCode: 'Msimbo wa Matangazo',
    enterPromoCode: 'Ingiza msimbo wa matangazo',
    applyCode: 'Tumia Msimbo',
    referralCode: 'Msimbo Wako wa Urefereshaji',
    shareAndEarn: 'Shiriki na upate mkopo'
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};