let highestZ = 1;

class Paper {


    holdingpaper = false;

    prevMouseX = 0;
    preMouseY = 0;

    mouseX = 0;
    mouseY = 0;

    velocityX = 0;
    velocityY = 0;

    currentpaperX = 0;
    currentpaperY = 0;

    init(paper) {
      paper.addEventListener('mousedown', (e) => {
         this.holdingpaper = true ;

         paper.style.zIndex = highestZ;
         highestZ+= 1;

         if ( e.button === 0){
          this.prevMouseX = this.mouseX
          this.preMouseY = this.mouseY

          console.log (this.prevMouseX);
          console.log (this.preMouseY);
         }
      });
      
      document.addEventListener('mousemove', (e) =>{
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;

        this.velocityX = this.mouseX - this.prevMouseX;
        this.velocityY = this.mouseY - this.preMouseY;

        if (this.holdingpaper){
          this.currentpaperX += this.velocityX;
          this.currentpaperY += this.velocityY;

          this.prevMouseX = this.mouseX;
          this.preMouseY = this.mouseY;

          paper.style.transform = `translateX(${this.currentpaperX}px) translateY(${this.currentpaperY}px)`;
        }
      });

      window.addEventListener('mouseup', (e) =>{
        console.log('mouse button is released');
        this.holdingpaper = false;
      });
    }
  }
  
  const papers = Array.from(document.querySelectorAll('.paper'));
  
  papers.forEach(paper => {
    const p = new Paper();
    p.init(paper);
  });