//Add event listener to the navigation links
document.querySelectorAll('header nav ul li a'). forEach((link) =>
{link.addEventListener('click', (e) =>{
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSelection = document.getElementById(targetId);
    targetSelection.scrollIntoView({behavior: 'smooth'});
});
});

//Add animations to the gallery images
const galleryImages = document.querySelectorAll('.gallery2');
galleryImages.forEach((image) =>{
    image.addEventListener('mouseover', () =>{
        image.style.transform = 'scale(1.1)';
        image.style.transform = 'transform 0.3s ease-in-out';
    });
    image.addEventListener('mouseout', () => {
        image.style.transform = 'scale(1)';
        image.style.transition = 'transform 0.3s ease-in-out';
    });
});

//Add animations to the buttons
const buttons = document.querySelectorAll('button');
buttons.forEach((button) => {
    button.addEventListener('mouseover', () => {
        button.style.backgroundColor = '#0d0c13';
        button.style.color = '#f1ebf7';
        button.style.transition = 'background-color 0.3s ease-in-out, color 0.3s ease-in-out';
    });
});
button.addEventListener('mouseout', () =>{
    button.style.backgroundColor = '#0096ff';
    button.style.color = '#f1ebf7';
    button.style.transition = 'background-color 0.3s ease-in-out, color 0.3s ease-in-out'
})