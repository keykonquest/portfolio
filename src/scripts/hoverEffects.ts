
const heroHeading = document.querySelector<HTMLElement>('#hero-heading');
            const headingSyllables = heroHeading?.querySelectorAll('span');
            const contactHeading = document.querySelector<HTMLElement>('#contact-heading');
            const contactSyllables = contactHeading?.querySelectorAll('span');


            function highlightSyllable(syllables: NodeListOf<HTMLSpanElement> | undefined): void {

                syllables?.forEach((syllable) => {

                    syllable.addEventListener('mouseenter', () => {

                        syllable.style.color = '#e6e924';
                    })
                });
            }

            heroHeading?.addEventListener('mouseover', () => {
                
                headingSyllables?.forEach((syllable) => {
                    syllable.style.color ='';
                })

                highlightSyllable(headingSyllables);
            });

            contactHeading?.addEventListener('mouseover', () => {
                
                contactSyllables?.forEach((syllable) => {
                    syllable.style.color ='';
                })

                highlightSyllable(contactSyllables);
            });