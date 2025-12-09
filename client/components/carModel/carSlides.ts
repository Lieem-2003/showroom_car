import Lambo3D from "../3D car/Lambo3D";
import Ferari3D from "../3D car/ferari";
import Bugatti3D from "../3D car/bugatti";
import Mclaren3D from "../3D car/mclaren";
import Poscher3D from "../3D car/poscher";

export const carSlides = [
  {
    name: "Lamborghini Huracán",
    Model: Lambo3D,
    scale: 1.3,
    specs: {
      horsepower: "610 HP",
      topSpeed: "325 km/h",
      engine: "V10 5.2L",
      year: 2023
    }
  },
  {
    name: "Ferrari SF90",
    Model: Ferari3D,
    scale: 1.2,
    specs: {
      horsepower: "986 HP",
      topSpeed: "340 km/h",
      engine: "Hybrid V8",
      year: 2022
    }
  },
  {
    name: "Bugatti Chiron",
    Model: Bugatti3D,
    scale: 1.0,
    specs: {
      horsepower: "1500 HP",
      topSpeed: "420 km/h",
      engine: "W16 Quad-Turbo",
      year: 2021
    }
  },
  {
    name: "McLaren P1",
    Model: Mclaren3D,
    scale: 1.25,
    specs: {
      horsepower: "903 HP",
      topSpeed: "350 km/h",
      engine: "Hybrid V8",
      year: 2020
    }
  },
  {
    name: "Porsche 918",
    Model: Poscher3D,
    scale: 1.4,
    specs: {
      horsepower: "875 HP",
      topSpeed: "345 km/h",
      engine: "Hybrid V8",
      year: 2019
    }
  },
];
