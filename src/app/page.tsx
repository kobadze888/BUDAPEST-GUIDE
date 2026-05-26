"use client";

import React, { useState } from 'react';
import { MapPin, Sun, Cloud, CloudRain, Clock, Wallet, Utensils, Activity, Plane, TrainFront, Bike, Navigation, Camera, Building, Coffee, TreePine, Info, CreditCard, Smartphone, Ticket, AlertTriangle, Car } from 'lucide-react';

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
    day: '31 მაისი - ჩამოფრენა და უფასო ლოკაციები',
    image: 'https://images.unsplash.com/photo-1569974480088-393c52d6a5ee?w=1200&q=80',
    activities: [
      { time: '05:55', title: 'დაფრენა აეროპორტში (BUD)', desc: 'Wizz Air (KUT-BUD). ტერმინალი 2B.', price: '0 ₾', icon: <Plane className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Budapest+Airport+Terminal+2' },
      { time: '06:50', title: '100E ექსპრეს ავტობუსი', desc: 'ჩამოდი Astoria M გაჩერებაზე. გადახდა პირდაპირ ბარათით.', price: '16 ₾', icon: <TrainFront className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Astoria+M+Budapest' },
      { time: '07:30', title: 'ბარგის შენახვა', desc: 'LuggageHero პუნქტი (Wesselényi utca 30), ბინის მახლობლად.', price: '15 ₾', icon: <MapPin className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Wesselényi+utca+30,+Budapest' },
      { time: '08:15', title: 'საუზმე - Stika', desc: 'მაღალპროტეინული საუზმე: კვერცხი და ხორცი.', price: '45 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Stika+Budapest' },
      { time: '09:30', title: 'Street Art ტური (უფასო)', desc: 'მე-7 უბნის ქუჩის ხელოვნების ნიმუშების დათვალიერება.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Dob+utca+Budapest' },
      { time: '11:00', title: 'ცენტრალური ბაზარი', desc: 'ხორცის, კვერცხის და პროდუქტების მომარაგება.', price: '80 ₾', icon: <Wallet className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Great+Market+Hall+Budapest' },
      { time: '12:30', title: 'Károlyi Garden (უფასო)', desc: 'ულამაზესი უფასო ბაღი ქალაქის ცენტრში დასასვენებლად.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Károlyi-kert+Budapest' },
      { time: '14:30', title: 'Check-in აპარტამენტში', desc: 'Akácfa utca 57. დაბინავება და პროდუქტების შენახვა.', price: '0 ₾', icon: <Clock className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Akácfa+utca+57,+Budapest' },
      { time: '18:00', title: 'Szimpla Kert (უფასო შესვლა)', desc: 'ყველაზე ცნობილი Ruin Bar, შესვლა და დათვალიერება უფასოა.', price: '0 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Szimpla+Kert+Budapest' }
    ]
  },
  {
    day: '1 ივნისი - ბუდას უფასო პანორამები',
    image: 'https://images.unsplash.com/photo-1549877452-9c3889a8775f?w=1200&q=80',
    activities: [
      { time: '09:00', title: 'ჯაჭვის ხიდი (უფასო)', desc: 'ფეხით გადასვლა ბუდას მხარეს ისტორიული ხიდით.', price: '0 ₾', icon: <Navigation className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Széchenyi+Chain+Bridge' },
      { time: '09:30', title: 'კლერკის მოედანი & ნულოვანი კილომეტრი (უფასო)', desc: 'ცნობილი მონუმენტი ფუნიკულიორის ძირში.', price: '0 ₾', icon: <MapPin className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Zero+Kilometre+Stone+Budapest' },
      { time: '10:00', title: 'ბუდას ციხესიმაგრის ბაღები (უფასო)', desc: 'ფეხით ასვლა. ციხესიმაგრის ეზოში და ბაღებში სეირნობა უფასოა.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Buda+Castle+Courtyards' },
      { time: '12:30', title: 'მეთევზეთა ბასტიონი (ქვედა იარუსი უფასოა)', desc: 'საუკეთესო ხედი პარლამენტზე.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Fishermans+Bastion' },
      { time: '13:30', title: 'Tóth Árpád Promenade (უფასო)', desc: 'ულამაზესი ხეივანი ციხესიმაგრის გორაზე, ხედებით ბუდაზე.', price: '0 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Tóth+Árpád+sétány' },
      { time: '15:00', title: 'გულ ბაბას აკლდამა (უფასო)', desc: 'ულამაზესი ვარდების ბაღი და ისტორიული ხედი ქალაქზე.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Tomb+of+Gül+Baba' },
      { time: '17:30', title: 'გელერტის გორა & ფილოსოფოსთა ბაღი (უფასო)', desc: 'ალტერნატიული, მშვიდი პარკი გელერტის გორაზე.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Garden+of+Philosophers+Budapest' },
      { time: '19:30', title: 'ვახშამი - Pampas Steakhouse', desc: 'მაღალპროტეინული ძროხის სტეიკები.', price: '90 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Pampas+Steakhouse+Budapest' }
    ]
  },
  {
    day: '2 ივნისი - 40 კმ საველოსიპედო ტური',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200&q=80',
    activities: [
      { time: '09:00', title: 'ველოსიპედის ქირაობა (სპორტული)', desc: 'Akácfa utca-სთან ახლოს სპეციალიზებული გაქირავებიდან.', price: '45 ₾', icon: <Bike className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=MOL+Bubi+station+Akácfa+utca' },
      { time: '09:30', title: 'მარგიტის კუნძული (უფასო)', desc: 'კუნძულზე წრის დარტყმა. მუსიკალური შადრევანი.', price: '0 ₾', icon: <Navigation className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Margaret+Island' },
      { time: '11:00', title: 'Óbuda & Római-part (უფასო)', desc: 'ველობილიკი დუნაის სანაპიროზე ბუნებაში.', price: '0 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Római-part' },
      { time: '13:30', title: 'მეგიერის ხიდი (უფასო)', desc: 'ხიდით გადასვლა პეშტის მხარეს.', price: '0 ₾', icon: <Bike className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Megyeri+Bridge' },
      { time: '15:30', title: 'კვება აპარტამენტში', desc: 'მძიმე დატვირთვის შემდეგ ხორცის დიდი პორცია.', price: '0 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Akácfa+utca+57' },
      { time: '18:00', title: 'Széchenyi-ს თერმული აბანო', desc: 'კუნთების აღდგენა ცხელ აუზებში.', price: '80 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Széchenyi+Thermal+Bath' }
    ]
  },
  {
    day: '3 ივნისი - პარლამენტი და პეშტის არქიტექტურა',
    image: 'https://images.unsplash.com/photo-1528629297340-d1af69eeb2ce?w=1200&q=80',
    activities: [
      { time: '09:30', title: 'პარლამენტის მოედანი (უფასო)', desc: 'Kossuth Lajos Square, პარლამენტის გარედან დათვალიერება.', price: '0 ₾', icon: <Building className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Kossuth+Lajos+Square' },
      { time: '10:30', title: 'ფეხსაცმელები დუნაის სანაპიროზე (უფასო)', desc: 'მემორიალი პირდაპირ სანაპიროზე.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Shoes+on+the+Danube+Bank' },
      { time: '11:30', title: 'თავისუფლების მოედანი (უფასო)', desc: 'Szabadság tér. ულამაზესი არქიტექტურა და პარკი.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Szabadság+tér+Budapest' },
      { time: '12:30', title: 'წმ. სტეფანეს ბაზილიკა (მოედანი უფასოა)', desc: 'მოედნის და ტაძრის ფასადის დათვალიერება.', price: '0 ₾', icon: <MapPin className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=St.+Stephens+Basilica' },
      { time: '14:30', title: 'Erzsébet Square & Danubius Fountain (უფასო)', desc: 'ახალგაზრდების თავშეყრის ადგილი და შადრევანი.', price: '0 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Erzsébet+Square' },
      { time: '16:00', title: 'Váci utca გასეირნება (უფასო)', desc: 'ცენტრალური საფეხმავლო ქუჩა.', price: '0 ₾', icon: <Navigation className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Váci+utca' },
      { time: '18:00', title: 'ვახშამი აპარტამენტში', desc: 'მომზადებული მაღალკალორიული სადილი.', price: '0 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Akácfa+utca+57' }
    ]
  },
  {
    day: '4 ივნისი - ქალაქის პარკი და ბუნება',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80',
    activities: [
      { time: '10:00', title: 'ანდრაშის გამზირი (უფასო)', desc: 'ფეხით სეირნობა ოპერის თეატრიდან მოედნამდე.', price: '0 ₾', icon: <Navigation className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Andrássy+út' },
      { time: '11:30', title: 'გმირთა მოედანი (უფასო)', desc: 'მონუმენტური ქანდაკებები.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Heroes+Square+Budapest' },
      { time: '12:30', title: 'City Park & Vajdahunyad (ეზო უფასოა)', desc: 'ციხესიმაგრის ეზოში შესვლა და ტბის გარშემო სეირნობა.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Vajdahunyad+Castle' },
      { time: '14:00', title: 'ანონიმუსის ქანდაკება (უფასო)', desc: 'პარკში მდებარე ცნობილი იდუმალი ქანდაკება.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Anonymous+Statue+Budapest' },
      { time: '15:30', title: 'Kopaszi Dam (Kopaszi-gát) (უფასო)', desc: 'მშვენიერი დასასვენებელი პარკი დუნაის სანაპიროზე.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Kopaszi-gát' },
      { time: '19:00', title: 'სადილი Bamba Marha Burger Bar', desc: 'ძროხის ხორცის ბურგერები.', price: '45 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Bamba+Marha+Burger+Bar' }
    ]
  },
  {
    day: '5 ივნისი - ფარული ადგილები და ხიდები',
    image: 'https://images.unsplash.com/photo-1596883656910-449e7f7b6b19?w=1200&q=80',
    activities: [
      { time: '10:00', title: 'Batthyány tér (უფასო)', desc: 'საუკეთესო ხედი პარლამენტზე დუნაის მეორე მხრიდან.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Batthyány+tér' },
      { time: '11:30', title: 'მარგიტის ხიდზე გასეირნება (უფასო)', desc: 'უნიკალური Y-ფორმის ხიდი.', price: '0 ₾', icon: <Navigation className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Margaret+Bridge' },
      { time: '13:00', title: 'Bálna Budapest (უფასო)', desc: 'ვეშაპის ფორმის უნიკალური შენობა, შიგნით და გარეთ სეირნობა.', price: '0 ₾', icon: <Building className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Bálna+Budapest' },
      { time: '15:00', title: 'თავისუფლების ხიდი (უფასო)', desc: 'Szabadság híd. მწვანე ისტორიული ხიდი ფეხით გადასასვლელად.', price: '0 ₾', icon: <Activity className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Liberty+Bridge+Budapest' },
      { time: '17:00', title: 'საღამო აპარტამენტში', desc: 'დარჩენილი პროდუქტების მომზადება.', price: '0 ₾', icon: <Utensils className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Akácfa+utca+57' },
      { time: '19:00', title: 'დუნაის პრომენადა მზის ჩასვლისას (უფასო)', desc: 'გასეირნება პეშტის მხარეს საღამოს შუქზე.', price: '0 ₾', icon: <Camera className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Danube+Promenade' }
    ]
  },
  {
    day: '6 ივნისი - გამგზავრება',
    image: 'https://images.unsplash.com/photo-1570793005886-c43fb38f5f19?w=1200&q=80',
    activities: [
      { time: '10:00', title: 'Check-out (Akácfa utca 57)', desc: 'ბინის დატოვება. ბარგის შენახვა ლოკერებში.', price: '15 ₾', icon: <Clock className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Wesselényi+utca+30' },
      { time: '11:30', title: 'ეროვნული მუზეუმის ბაღი (უფასო)', desc: 'Múzeumkert - ლამაზი ბაღი ცენტრში დროის გასაყვანად.', price: '0 ₾', icon: <TreePine className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Múzeumkert+Budapest' },
      { time: '13:30', title: 'ებრაული კვარტალის ბოლო სეირნობა (უფასო)', desc: 'სუვენირების დათვალიერება გამგზავრებამდე.', price: '0 ₾', icon: <Navigation className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Budapest+Jewish+Quarter' },
      { time: '19:30', title: 'ტრანსფერი აეროპორტში', desc: 'Astoria M-დან 100E ავტობუსით.', price: '16 ₾', icon: <TrainFront className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Astoria+M+Budapest' },
      { time: '22:50', title: 'ფრენა ბუდაპეშტიდან', desc: 'Wizz Air (BUD - KUT).', price: '0 ₾', icon: <Plane className="w-5 h-5 text-indigo-600" />, link: 'https://www.google.com/maps/search/?api=1&query=Budapest+Airport+Terminal+2' }
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'guide'>('itinerary');
  const [activeDay, setActiveDay] = useState(0);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans pb-12 selection:bg-indigo-200">
      <header className="bg-neutral-900 text-white p-8 shadow-xl">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-3 tracking-tight">ბუდაპეშტი - სრული გეგმა</h1>
          <p className="text-neutral-400 flex items-center gap-2 font-medium">
            <Clock className="w-5 h-5" /> 31 მაისი - 6 ივნისი | Akácfa utca 57
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto mt-8 px-4">
        
        <div className="flex gap-4 mb-8 bg-neutral-200 p-1.5 rounded-xl max-w-sm mx-auto">
          <button
            onClick={() => setActiveTab('itinerary')}
            className={`flex-1 py-2.5 rounded-lg font-bold text-sm transition-all ${
              activeTab === 'itinerary' ? 'bg-white text-indigo-700 shadow-sm' : 'text-neutral-500 hover:text-neutral-800'
            }`}
          >
            📍 მარშრუტი
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`flex-1 py-2.5 rounded-lg font-bold text-sm transition-all ${
              activeTab === 'guide' ? 'bg-white text-indigo-700 shadow-sm' : 'text-neutral-500 hover:text-neutral-800'
            }`}
          >
            💡 პრაქტიკული გზამკვლევი
          </button>
        </div>

        {activeTab === 'itinerary' && (
          <>
            <section className="mb-12 bg-white rounded-2xl shadow-sm p-6 border border-neutral-200">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3 border-b pb-4 text-neutral-800">
                <Sun className="w-6 h-6 text-yellow-500" /> ამინდის პროგნოზი
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
                {weatherForecast.map((w, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-center p-4 bg-neutral-50 rounded-xl border border-neutral-100 transition hover:shadow-md">
                    <span className="text-sm font-bold text-neutral-600 mb-2">{w.date}</span>
                    {w.icon}
                    <span className="font-extrabold mt-3 text-neutral-800">{w.temp}</span>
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
                    className={`px-6 py-5 whitespace-nowrap font-bold transition-all text-sm ${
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
                <div className="relative h-72 w-full bg-neutral-800 overflow-hidden">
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
                    <h3 className="text-2xl sm:text-3xl font-bold text-white p-8 drop-shadow-lg">{itinerary[activeDay].day}</h3>
                  </div>
                </div>

                <div className="p-8">
                  <div className="space-y-8">
                    {itinerary[activeDay].activities.map((activity, idx) => (
                      <div key={idx} className="flex gap-6">
                        <div className="w-16 flex-shrink-0 text-right font-black text-indigo-600 mt-1 text-lg">
                          {activity.time}
                        </div>
                        <div className="relative pb-8 w-full">
                          {idx !== itinerary[activeDay].activities.length - 1 && (
                            <div className="absolute left-7 top-10 bottom-0 w-0.5 bg-neutral-200"></div>
                          )}
                          <div className="bg-neutral-50 rounded-xl p-5 ml-10 flex items-start justify-between border border-neutral-200 hover:border-indigo-300 hover:shadow-lg transition-all group">
                            <div className="pr-4 w-full">
                              <h4 className="font-bold text-xl mb-2 text-neutral-900 group-hover:text-indigo-700 transition-colors">{activity.title}</h4>
                              <p className="text-neutral-600 text-sm mb-4 leading-relaxed font-medium">{activity.desc}</p>
                              
                              <div className="flex flex-wrap items-center gap-3 mt-4">
                                <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg ${activity.price === '0 ₾' ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-100 text-indigo-800'}`}>
                                  <Wallet className="w-3.5 h-3.5" /> {activity.price === '0 ₾' ? 'უფასო' : activity.price}
                                </span>
                                
                                {activity.link && (
                                  <a 
                                    href={activity.link} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-neutral-800 hover:bg-black px-4 py-1.5 rounded-lg transition-colors ml-auto"
                                  >
                                    <MapPin className="w-3.5 h-3.5" /> რუკაზე გახსნა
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
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex items-center gap-4 mb-6 border-b pb-4">
                <div className="bg-indigo-100 p-3 rounded-xl text-indigo-700">
                  <Ticket className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">საზოგადოებრივი ტრანსპორტი (BKK)</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-lg mb-3 text-neutral-800 flex items-center gap-2"><Smartphone className="w-5 h-5 text-indigo-500" /> აპლიკაცია & აბონემენტი</h3>
                  <ul className="space-y-3 text-neutral-600 font-medium">
                    <li><strong className="text-neutral-900">აპლიკაცია:</strong> გადმოწერე <b>BudapestGO</b>. ყველა ბილეთი და მარშრუტი აქაა.</li>
                    <li><strong className="text-neutral-900">ყველაზე მომგებიანი:</strong> აპლიკაციაში იყიდე <b>15-day Budapest-pass</b> (6300 HUF / ~47 ₾). ეს მოიცავს ულიმიტო მგზავრობას ტრამვაიზე, ავტობუსსა და მეტროზე შენი მოგზაურობის სრული პერიოდის განმავლობაში.</li>
                    <li><strong className="text-neutral-900">გამონაკლისი:</strong> აბონემენტი არ მოიცავს 100E აეროპორტის ავტობუსს. მისთვის ავტობუსშივე, ბარათის დადებით იხდი (2200 HUF).</li>
                  </ul>
                </div>
                <div className="bg-neutral-50 p-5 rounded-xl border border-neutral-100">
                  <h3 className="font-bold text-lg mb-3 text-neutral-800 flex items-center gap-2"><Info className="w-5 h-5 text-indigo-500" /> ვალიდაციის მკაცრი წესი</h3>
                  <p className="text-sm text-neutral-600 mb-3 font-medium">მხოლოდ ბილეთის ყიდვა არ კმარა! ჯარიმა 12,000 HUF-ია. ყოველთვის დაავალიდირე მგზავრობა:</p>
                  <ul className="text-sm space-y-2 text-neutral-700 font-medium list-disc pl-4">
                    <li><b>ავტობუსი/ტრამვაი:</b> კართან აკრულია მრგვალი QR კოდი. ხსნი BudapestGO აპს, ასკანერებ კოდს და ეკრანზე გამოსულ ანიმაციას აჩვენებ მძღოლს.</li>
                    <li><b>მეტრო:</b> ესკალატორებთან დგანან კონტროლიორები. აპში ირჩევ "Metro stations", უთითებ შენს სადგურს და ანიმაციას აჩვენებ კონტროლიორს.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex items-center gap-4 mb-6 border-b pb-4">
                <div className="bg-indigo-100 p-3 rounded-xl text-indigo-700">
                  <Bike className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">ველოსიპედის ქირაობა</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-100">
                  <h3 className="font-bold text-lg mb-3 text-emerald-900">ქალაქში მოკლე გადაადგილებისთვის (MOL Bubi)</h3>
                  <p className="text-sm text-emerald-800 mb-3 font-medium">იდეალურია მცირე მანძილებისთვის ქალაქის შიგნით (მძიმე ველოსიპედები 3 სიჩქარით).</p>
                  <ul className="text-sm space-y-2 text-emerald-800 font-medium">
                    <li>1. გადმოწერე <b>MOL Bubi</b> აპლიკაცია და დაამატე ბარათი.</li>
                    <li>2. იყიდე <b>Monthly Pass</b> (სულ რაღაც 1000 HUF / ~8 ₾).</li>
                    <li>3. ამ აბონემენტით, ნებისმიერი მგზავრობის <b>პირველი 30 წუთი უფასოა</b>. გაჩერებებზე დატოვებ, ახალს აიღებ და დრო ნულდება.</li>
                    <li>4. ველოსიპედის ასაღებად ასკანერებ უკანა ბორბალზე არსებულ QR-ს, დასრულებისას კი ხელით კეტავ საკეტს.</li>
                  </ul>
                </div>
                <div className="bg-indigo-50 p-5 rounded-xl border border-indigo-100">
                  <h3 className="font-bold text-lg mb-3 text-indigo-900">40 კმ-იანი სპორტული ტურისთვის (2 ივნისი)</h3>
                  <p className="text-sm text-indigo-800 mb-3 font-medium">MOL Bubi-თ 40 კმ-ის გავლა ფიზიკურად რთულია. დაგჭირდება Trekking ან Cross ტიპის ველოსიპედი.</p>
                  <ul className="text-sm space-y-2 text-indigo-800 font-medium">
                    <li><b>ლოკაციები:</b> შენს ბინასთან ახლოსაა <i>Zedbikes</i> და <i>Yellow Zebra Bikes</i>.</li>
                    <li><b>ფასი:</b> 1 სრული დღით ქირაობა ჯდება დაახლოებით 6000-8000 HUF (~45-60 ₾).</li>
                    <li><b>საჭიროა:</b> თან იქონიე პასპორტი ან პირადობა და ბარათი მცირე დეპოზიტისთვის.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex items-center gap-4 mb-6 border-b pb-4">
                <div className="bg-indigo-100 p-3 rounded-xl text-indigo-700">
                  <Car className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">ტაქსის აპლიკაცია</h2>
              </div>
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-3 text-neutral-800">გამოიყენე მხოლოდ Bolt</h3>
                  <p className="text-neutral-600 font-medium mb-4">ბუდაპეშტში ტაქსის ტარიფი ფიქსირებულია და ყველა კომპანია ერთ ფასში მუშაობს (საბაზისო ~1100 HUF + 440 HUF/კმ). დაამატე ბარათი პირდაპირ აპლიკაციაში.</p>
                  <div className="flex items-start gap-3 bg-red-50 p-4 rounded-xl border border-red-100">
                    <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-bold text-red-900">არასოდეს გააჩერო ტაქსი ქუჩაში! ფიზიკურად გაჩერებული ყვითელი ტაქსები, განსაკუთრებით მე-7 უბანში და ტურისტულ ზონებში, ითხოვენ ასტრონომიულ თანხებს. ყოველთვის გამოიძახე აპლიკაციით.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex items-center gap-4 mb-6 border-b pb-4">
                <div className="bg-indigo-100 p-3 rounded-xl text-indigo-700">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">გადახდები და ვალუტა</h2>
              </div>
              <p className="text-neutral-600 font-medium mb-4">უნგრეთის ოფიციალური ვალუტა არის ფორინტი (HUF). 1000 HUF დაახლოებით 7.5 ლარია.</p>
              <ul className="space-y-3 text-neutral-600 font-medium list-disc pl-5">
                <li>თითქმის 99% ადგილებში (ბაზრის, აფთიაქის და ტრანსპორტის ჩათვლით) მუშაობს <b>Apple Pay / Google Pay</b>. ნაღდი ფულის ტარება პრაქტიკულად არ დაგჭირდება.</li>
                <li>მოერიდე აეროპორტისა და ქუჩის ბანკომატებს (განსაკუთრებით ლურჯი-ყვითელი <b>Euronet</b> აპარატებს), რადგან ძალიან ცუდი კურსი აქვთ და მაღალ საკომისიოს გაჭრიან.</li>
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}