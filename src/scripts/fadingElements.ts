
// ************************ Timeline ************************

const expBox = document.querySelectorAll('.experience-box');

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      });

      expBox.forEach((box) => {

        const fadeInElements = box.querySelectorAll('*:not(h2:nth-child(1)):not(h3:nth-child(1)):not(.bullet):not(.bullet-thumbnails *)');
        fadeInElements.forEach((element) => {
          element.classList.add('hidden');
          observer.observe(element);
        });
      });