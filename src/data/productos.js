import gas5kg from '../assets/img/gas5kg.png';
import gas11kg from '../assets/img/gas11kg.png';
import gas15kg from '../assets/img/gas15kg.png';
import gas45kg from '../assets/img/gas45kg.png';
import regulador from '../assets/img/regulador.png';
import manguera from '../assets/img/manguera.png';

const productos = [
  { id: 1, nombre: 'Cilindro 5kg', precio: 15000, categoria: 'Cilindro', peso: '5 kg', imagen: gas5kg, descripcion: 'Ideal para cocinas pequeñas, calentones portátiles y acampadas.' },
  { id: 2, nombre: 'Cilindro 11kg', precio: 28000, categoria: 'Cilindro', peso: '11 kg', imagen: gas11kg, descripcion: 'Perfecto para hogares, estufas y calefactores de uso diario.' },
  { id: 3, nombre: 'Cilindro 15kg', precio: 35000, categoria: 'Cilindro', peso: '15 kg', imagen: gas15kg, descripcion: 'Para alto consumo, restaurantes, panaderías y calefacción central.' },
  { id: 4, nombre: 'Cilindro Industrial', precio: 85000, categoria: 'Cilindro', peso: '45 kg', imagen: gas45kg, descripcion: 'Para grandes consumos, industrias, calderas y procesos productivos.' },
  { id: 5, nombre: 'Regulador de Presión', precio: 8500, categoria: 'Accesorio', peso: 'Regulador', imagen: regulador, descripcion: 'Controla la salida de gas de manera segura y eficiente.' },
  { id: 6, nombre: 'Manguera de Gas', precio: 6000, categoria: 'Accesorio', peso: 'Manguera', imagen: manguera, descripcion: 'Manguera flexible y resistente para instalaciones seguras.' },
];

export default productos;
