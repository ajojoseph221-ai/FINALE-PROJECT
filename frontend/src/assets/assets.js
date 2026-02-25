import logo from './logo.png'
import profile_icon from './profile_icon.png'
import search_icon from './search_icon.png'
import cart_icon from './cart_icon.png'
import menu_icon from './menu_icon.png'
import dropdown_icon from './dropdown_icon.png'
import hero from './hero.jpg'
import p_img1 from './products/p_img1.jpg'
import p_img2_1 from './products/p_img2_1.jpg'
import p_img2_2 from './products/p_img2_2.jpg'
//import p_img2_3 from './products/p_img2_3.jpg'
import p_img2_4 from './products/p_img2_4.jpg'
import p_img2_5 from './products/p_img2_5.jpg'
import exchange_icon from './exchange_icon.png'
import quality_icon from './quality_icon.png'
import support_icon from './support_icon.png'
import close_icon from './close_icon.png'
import star_icon from './star_icon.png'
import star_dull_icon from './star_dull_icon.png'
import heroabout from './heroabout.png'
import herocontact from './herocontact.png'

export const assets = {
    logo,
    profile_icon,
    search_icon,
    cart_icon,
    menu_icon,
    dropdown_icon,
    hero,
    p_img1,
    p_img2_1,
    p_img2_2,
    //p_img2_3,
    p_img2_4,
    p_img2_5,
    exchange_icon,
    quality_icon,
    support_icon,
    close_icon,
    star_icon,
    star_dull_icon,
    heroabout,
    herocontact
}

export const products = [{
    // to be added later
    _id: 'aaaa',
    name: 'C++ Essentials For Dummies',
    price: 25,
    author: ' John Paul Mueller',
    description: 'C++ Essentials For Dummies is your useful reference to the key concepts of C++, the popular general-purpose language utilized everywhere from building games to writing parts of operating systems. With minimal review and background material—and absolutely no fluff—this book gets straight to the essential topics you need to know to ramp up, brush up, or level up.',
    image: [p_img1],
    category: 'Programming ',
    condition: 'New',
    date: 141634345448,
    bestseller: true
},
{
    _id: 'aaaa1',
    name: 'Fundamentals of Anatomy and Physiology',
    price: 35,
    author: '  Ian Peate',
    description: 'The third edition of Fundamentals of Anatomy and Physiology is a concise yet comprehensive introduction to the structure and function of the human body. Written with the needs of nursing and healthcare students in mind, this bestselling textbook incorporates clinical examples and scenarios throughout to illustrate how the topics covered are applied in practice.',
    image: [p_img2_1, p_img2_2, p_img2_4, p_img2_5],
    category: 'Medical ',
    condition: 'Good',
    date: 141634345448,
    bestseller: true
},
//new products to be added below
{
    _id: 'aaaa2',
    name: 'Introduction to Human Biology',
    price: 28,
    author: ' Michael Johnson',
    description: 'Covers essential biological concepts with clear explanations and clinical relevance.',
    image: [p_img1],
    category: 'Medical ',
    condition: 'Fair',
    date: 141634345002,
    bestseller: false
},
{
    _id: 'aaaa3',
    name: 'Clinical Anatomy Made Easy',
    price: 40,
    author: ' Sarah Collins',
    description: 'A practical anatomy book designed for nursing and allied health students.',
    image: [p_img1],
    category: 'Medical ',
    condition: 'New',
    date: 141634345003,
    bestseller: true
},
{
    _id: 'aaaa4',
    name: 'Physiology Essentials',
    price: 32,
    author: ' David Brown',
    description: 'Explains physiological processes using diagrams and real-world examples.',
    image: [p_img1],
    category: 'Medical ',
    condition: 'New',
    date: 141634345004,
    bestseller: false
},
{
    _id: 'aaaa5',
    name: 'Anatomy for Beginners',
    price: 22,
    author: ' Laura Smith',
    description: 'A beginner-friendly overview of human anatomy and body systems.',
    image: [p_img1],
    category: 'Medical ',
    condition: 'New',
    date: 141634345005,
    bestseller: false
},
{
    _id: 'aaaa6',
    name: 'Advanced Human Physiology',
    price: 45,
    author: ' Robert King',
    description: 'In-depth exploration of physiological mechanisms and regulation.',
    image: [p_img1],
    category: 'Medical ',
    condition: 'Good',
    bestseller: true
},
{
    _id: 'aaaa7',
    name: 'Nursing Anatomy Handbook',
    price: 30,
    author: ' Emily Turner',
    description: 'A concise reference handbook tailored for nursing students.',
    image: [p_img1],
    category: 'Medical ',
    condition: 'Good',
    date: 141634345007,
    bestseller: false
},
{
    _id: 'aaaa8',
    name: 'Human Body Systems',
    price: 27,
    author: ' James Wilson',
    description: 'Describes all major body systems with simple illustrations.',
    image: [p_img1],
    category: 'Medical ',
    condition: 'Good',
    date: 141634345008,
    bestseller: false
},
{
    _id: 'aaaa9',
    name: 'Applied Anatomy and Physiology',
    price: 38,
    author: ' Helen Moore',
    description: 'Focuses on applying anatomical knowledge to clinical practice.',
    image: [p_img1],
    category: 'Medical ',
    condition: 'Good',
    date: 141634345009,
    bestseller: true
},
{
    _id: 'aaaa10',
    name: 'Essentials of Medical Anatomy',
    price: 34,
    author: ' Steven White',
    description: 'Essential anatomical concepts for medical and healthcare courses.',
    image: [p_img1],
    category: 'Medical ',
    condition: 'Fair',
    date: 141634345010,
    bestseller: false
}
]