/*
    Name: K'Yanna Washington
    Date: March 29, 2026
    Assignment: React Image Component (Outer Banks)

    Purpose:
    This file builds the main page of the React application.
    It imports one reusable image component and displays six images
    from the show Outer Banks in a clean, organized layout.

    Input:
    - Local image files stored in the src folder
    - Props passed into the reusable Image component

    Output:
    - A styled webpage showing six images and captions
*/

import './App.css'; // Imports the CSS file used to style the webpage
import Image from './MyImage'; // Imports the reusable Image component from MyImage.jsx

// Import statements below store the local image file paths in variables
import outerBanksLogo from './outerbankslogo.jpg'; // Stores the Outer Banks logo image
import johnB from './johnb.jpg'; // Stores the John B image
import sarah from './sarah.jpg'; // Stores the Sarah Cameron image
import jj from './jj.jpg'; // Stores the JJ Maybank image
import pope from './pope.jpg'; // Stores the Pope Heyward image
import cleo from './cleo.jpg'; // Stores the Cleo image

function App() { // Main App function component that controls the content shown on the page
    /*
        Function Purpose:
        - Displays the page heading, description, and image cards

        Input:
        - Uses imported image variables
        - Passes source, width, and altText props to the Image component

        Output:
        - Returns JSX that displays the full webpage in the browser
    */

    return ( // Begins the JSX output returned by the App function
        <div className="app-container"> {/* Main container for the full page layout */}
            <h1>Outer Banks Characters</h1> {/* Displays the main page title */}

            <p className="intro-text">
                This page shows Outer Banks images using one reusable React Image component.
            </p> {/* Displays a short description of the page */}

            <div className="image-grid"> {/* Container that holds all image cards in a flexible grid */}

                <div className="card"> {/* First image card */}
                    <Image source={outerBanksLogo} width="220" altText="Outer Banks Logo" /> {/* Reusable component call with props */}
                    <p>Outer Banks Logo</p> {/* Caption shown under the image */}
                </div>

                <div className="card"> {/* Second image card */}
                    <Image source={johnB} width="220" altText="John B" /> {/* Reusable component call with props */}
                    <p>John B</p> {/* Caption shown under the image */}
                </div>

                <div className="card"> {/* Third image card */}
                    <Image source={sarah} width="220" altText="Sarah Cameron" /> {/* Reusable component call with props */}
                    <p>Sarah Cameron</p> {/* Caption shown under the image */}
                </div>

                <div className="card"> {/* Fourth image card */}
                    <Image source={jj} width="220" altText="JJ Maybank" /> {/* Reusable component call with props */}
                    <p>JJ Maybank</p> {/* Caption shown under the image */}
                </div>

                <div className="card"> {/* Fifth image card */}
                    <Image source={pope} width="220" altText="Pope Heyward" /> {/* Reusable component call with props */}
                    <p>Pope Heyward</p> {/* Caption shown under the image */}
                </div>

                <div className="card"> {/* Sixth image card */}
                    <Image source={cleo} width="220" altText="Cleo" /> {/* Reusable component call with props */}
                    <p>Cleo</p> {/* Caption shown under the image */}
                </div>

            </div> {/* Ends the image grid container */}
        </div> // Ends the main app container
    ); // Ends the returned JSX output
} // Ends the App function

export default App; // Exports the App component so it can be used by React