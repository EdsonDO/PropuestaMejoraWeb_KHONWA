export interface HotelRoom {
  id: string;
  name: string;
  price: number;
  image: string;
  desc: string;
  amenities: string[];
}

export const hotelRooms: HotelRoom[] = [
  {
    id: "standard",
    name: "Habitación Ejecutiva Standard",
    price: 90.00,
    image: "/assets/hotel_images/HAB_PERSONAL.png",
    desc: "Perfecta para viajeros individuales o viajes de negocios. Espacio optimizado con máxima comodidad y tecnología RFID de vanguardia.",
    amenities: ["Cama de 1.5 Plazas", "Tablet de Servicio", "Wifi Gratis", "Smart TV OLED", "Aire Acondicionado"]
  },
  {
    id: "double",
    name: "Habitación Doble Superior",
    price: 140.00,
    image: "/assets/hotel_images/HAB_DOBLE.png",
    desc: "Habitación amplia y moderna equipada con dos camas de plaza y media. Excelente distribución, ideal para compartir.",
    amenities: ["2 Camas de 1.5 Plazas", "Tablet de Servicio", "Frigobar Completo", "Wifi Gratis", "TV OLED 4K"]
  },
  {
    id: "suite",
    name: "Suite Premium Khon Wa",
    price: 200.00,
    image: "/assets/hotel_images/HABITACION_MATRIMONIAL.png",
    desc: "La máxima experiencia de lujo en el hotel. Cama King Size, aire acondicionado inteligente, barra de sonido premium y acabados de lujo.",
    amenities: ["Cama King Size", "Tablet de Servicio", "Frigobar Deluxe", "Equipo de Sonido Premium", "TV OLED 65\"", "Aire Acondicionado"]
  }
];
