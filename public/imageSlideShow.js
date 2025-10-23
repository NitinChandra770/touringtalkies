
$(function() {
    // Array of image sources
    const images = [
      "images/tt_screen1.png",
      "images/tt_screen2.png",
      "images/tt_screen3.png"
    ];

    let currentImageIndex = 0; 

    // Function to move the image left and change the image source
    function moveImageLeft() {
      // Animate the image to the left
      $('#slideImage, #slideImageAbout').animate({
        left: "-100%"  // Move the image completely out of the view
      }, 1000, function() {
        // Once the animation is complete, reset the position
        $(this).css('left', '100%');  // Move it to the right side outside the view
        // Change the image source to the next image in the array
        currentImageIndex = (currentImageIndex + 1) % images.length;
        $(this).attr('src', images[currentImageIndex]);  // Update image source
        // Start the animation to bring it back to the initial position
        $(this).animate({
          left: "0"
        }, 1000); // Return to the initial position
      });
    }

    // Move the image every 5 seconds
    setInterval(moveImageLeft, 2000);
  });

  