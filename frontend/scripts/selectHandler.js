function handleClick() {
    const clicked = event.target;

    switch( clicked.id ) {
        case 'selected': {
            clicked.className = 'hidden';
            clicked.nextElementSibling.className = 'shown';
            break;
        }
        case 'Select a country:': {
            break;
        }
        case 'Australia': {}
        case 'United Arab Emirates': {}
        case 'India': {
            clicked.parentNode.className = 'hidden';
            clicked.parentNode.previousElementSibling.innerHTML = clicked.id;
            clicked.parentNode.previousElementSibling.className 
                = 'shown ' + clicked.className;
            break;
        }
        default:
    }

    // console.info( Australia );
};