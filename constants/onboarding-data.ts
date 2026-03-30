import { Image } from 'react-native';
import { createElement } from 'react';

export default [
  {
    backgroundColor: '#fff',
    image: createElement(Image, {
      source: require('../assets/images/womens_clothing.png'),
    }),
    title: 'Welcome',
    subtitle: 'Best app experience',
  },
  {
    backgroundColor: '#fdeb93',
    image: createElement(Image, {
      source: require('../assets/images/mens_clothing.png'),
    }),
    title: 'Fast',
    subtitle: 'Super fast performance',
  },
  {
    backgroundColor: '#fdeb93',
    image: createElement(Image, {
      source: require('../assets/images/jewlery.png'),
    }),
    title: 'Fast',
    subtitle: 'Super fast performance',
  },
  {
    backgroundColor: '#fdeb93',
    image: createElement(Image, {
      source: require('../assets/images/Eleectronics_new-removebg-preview.png'),
    }),
    title: 'Fast',
    subtitle: 'Super fast performance',
  },
];