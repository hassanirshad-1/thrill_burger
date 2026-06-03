export const LOCATIONS = [
  {
    id: 'montrose',
    name: 'Montrose (Flagship)',
    address: '3607 S Shepherd Dr',
    city: 'Houston',
    state: 'TX',
    zip: '77098',
    phone: '(713) 555-0101',
    hours: {
      monday: { open: '11:00 AM', close: '9:00 PM' },
      tuesday: { open: '11:00 AM', close: '9:00 PM' },
      wednesday: { open: '11:00 AM', close: '9:00 PM' },
      thursday: { open: '11:00 AM', close: '9:00 PM' },
      friday: { open: '11:00 AM', close: '12:00 AM' },
      saturday: { open: '11:00 AM', close: '12:00 AM' },
      sunday: { open: '11:00 AM', close: '12:00 AM' },
    },
    coordinates: {
      latitude: 29.7357,
      longitude: -95.4224,
    },
    features: ['Drive-thru', 'Dine-in', 'Takeout', 'Parking'],
    isFlagship: true,
    image: null,
    description: 'Our flagship location in the heart of Montrose. This is where it all started — featuring a drive-thru window and a vibrant dining room celebrating Houston hip-hop culture.',
  },
  {
    id: 'spring',
    name: 'Spring',
    address: '6810 Louetta Rd',
    city: 'Spring',
    state: 'TX',
    zip: '77379',
    phone: '(713) 555-0102',
    hours: {
      monday: { open: '11:00 AM', close: '9:00 PM' },
      tuesday: { open: '11:00 AM', close: '9:00 PM' },
      wednesday: { open: '11:00 AM', close: '9:00 PM' },
      thursday: { open: '11:00 AM', close: '9:00 PM' },
      friday: { open: '11:00 AM', close: '12:00 AM' },
      saturday: { open: '11:00 AM', close: '12:00 AM' },
      sunday: { open: '11:00 AM', close: '12:00 AM' },
    },
    coordinates: {
      latitude: 30.0485,
      longitude: -95.5165,
    },
    features: ['Dine-in', 'Takeout', 'Parking'],
    isFlagship: false,
    image: null,
    description: 'Our Spring location brings the Trill experience to North Houston. Same award-winning burgers, same legendary vibes.',
  },
  {
    id: 'missouri-city',
    name: 'Missouri City',
    address: '20220 Fort Bend Pkwy',
    city: 'Missouri City',
    state: 'TX',
    zip: '77489',
    phone: '(713) 555-0103',
    hours: {
      monday: { open: '11:00 AM', close: '9:00 PM' },
      tuesday: { open: '11:00 AM', close: '9:00 PM' },
      wednesday: { open: '11:00 AM', close: '9:00 PM' },
      thursday: { open: '11:00 AM', close: '9:00 PM' },
      friday: { open: '11:00 AM', close: '12:00 AM' },
      saturday: { open: '11:00 AM', close: '12:00 AM' },
      sunday: { open: '11:00 AM', close: '12:00 AM' },
    },
    coordinates: {
      latitude: 29.5659,
      longitude: -95.5600,
    },
    features: ['Dine-in', 'Takeout', 'Parking'],
    isFlagship: false,
    image: null,
    description: 'Serving Southwest Houston from our Missouri City location. Come for the burgers, stay for the vibes.',
  },
];

export function getLocationStatus(location) {
  const now = new Date();
  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayName = dayNames[now.getDay()];
  const todayHours = location.hours[dayName];

  const parseTime = (timeStr) => {
    const [time, modifier] = timeStr.split(' ');
    let [hours, minutes] = time.split(':');
    hours = parseInt(hours);
    minutes = parseInt(minutes);
    if (modifier === 'PM' && hours !== 12) hours += 12;
    if (modifier === 'AM' && hours === 12) hours = 0;
    return hours * 60 + minutes;
  };

  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = parseTime(todayHours.open);
  const closeMinutes = parseTime(todayHours.close);

  return {
    isOpen: currentMinutes >= openMinutes && currentMinutes < closeMinutes,
    hours: todayHours,
    dayName: dayNames[now.getDay()],
  };
}
