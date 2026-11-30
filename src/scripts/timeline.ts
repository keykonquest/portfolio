// ************************ Timeline ************************

// Select timeline elements
const timeline = document.querySelector<HTMLElement>('#timeline');
const bullets = document.querySelectorAll<HTMLElement>(
    '#timeline .experience-box .bullet');
import spiderBullet from '../images/spider.png';


const markerPositions: number[] = [];
let lastFrameTime = 0;
let bulletPositions: number[] = [];
let timelineTop = 0;

// Get the vertical position of each bullet.
function getBulletPositions(): number[] {
    if (!timeline) return [];

    const timelineRect = timeline.getBoundingClientRect();

    return Array.from(bullets, (bullet) => {
        const bulletRect = bullet.getBoundingClientRect();
    
        // Center of the bullet, relative to the timeline.
        return (
            bulletRect.top +
            bulletRect.height / 2 -
            timelineRect.top
        );
    });
}

function refreshBulletPositions(): void {
  if (!timeline) return;

  bulletPositions = getBulletPositions();

  timelineTop = timeline.getBoundingClientRect().top + window.scrollY;
}

// Create traveling markers on top of existing bullets.  
function createTravelingMarkers(): void {
    if (!timeline || bullets.length < 2 || window.innerWidth <= 1024) return;

    const positions = bulletPositions;

    for (let i = 0; i < positions.length - 1; i++) {
        const marker = document.createElement('img');
    
        marker.src = `${spiderBullet.src}`;
        marker.alt = 'Traveling marker';
        marker.classList.add('traveling-bullet');
        marker.setAttribute('aria-hidden', 'true');
    
        marker.style.setProperty('--marker-y', `${positions[i]}px`);
        markerPositions[i] = positions[i];
    
        timeline.appendChild(marker);
    }
}

refreshBulletPositions();
createTravelingMarkers();

// Track the progress of the traveling markers as the user scrolls.
function markerScrollProgress(start: number, end: number, index: number): number {
  const scrollPosition = window.scrollY + window.innerHeight / 2;


  const startPosition = timelineTop + start;
  const endPosition = timelineTop + end;

  const pauseDistance = 330;

  const adjustedStart = startPosition + (index > 0 ? pauseDistance / 2 : 0);
  const adjustedEnd = endPosition - (index < bulletPositions.length - 2 ? pauseDistance / 2 : 0);

  // calculate progress between positions
  const progress = (scrollPosition - adjustedStart) / (adjustedEnd - adjustedStart);

  return Math.min(Math.max(progress, 0), 1); // clamp between start and end
}

      
// Update the position of the traveling bullets based on their segement's progress.
function updateTravelingMarkers(deltaTime: number): boolean {
  if (!timeline || window.innerWidth <= 1024) return false;

  const positions = bulletPositions;
  const markers = timeline.querySelectorAll<HTMLElement>(
      '.traveling-bullet'
  );
  
  let stillAnimating = false;
  
  markers.forEach((marker, index) => {
      const start = positions[index];
      const end = positions[index + 1];
  
      if (start === undefined || end === undefined) return;
  
      const progress = markerScrollProgress(start, end, index);
  
      // Calculate the target position.
      const target = start + (end - start) * progress;
  
      // Frame-rate-independent smoothing factor.
      const smoothing = 1 - Math.exp(-16 * deltaTime);
  
      // Move partway toward the target.
      const current = markerPositions[index] ?? start;
      const next = current + (target - current) * smoothing;
  
      markerPositions[index] = next;
  
      marker.style.setProperty('--marker-y', `${next}px`);
  
      // Keep the marker visible while moving or catching up.
      const moving = Math.abs(target - next) > 0.5;
      
      // Calculate where the traveling marker actually is.
      const actualProgress = (next - start) / (end - start);

      // The traveling marker is visible only between endpoints.
      const isTraveling = actualProgress > 0.001 && actualProgress < 0.999;

      marker.style.opacity = isTraveling ? '1' : '0';

      // Hide the stationary starting bullet while its marker is traveling.
      const stationaryBullet = bullets[index];

      if (stationaryBullet) {
          stationaryBullet.style.opacity = isTraveling ? '0' : '1';
      }

      if (moving) stillAnimating = true;
  });

  return stillAnimating;

}

// Update the traveling markers when the user scrolls.     
let ticking = false;

// control the animation loop for smooth updates
function animate(time: number): void {
    const deltaTime = lastFrameTime
        ? Math.min((time - lastFrameTime) / 1000, 0.05)
        : 1 / 60;

    lastFrameTime = time;

    const stillAnimating = updateTravelingMarkers(deltaTime);

    if (stillAnimating) {
        requestAnimationFrame(animate);
    } else {
        ticking = false;
        lastFrameTime = 0;
    }
}

// Handle scroll events and request animation frames for smooth updates.
function handleScroll(): void {
    if (ticking) return;

    ticking = true;
    requestAnimationFrame(animate);
}


window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();



//// Handle bullet point thumbnail clicks to update main diplay
const infoBox = document.querySelectorAll('.experience-box');

infoBox.forEach((box) => {
    const bulletDisplay = box.querySelector('.bullet-display');
    const bulletThumbnails = box.querySelectorAll<HTMLElement>('.bullet-thumbnails li');

    if (!bulletDisplay) return;

    bulletThumbnails.forEach((thumbnail) => {
        thumbnail.addEventListener('click', () => {
        const buttonText = thumbnail.querySelector<HTMLElement>('.bullet-thumbnail');
        const bulletText = buttonText?.dataset.bulletText;
        const thumbnailText = thumbnail.querySelector( 'button');

        const paragraph = document.createElement('p');
        paragraph.textContent = bulletText ?? '';

        // Update the main display with the selected bullet
        bulletDisplay.replaceChildren(paragraph);

        // Update the active state of thumbnails
        bulletThumbnails.forEach((thumb) => {
            const thumbText = thumb.querySelector('button');
            thumb.classList.remove('active');
            thumbText?.style.setProperty('color', 'unset');
            thumb.setAttribute('aria-pressed', 'false');
        });
        thumbnail.classList.add('active');
        thumbnail.setAttribute('aria-pressed', 'true');

        
        thumbnailText?.style.setProperty('color', '#000')
        });
    });
})