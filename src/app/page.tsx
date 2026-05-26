"use client";

import React, { useState, useEffect } from 'react';
import { MapPin, Sun, Cloud, CloudRain, Clock, Wallet, Utensils, Activity, Plane, TrainFront, Bike, Navigation, Camera, Building, Coffee, TreePine, Info, CreditCard, Smartphone, Ticket, AlertTriangle, Car, Calculator, ArrowRightLeft } from 'lucide-react';

const weatherForecast = [
  { date: '31 მაისი', temp: '24° / 14°', icon: <Sun className="w-5 h-5 text-yellow-500" /> },
  { date: '1 ივნისი', temp: '25° / 15°', icon: <Cloud className="w-5 h-5 text-gray-400" /> },
  { date: '2 ივნისი', temp: '26° / 16°', icon: <Sun className="w-5 h-5 text-yellow-500" /> },
  { date: '3 ივნისი', temp: '25° / 15°', icon: <CloudRain className="w-5 h-5 text-blue-400" /> },
  { date: '4 ივნისი', temp: '23° / 14°', icon: <Cloud className="w-5 h-5 text-gray-400" /> },
  { date: '5 ივნისი', temp: '24° / 14°', icon: <Sun className="w-5 h-5 text-yellow-500" /> },
  { date: '6 ივნისი', temp: '26° / 15°', icon: <Sun className="w-5 h-5 text-yellow-500" /> },
];

const itinerary = [
  {
    day: '31 მაისი - ჩამოფრენა, ებრაული კვარტალი და ბაზარი',
    image: 'https://images.unsplash.com/photo-1569974480088-393c52d6a5ee?w=1200&q=80',
    activities: [
      { time: '05:55', title: 'დაფრენა აეროპორტში (BUD)', desc: 'Wizz Air (KUT-BUD). ტერმინალი 2B. საპასპორტო კონტროლი.', price: '0 ₾', icon: <Plane className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Budapest+Airport+Terminal+2' },
      { time: '06:50', title: '100E ექსპრეს ავტობუსი', desc: 'ჩამოდი Astoria M გაჩერებაზე. გადახდა პირდაპირ ბარათით ავტობუსში.', price: '16 ₾', icon: <TrainFront className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Astoria+M+Budapest' },
      { time: '07:30', title: 'ბარგის შენახვა', desc: 'LuggageHero პუნქტი (Wesselényi utca 30), რადგან შესვლა 14:00-მდე არ შეიძლება.', price: '15 ₾', icon: <MapPin className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Wesselényi+utca+30,+Budapest' },
      { time: '08:15', title: 'საუზმე - Stika', desc: 'მაღალპროტეინული კვერცხი და ძროხის ხორცი ენერგიისთვის.', price: '45 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Stika+Budapest' },
      { time: '09:30', title: 'დოჰანის ქუჩის სინაგოგა', desc: 'ყველაზე დიდი სინაგოგა ევროპაში. გარედან დათვალიერება.', price: '0 ₾', icon: <Building className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Dohany+Street+Synagogue' },
      { time: '11:00', title: 'ცენტრალური ბაზარი (Nagy Vásárcsarnok)', desc: 'იდეალური ადგილი ახალი ხორცისა და სოფლის კვერცხის მოსამარაგებლად კვირისთვის.', price: '80 ₾', icon: <Wallet className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Great+Market+Hall+Budapest' },
      { time: '12:30', title: 'Károlyi-kert (უფასო)', desc: 'ქალაქის უძველესი და ულამაზესი ბაღი მცირე დასვენებისთვის.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Károlyi-kert+Budapest' },
      { time: '14:30', title: 'Check-in აპარტამენტში', desc: 'Akácfa utca 57. პროდუქტების შენახვა, მაცივრის მომარაგება.', price: '0 ₾', icon: <Clock className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Akácfa+utca+57,+Budapest' },
      { time: '18:00', title: 'Szimpla Kert & Gozsdu Udvar', desc: 'შენს ქუჩასთან მდებარე საღამოს აქტიური ზონა, შესვლა უფასოა.', price: '0 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Szimpla+Kert+Budapest' }
    ]
  },
  {
    day: '1 ივნისი - ბუდას ციხესიმაგრე და გელერტი',
    image: 'https://images.unsplash.com/photo-1549877452-9c3889a8775f?w=1200&q=80',
    activities: [
      { time: '09:00', title: 'ჯაჭვის ხიდი (უფასო)', desc: 'დილით ფეხით გადასვლა ბუდას მხარეს ისტორიული ხიდით.', price: '0 ₾', icon: <Navigation className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Széchenyi+Chain+Bridge' },
      { time: '09:30', title: 'კლერკის მოედანი & 0 კმ (უფასო)', desc: 'ნულოვანი კილომეტრის ქანდაკება ბუდას ფუნიკულიორთან.', price: '0 ₾', icon: <MapPin className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Zero+Kilometre+Stone+Budapest' },
      { time: '10:00', title: 'ბუდას ციხესიმაგრის ეზოები (უფასო)', desc: 'ფეხით ასვლა გორაზე. სამეფო სასახლის ტერიტორია და ბაღები.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Buda+Castle' },
      { time: '12:30', title: 'მეთევზეთა ბასტიონი', desc: 'ქვედა იარუსი უფასოა, იდეალური ფოტოები პარლამენტის ფონზე.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Fishermans+Bastion' },
      { time: '14:00', title: 'გულ ბაბას აკლდამა (უფასო)', desc: 'ოსმალეთის დროინდელი ვარდების ბაღი უნიკალური ხედით.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Tomb+of+Gül+Baba' },
      { time: '16:30', title: 'გელერტის გორა & ციტადელა', desc: 'კარგი კარდიო დატვირთვა აღმართზე. ქალაქის საუკეთესო პანორამა.', price: '0 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Gellert+Hill' },
      { time: '19:30', title: 'ვახშამი - Pampas Steakhouse', desc: 'პრემიუმ არგენტინული ძროხის სტეიკები დღიური პროტეინისთვის.', price: '90 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Pampas+Steakhouse+Budapest' }
    ]
  },
  {
    day: '2 ივნისი - 40 კმ საველოსიპედო ტური',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200&q=80',
    activities: [
      { time: '08:30', title: 'მაღალკალორიული საუზმე', desc: 'ბინაში მომზადებული კვება ენერგიისთვის სპორტული დატვირთვის წინ.', price: '0 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Akácfa+utca+57' },
      { time: '09:30', title: 'ველოსიპედის ქირაობა (Zedbikes/Yellow Zebra)', desc: 'Trekking ველოსიპედის 1 დღით აღება 40 კმ-იანი დისტანციისთვის.', price: '45 ₾', icon: <Bike className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Zedbikes+Budapest' },
      { time: '10:00', title: 'მარგიტის კუნძული', desc: 'დუნაის კუნძულზე ველობილიკით 10კმ წრის დარტყმა.', price: '0 ₾', icon: <Navigation className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Margaret+Island' },
      { time: '11:30', title: 'Római-part (რომაული სანაპირო)', desc: 'ჩრდილოეთით სვლა ბუდას სანაპიროზე, იდეალური ლოკაცია სწრაფი ტემპისთვის.', price: '0 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Római-part' },
      { time: '13:30', title: 'მეგიერის ხიდი (Megyeri híd)', desc: 'ამ ხიდით პეშტის მხარეს გადმოსვლა და სანაპიროთი ცენტრისკენ დაბრუნება.', price: '0 ₾', icon: <Bike className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Megyeri+Bridge' },
      { time: '15:30', title: 'სადილი აპარტამენტში', desc: 'მძიმე დატვირთვის შემდეგ ხორცის დიდი პორცია ბინაში.', price: '0 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: '' },
      { time: '18:00', title: 'Széchenyi-ს თერმული აბანო', desc: 'მძიმე ფიზიკური დატვირთვის შემდეგ ცხელი აუზები კუნთების რელაქსაციისთვის.', price: '80 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Széchenyi+Thermal+Bath' }
    ]
  },
  {
    day: '3 ივნისი - პარლამენტი და პეშტის არქიტექტურა',
    image: 'https://images.unsplash.com/photo-1528629297340-d1af69eeb2ce?w=1200&q=80',
    activities: [
      { time: '09:30', title: 'კოსუტის მოედანი (უფასო)', desc: 'უნგრეთის პარლამენტის მონუმენტური შენობის გარედან დათვალიერება.', price: '0 ₾', icon: <Building className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Kossuth+Lajos+Square' },
      { time: '10:30', title: 'ფეხსაცმელები დუნაის სანაპიროზე (უფასო)', desc: 'ყველაზე ცნობილი ჰოლოკოსტის მემორიალი სანაპიროზე.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Shoes+on+the+Danube+Bank' },
      { time: '11:30', title: 'თავისუფლების მოედანი (უფასო)', desc: 'ულამაზესი მოედანი შადრევნებით და რონალდ რეიგანის ქანდაკებით.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Szabadság+tér+Budapest' },
      { time: '12:30', title: 'წმ. სტეფანეს ბაზილიკა', desc: 'ტაძრის გარედან ნახვა უფასოა, გუმბათზე ასვლა საუკეთესო ხედისთვის ფასიანი.', price: '20 ₾', icon: <MapPin className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=St.+Stephens+Basilica' },
      { time: '14:30', title: 'Erzsébet Square & ბორბალი', desc: 'ახალგაზრდების თავშეყრის მთავარი ადგილი და ეშმაკის ბორბალი.', price: '0 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Erzsébet+Square' },
      { time: '16:00', title: 'Váci utca (უფასო)', desc: 'მთავარი საფეხმავლო ტურისტული ქუჩა.', price: '0 ₾', icon: <Navigation className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Váci+utca' },
      { time: '19:00', title: 'საღამოს კრუიზი დუნაიზე', desc: 'განათებული პარლამენტი და ქალაქის ხედები გემიდან.', price: '60 ₾', icon: <Plane className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Budapest+River+Cruise' }
    ]
  },
  {
    day: '4 ივნისი - პარკები და ბუნება',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80',
    activities: [
      { time: '10:00', title: 'ანდრაშის გამზირი (უფასო)', desc: 'ფეხით სეირნობა ოპერის თეატრიდან მოედნისკენ.', price: '0 ₾', icon: <Navigation className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Andrássy+út' },
      { time: '11:30', title: 'გმირთა მოედანი (უფასო)', desc: 'ისტორიული ქანდაკებები და უზარმაზარი სივრცე.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Heroes+Square+Budapest' },
      { time: '12:30', title: 'Városliget & ვაიდაჰუნიადი', desc: 'ქალაქის პარკის ტბა და ულამაზესი ციხესიმაგრის ეზო.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Vajdahunyad+Castle' },
      { time: '14:00', title: 'Bamba Marha Burger Bar', desc: 'პრემიუმ ხარისხის ძროხის ხორცის ბურგერები სადილად.', price: '45 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Bamba+Marha+Burger+Bar' },
      { time: '16:00', title: 'Kopaszi-gát (უფასო)', desc: 'ულამაზესი, მოწესრიგებული პარკი დუნაის სანაპიროზე სრული რელაქსაციისთვის.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Kopaszi-gát' },
      { time: '19:00', title: 'ვახშამი აპარტამენტში', desc: 'ძროხის ხორცით მომზადებული კერძი.', price: '0 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Akácfa+utca+57' }
    ]
  },
  {
    day: '5 ივნისი - ფარული ადგილები',
    image: 'https://images.unsplash.com/photo-1596883656910-449e7f7b6b19?w=1200&q=80',
    activities: [
      { time: '10:00', title: 'Batthyány tér (უფასო)', desc: 'დუნაის მეორე მხრიდან პარლამენტის პირდაპირი ხედი.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Batthyány+tér' },
      { time: '11:30', title: 'მარგიტის ხიდი (უფასო)', desc: 'Y-ფორმის ხიდით გასეირნება პეშტის მხარეს.', price: '0 ₾', icon: <Navigation className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Margaret+Bridge' },
      { time: '13:00', title: 'Bálna Budapest (უფასო)', desc: 'ვეშაპის ფორმის თანამედროვე შენობა მინის არქიტექტურით.', price: '0 ₾', icon: <Building className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Bálna+Budapest' },
      { time: '15:00', title: 'თავისუფლების ხიდი (უფასო)', desc: 'მწვანე ისტორიული ხიდი ფეხით გადასასვლელად.', price: '0 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Liberty+Bridge+Budapest' },
      { time: '17:00', title: 'საღამო აპარტამენტში', desc: 'ბოლო პროდუქტების ათვისება და ჩემოდნების ჩალაგება.', price: '0 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Akácfa+utca+57' },
      { time: '19:00', title: 'დუნაის პრომენადა მზის ჩასვლისას (უფასო)', desc: 'გასეირნება პეშტის მხარეს ბოლო საღამოს გასატარებლად.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Danube+Promenade' }
    ]
  },
  {
    day: '6 ივნისი - გამგზავრება',
    image: 'https://images.unsplash.com/photo-1570793005886-c43fb38f5f19?w=1200&q=80',
    activities: [
      { time: '10:00', title: 'Check-out (Akácfa utca 57)', desc: 'ბინის დატოვება. ბარგის შენახვა ლოკერებში (Wesselényi utca 30).', price: '15 ₾', icon: <Clock className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Wesselényi+utca+30' },
      { time: '11:30', title: 'ეროვნული მუზეუმის ბაღი (უფასო)', desc: 'Múzeumkert - ლამაზი ბაღი ცენტრში დროის გასაყვანად.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Múzeumkert+Budapest' },
      { time: '13:30', title: 'ებრაული კვარტალის ბოლო სეირნობა', desc: 'სუვენირების დათვალიერება და ყავა გამგზავრებამდე.', price: '15 ₾', icon: <Coffee className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Budapest+Jewish+Quarter' },
      { time: '19:30', title: 'ტრანსფერი აეროპორტში', desc: 'Astoria M გაჩერებიდან 100E ავტობუსით.', price: '16 ₾', icon: <TrainFront className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Astoria+M+Budapest' },
      { time: '22:50', title: 'ფრენა ბუდაპეშტიდან', desc: 'Wizz Air (BUD - KUT).', price: '0 ₾', icon: <Plane className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Budapest+Airport+Terminal+2' }
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'guide' | 'converter'>('itinerary');
  const [activeDay, setActiveDay] = useState(0);

  const [amount, setAmount] = useState<string>('1000');
  const [fromCur, setFromCur] = useState<'HUF' | 'EUR' | 'GEL'>('HUF');
  const [toCur, setToCur] = useState<'HUF' | 'EUR' | 'GEL'>('EUR');
  
  const rates = {
    EUR: 1,
    HUF: 390,
    GEL: 2.85
  };

  const handleConvert = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) return '0.00';
    const amountInEur = numAmount / rates[fromCur];
    const result = amountInEur * rates[toCur];
    
    if (toCur === 'HUF') {
      return Math.round(result).toLocaleString('en-US');
    }
    return result.toFixed(2);
  };

  const handleSwap = () => {
    const temp = fromCur;
    setFromCur(toCur);
    setToCur(temp);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans pb-20 selection:bg-indigo-200">
      <header className="bg-neutral-900 text-white p-6 sm:p-8 shadow-xl">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl sm:text-4xl font-extrabold mb-2 sm:mb-3 tracking-tight">ბუდაპეშტი 2026</h1>
          <p className="text-neutral-400 flex items-center gap-2 text-xs sm:text-sm font-medium">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5" /> 31 მაისი - 6 ივნისი | Akácfa utca 57
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto mt-6 sm:mt-8 px-3 sm:px-4">
        
        <div className="flex flex-col sm:flex-row gap-2 mb-6 sm:mb-8 bg-neutral-200 p-1.5 rounded-xl max-w-2xl mx-auto">
          <button
            onClick={() => setActiveTab('itinerary')}
            className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all ${
              activeTab === 'itinerary' ? 'bg-white text-indigo-700 shadow-sm' : 'text-neutral-500 hover:text-neutral-800'
            }`}
          >
            📍 მარშრუტი
          </button>
          <button
            onClick={() => setActiveTab('converter')}
            className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all ${
              activeTab === 'converter' ? 'bg-white text-indigo-700 shadow-sm' : 'text-neutral-500 hover:text-neutral-800'
            }`}
          >
            💱 ვალუტა
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all ${
              activeTab === 'guide' ? 'bg-white text-indigo-700 shadow-sm' : 'text-neutral-500 hover:text-neutral-800'
            }`}
          >
            💡 წესები
          </button>
        </div>

        {activeTab === 'converter' && (
          <div className="max-w-md mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-neutral-200 mb-12">
            <div className="flex items-center gap-3 mb-8 border-b pb-4">
              <div className="bg-indigo-100 p-3 rounded-xl text-indigo-700">
                <Calculator className="w-6 h-6" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">კონვერტორი</h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-neutral-600 mb-2">თანხა</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full text-2xl font-black bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <label className="block text-xs font-bold text-neutral-500 mb-2">დან</label>
                  <select 
                    value={fromCur} 
                    onChange={(e) => setFromCur(e.target.value as any)}
                    className="w-full font-bold bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="HUF">HUF - ფორინტი</option>
                    <option value="EUR">EUR - ევრო</option>
                    <option value="GEL">GEL - ლარი</option>
                  </select>
                </div>
                
                <button 
                  onClick={handleSwap}
                  className="mt-6 p-3 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors"
                >
                  <ArrowRightLeft className="w-5 h-5" />
                </button>

                <div className="flex-1">
                  <label className="block text-xs font-bold text-neutral-500 mb-2">ში</label>
                  <select 
                    value={toCur} 
                    onChange={(e) => setToCur(e.target.value as any)}
                    className="w-full font-bold bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="HUF">HUF - ფორინტი</option>
                    <option value="EUR">EUR - ევრო</option>
                    <option value="GEL">GEL - ლარი</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 p-6 bg-neutral-900 rounded-2xl text-center shadow-lg">
                <p className="text-neutral-400 text-sm font-bold mb-1">შედეგი</p>
                <p className="text-4xl font-black text-white tracking-tight">
                  {handleConvert()} <span className="text-xl text-neutral-500">{toCur}</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'itinerary' && (
          <>
            <section className="mb-8 sm:mb-12 bg-white rounded-2xl shadow-sm p-4 sm:p-6 border border-neutral-200">
              <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3 border-b pb-3 sm:pb-4 text-neutral-800">
                <Sun className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" /> ამინდის პროგნოზი
              </h2>
              <div className="flex overflow-x-auto gap-3 pb-2 custom-scrollbar">
                {weatherForecast.map((w, idx) => (
                  <div key={idx} className="flex-shrink-0 w-24 sm:w-full flex flex-col items-center justify-center p-3 sm:p-4 bg-neutral-50 rounded-xl border border-neutral-100">
                    <span className="text-xs sm:text-sm font-bold text-neutral-600 mb-2 whitespace-nowrap">{w.date}</span>
                    {w.icon}
                    <span className="text-sm sm:text-base font-extrabold mt-3 text-neutral-800 whitespace-nowrap">{w.temp}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-2xl shadow-sm overflow-hidden border border-neutral-200">
              <div className="flex overflow-x-auto bg-neutral-50 border-b custom-scrollbar">
                {itinerary.map((day, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveDay(idx)}
                    className={`px-4 sm:px-6 py-4 sm:py-5 whitespace-nowrap font-bold transition-all text-xs sm:text-sm ${
                      activeDay === idx 
                        ? 'bg-white text-indigo-700 border-b-4 border-indigo-700' 
                        : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100'
                    }`}
                  >
                    {day.day.split(' - ')[0]}
                  </button>
                ))}
              </div>

              <div>
                <div className="relative h-56 sm:h-72 w-full bg-neutral-800 overflow-hidden">
                  <img 
                    src={itinerary[activeDay].image} 
                    alt="Budapest Visual" 
                    className="w-full h-full object-cover opacity-80"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement!.classList.add('bg-gradient-to-r', 'from-indigo-600', 'to-purple-700');
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end">
                    <h3 className="text-xl sm:text-3xl font-bold text-white p-4 sm:p-8 drop-shadow-lg">{itinerary[activeDay].day}</h3>
                  </div>
                </div>

                <div className="p-4 sm:p-8">
                  <div className="space-y-6 sm:space-y-8">
                    {itinerary[activeDay].activities.map((activity, idx) => (
                      <div key={idx} className="flex gap-3 sm:gap-6">
                        <div className="w-12 sm:w-16 flex-shrink-0 text-right font-black text-indigo-600 mt-1 text-sm sm:text-lg">
                          {activity.time}
                        </div>
                        <div className="relative pb-6 sm:pb-8 w-full">
                          {idx !== itinerary[activeDay].activities.length - 1 && (
                            <div className="absolute left-6 sm:left-7 top-10 bottom-0 w-0.5 bg-neutral-200 hidden sm:block"></div>
                          )}
                          <div className="bg-neutral-50 rounded-xl p-4 sm:p-5 sm:ml-10 flex flex-col sm:flex-row sm:items-start justify-between border border-neutral-200 hover:border-indigo-300 transition-all group">
                            <div className="pr-0 sm:pr-4 w-full">
                              <h4 className="font-bold text-base sm:text-xl mb-1 sm:mb-2 text-neutral-900 group-hover:text-indigo-700 transition-colors flex items-center gap-2">
                                <span className="sm:hidden text-indigo-500">{activity.icon}</span>
                                {activity.title}
                              </h4>
                              <p className="text-neutral-600 text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed font-medium">{activity.desc}</p>
                              
                              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                                <span className={`inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg ${activity.price === '0 ₾' ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-100 text-indigo-800'}`}>
                                  <Wallet className="w-3 sm:w-3.5 h-3 sm:h-3.5" /> {activity.price === '0 ₾' ? 'უფასო' : activity.price}
                                </span>
                                
                                {activity.link && (
                                  <a 
                                    href={activity.link} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-bold text-white bg-neutral-800 hover:bg-black px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg transition-colors ml-auto"
                                  >
                                    <MapPin className="w-3 sm:w-3.5 h-3 sm:h-3.5" /> რუკა
                                  </a>
                                )}
                              </div>
                            </div>
                            <div className="bg-white p-3.5 rounded-full shadow-sm border border-neutral-200 ml-4 flex-shrink-0 text-indigo-600 hidden sm:block">
                              {activity.icon}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'guide' && (
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 border-b pb-3 sm:pb-4">
                <div className="bg-indigo-100 p-2 sm:p-3 rounded-xl text-indigo-700">
                  <Ticket className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h2 className="text-lg sm:text-2xl font-bold text-neutral-900">საზოგადოებრივი ტრანსპორტი</h2>
              </div>
              <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <h3 className="font-bold text-base sm:text-lg mb-2 sm:mb-3 text-neutral-800 flex items-center gap-2"><Smartphone className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" /> აპლიკაცია & აბონემენტი</h3>
                  <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-neutral-600 font-medium">
                    <li><strong className="text-neutral-900">აპლიკაცია:</strong> გადმოწერე <b>BudapestGO</b>.</li>
                    <li><strong className="text-neutral-900">ყველაზე მომგებიანი:</strong> იყიდე <b>15-day Budapest-pass</b> (6300 HUF). ულიმიტო მგზავრობა ტრამვაიზე, ავტობუსსა და მეტროზე.</li>
                    <li><strong className="text-neutral-900">გამონაკლისი:</strong> 100E ავტობუსზე ბარათს ადებ პირდაპირ ტერმინალზე (2200 HUF).</li>
                  </ul>
                </div>
                <div className="bg-neutral-50 p-4 sm:p-5 rounded-xl border border-neutral-100">
                  <h3 className="font-bold text-base sm:text-lg mb-2 sm:mb-3 text-neutral-800 flex items-center gap-2"><Info className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" /> ვალიდაციის წესი</h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mb-2 sm:mb-3 font-medium">მხოლოდ ყიდვა არ კმარა! აუცილებლად დაავალიდირე (ჯარიმა 12,000 HUF):</p>
                  <ul className="text-xs sm:text-sm space-y-1 sm:space-y-2 text-neutral-700 font-medium list-disc pl-4">
                    <li><b>ავტობუსი/ტრამვაი:</b> ასკანერებ კართან გაკრულ QR კოდს აპლიკაციით.</li>
                    <li><b>მეტრო:</b> აპლიკაციაში ირჩევ "Metro stations" და უჩვენებ კონტროლიორს.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 border-b pb-3 sm:pb-4">
                <div className="bg-indigo-100 p-2 sm:p-3 rounded-xl text-indigo-700">
                  <Bike className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h2 className="text-lg sm:text-2xl font-bold text-neutral-900">ველოსიპედის ქირაობა</h2>
              </div>
              <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
                <div className="bg-emerald-50 p-4 sm:p-5 rounded-xl border border-emerald-100">
                  <h3 className="font-bold text-sm sm:text-lg mb-2 sm:mb-3 text-emerald-900">მოკლე მანძილები (MOL Bubi)</h3>
                  <ul className="text-xs sm:text-sm space-y-1.5 sm:space-y-2 text-emerald-800 font-medium">
                    <li>1. გადმოწერე <b>MOL Bubi</b> აპლიკაცია.</li>
                    <li>2. იყიდე <b>Monthly Pass</b> (~8 ₾).</li>
                    <li>3. ნებისმიერი მგზავრობის <b>პირველი 30 წუთი უფასოა</b>.</li>
                    <li>4. იხსნება QR კოდის სკანერით, იკეტება ხელით.</li>
                  </ul>
                </div>
                <div className="bg-indigo-50 p-4 sm:p-5 rounded-xl border border-indigo-100">
                  <h3 className="font-bold text-sm sm:text-lg mb-2 sm:mb-3 text-indigo-900">40 კმ-იანი სპორტული ტური</h3>
                  <ul className="text-xs sm:text-sm space-y-1.5 sm:space-y-2 text-indigo-800 font-medium">
                    <li><b>ლოკაციები:</b> <i>Zedbikes</i> და <i>Yellow Zebra Bikes</i> ცენტრში.</li>
                    <li><b>ფასი:</b> 1 დღით ქირაობა ~45-60 ₾ (Trekking/Cross).</li>
                    <li><b>საჭიროა:</b> პასპორტი და ბარათი.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 border-b pb-3 sm:pb-4">
                <div className="bg-indigo-100 p-2 sm:p-3 rounded-xl text-indigo-700">
                  <Car className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h2 className="text-lg sm:text-2xl font-bold text-neutral-900">ტაქსი & უსაფრთხოება</h2>
              </div>
              <div className="flex flex-col md:flex-row gap-4 sm:gap-8 items-start sm:items-center">
                <div className="flex-1">
                  <h3 className="font-bold text-base sm:text-lg mb-2 sm:mb-3 text-neutral-800">მხოლოდ Bolt აპლიკაცია</h3>
                  <div className="flex items-start gap-2 sm:gap-3 bg-red-50 p-3 sm:p-4 rounded-xl border border-red-100">
                    <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm font-bold text-red-900">არასოდეს გააჩერო ტაქსი ქუჩაში! ყვითელი ტაქსები ტურისტულ ზონებში ითხოვენ უზარმაზარ თანხებს. ბუდაპეშტში ტარიფი ფიქსირებულია, ამიტომ ყოველთვის იძახე Bolt-ით.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 border-b pb-3 sm:pb-4">
                <div className="bg-indigo-100 p-2 sm:p-3 rounded-xl text-indigo-700">
                  <CreditCard className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h2 className="text-lg sm:text-2xl font-bold text-neutral-900">გადახდები (HUF)</h2>
              </div>
              <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-neutral-600 font-medium list-disc pl-4 sm:pl-5">
                <li>თითქმის ყველგან მუშაობს <b>Apple Pay / Google Pay</b>.</li>
                <li>მოერიდე ქუჩის ბანკომატებს (განსაკუთრებით ლურჯ-ყვითელ <b>Euronet</b> აპარატებს) ცუდი კურსის გამო.</li>
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}