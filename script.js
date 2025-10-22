document.addEventListener('mousemove', (e) => {
    const img = document.querySelector('.hero-img img');
    const heroImg = document.querySelector('.hero-img');
    const rect = img.getBoundingClientRect();
    const heroRect = heroImg.getBoundingClientRect();

    // Cursor position
    const cursorX = e.clientX;
    const cursorY = e.clientY;

    // Check if cursor is on or near image (within 90px)
    const isOnOrNearImage =
        cursorX >= rect.left - 90 &&
        cursorX <= rect.right + 90 &&
        cursorY >= rect.top - 90 &&
        cursorY <= rect.bottom + 90;

    // Movement parameters
    const maxMove = 40; // Noticeable movement
    let moveX = 0;
    let moveY = 0;

    if (isOnOrNearImage) {
        // Calculate image center
        const imgCenterX = rect.left + rect.width / 2;
        const imgCenterY = rect.top + rect.height / 2;

        // Vector from image center to cursor
        const deltaX = cursorX - imgCenterX;
        const deltaY = cursorY - imgCenterY;

        // Move image opposite to cursor to avoid overlap
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const moveDistance = distance > 0 ? maxMove * (80 / (distance + 80)) : maxMove; // Scale movement
        const angle = Math.atan2(deltaY, deltaX);
        moveX = -moveDistance * Math.cos(angle); // Move opposite cursor
        moveY = -moveDistance * Math.sin(angle);

        // Limit movement within hero-img bounds
        // const maxBoundX = (heroRect.width - rect.width) / 2;
        // const maxBoundY = (heroRect.height - rect.height) / 2;
        // moveX = Math.max(-maxBoundX, Math.min(maxBoundX, moveX));
        // moveY = Math.max(-maxBoundY, Math.min(maxBoundY, moveY));
    }

    // Apply movement
    img.style.transform = `translate(${moveX}px, ${moveY}px)`;
});