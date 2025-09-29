const plugin = require('tailwindcss/plugin')

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./components/**/*.{vue,tsx}', './layouts/**/*.{vue,tsx}', './views/**/*.{vue,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--dx-primary-color)',
        mgray: 'var(--dx-gray-color)',
        mred: 'var(--dx-red-color)',
        myellow: 'var(--dx-yellow-color)',
        morange: 'var(--dx-orange-color)',
        mgreen: 'var(--dx-green-color)',
        title: 'var(--dx-title-color)',
        base1: 'var(--dx-base1-color)',
        base2: 'var(--dx-base2-color)',
        base3: 'var(--dx-base3-color)',
        base4: 'var(--dx-base4-color)',
        base5: 'var(--dx-base5-color)',
        base6: 'var(--dx-base6-color)',
        base7: 'var(--dx-base7-color)',
        base8: 'var(--dx-base8-color)',
        base9: 'var(--dx-base9-color)',
        base10: 'var(--dx-base10-color)',
        base11: 'var(--dx-base11-color)',
        base12: 'var(--dx-base12-color)',
        base13: 'var(--dx-base13-color)',
        base14: 'var(--dx-base14-color)',
        dxblue: 'var(--dx-blue-color)',
        cbg: 'var(--dx-container-bg)',
      },
      spacing: {
        0.5: '4px',
        0.75: '7.5px',
        1: '10px',
        1.5: '0.32rem',
        2: '14px',
        2.1: '15px',
        2.2: '16px',
        2.5: '20px',
        3: '24px',
        3.5: '30px',
        4.5: '40px',
        5: '47px',
      },
      borderRadius: {
        none: '0',
        sm: '4px',
        DEFAULT: '8px',
      },
      backgroundImage: {
        'blue-fade': 'linear-gradient(to bottom, #36f, #4e3af9 200%)',
      }
    },
    fontSize: {
      'tiny': '10px',
      'mini': '11px',
      'sm': '12px',
      'base': '13px',
      'normal': '14px',
      'default': '15px',
      'xl': '0.42rem',
      '2xl': '0.48rem',
      '3xl': '0.54rem',
      '4xl': '0.61rem',
      '5xl': '1rem',
    },
  },
  plugins: [
    plugin(({ addComponents }) => {
      addComponents({
        '.flex-center': {
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        },
        '.flex-col-center': {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        },
        '.translate-50': {
          transform: ' translate(-50%, -50%)',
        },
        '.fit-content': {
          width: 'fit-content',
        },

      })
    }),

    require('@tailwindcss/aspect-ratio'),
  ],
}
