const HOODIE_BLACK = 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80';
const HOODIE_WHITE = 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80';
const TSHIRT_BLACK = 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80';
const TSHIRT_WHITE = 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80';
const TOP_BLACK = 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?auto=format&fit=crop&w=800&q=80';
const TOP_WHITE = 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?auto=format&fit=crop&w=800&q=80';
const TOP_PINK = 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?auto=format&fit=crop&w=800&q=80';
const LEGGINGS_BLACK = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80';
const LEGGINGS_WHITE = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80';
const LEGGINGS_PINK = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80';
const BOTTLE_BLACK = 'https://images.unsplash.com/photo-1602143407151-011141950038?auto=format&fit=crop&w=800&q=80';
const BOTTLE_WHITE = 'https://images.unsplash.com/photo-1602143407151-011141950038?auto=format&fit=crop&w=800&q=80';
const GYMSACK_BLACK = 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80';
const GYMSACK_WHITE = 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80';

const shopData = [
    {
        id: 1,
        name: 'Hoodie',
        price: '₹2,499',
        colors: ['black', 'white'],
        checkImg: {
            black: true,
            white: false
        },
        linkImg: {
            black: HOODIE_BLACK,
            white: HOODIE_WHITE
        }
    },

    {
        id: 2,
        name: 'Tshirt',
        price: '₹899',
        colors: ['black', 'white'],
        checkImg: {
            black: false,
            white: true
        },
        linkImg: {
            black: TSHIRT_BLACK,
            white: TSHIRT_WHITE
        }
    },

    {
        id: 3,
        name: 'Sports bra',
        price: '₹699',
        colors: ['black', 'white', 'pink'],
        checkImg: {
            black: false,
            white: true,
            pink: false
        },
        linkImg: {
            black: TOP_BLACK,
            white: TOP_WHITE,
            pink: TOP_PINK
        }
    },

    {
        id: 4,
        name: 'Leggings',
        price: '₹799',
        colors: ['black', 'white', 'pink'],
        checkImg: {
            black: false,
            white: true,
            pink: false
        },
        linkImg: {
            black: LEGGINGS_BLACK,
            white: LEGGINGS_WHITE,
            pink: LEGGINGS_PINK
        }
    },

    {
        id: 5,
        name: 'Bottle',
        price: '₹499',
        colors: ['black', 'white'],
        checkImg: {
            black: true,
            white: false
        },
        linkImg: {
            black: BOTTLE_BLACK,
            white: BOTTLE_WHITE
        }
    },

    {
        id: 6,
        name: 'Gymsack',
        price: '₹399',
        colors: ['black', 'white'],
        checkImg: {
            black: true,
            white: false
        },
        linkImg: {
            black: GYMSACK_BLACK,
            white: GYMSACK_WHITE
        }
    }
]

export default shopData;
