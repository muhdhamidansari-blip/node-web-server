// Import path module to handle file paths
import path from 'path';

// Routing function that returns the path to the requested file
export default function(route) {
    switch (route) {
        case '/':
        case '/home':
            return path.join('pages', 'home.html'); // Serve Home page
        case '/about':
            return path.join('pages', 'about.html'); // Serve About page
        case '/contact':
            return path.join('pages', 'contact.html'); // Serve Contact page
        case '/style.css':
            return path.join('public', 'style.css'); // Serve CSS file
                default:
                    return null;
            }
        }