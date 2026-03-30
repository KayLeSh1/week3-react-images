/*
    Name: K'Yanna Washington
    Date: March 29, 2026
    Assignment: React Image Component (Outer Banks)

    Purpose:
    This file contains one reusable Image component.
    The component accepts props so the same code can be used
    to display different images with different text.

    Input Requirements:
    - source: the image file path or URL to display
    - width: the width value for the image
    - altText: descriptive text for accessibility and screen readers

    Output:
    - One image element displayed on the webpage
*/

function Image(props) { // Creates a reusable function component named Image
    /*
        Function Purpose:
        - Displays one image using props

        Input:
        - props.source = image file path
        - props.width = width of image
        - props.altText = alternative text description

        Output:
        - Returns one styled img element
    */

    return ( // Returns the JSX for one image
        <img
            src={props.source} // Sets the image source from the source prop
            width={props.width} // Sets the image width from the width prop
            alt={props.altText} // Sets alternative text from the altText prop
            className="character-image" // Applies CSS styling for image size and appearance
        />
    ); // Ends returned JSX
} // Ends the Image function component

export default Image; // Exports the Image component so it can be imported into App.jsx