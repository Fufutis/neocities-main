const dragElement = (element, handle) => {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

    handle.onmousedown = dragMouseDown;

    // Touch events for mobile
    handle.ontouchstart = dragTouchStart;

    function dragMouseDown(e) {
      e.preventDefault();
      pos3 = e.clientX;
      pos4 = e.clientY;
      document.onmouseup = closeDragElement;
      document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
      e.preventDefault();
      pos1 = pos3 - e.clientX;
      pos2 = pos4 - e.clientY;
      pos3 = e.clientX;
      pos4 = e.clientY;
        // PC: No clamping, keep original behavior
        element.style.top = (element.offsetTop - pos2) + "px";
        element.style.left = (element.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
      document.onmouseup = null;
      document.onmousemove = null;
    }

    // Touch event handlers
    function dragTouchStart(e) {
      if (e.touches.length === 1) {
        pos3 = e.touches[0].clientX;
        pos4 = e.touches[0].clientY;
        document.ontouchend = closeDragTouchElement;
        document.ontouchmove = elementTouchDrag;
      }
    }

    function elementTouchDrag(e) {
      if (e.touches.length === 1) {
        pos1 = pos3 - e.touches[0].clientX;
        pos2 = pos4 - e.touches[0].clientY;
        pos3 = e.touches[0].clientX;
        pos4 = e.touches[0].clientY;
          // Mobile: Clamp to viewport
          let newTop = element.offsetTop - pos2;
          let newLeft = element.offsetLeft - pos1;
          const minTop = 0;
          const minLeft = 0;
          const maxTop = window.innerHeight - element.offsetHeight;
          const maxLeft = window.innerWidth - element.offsetWidth;
          newTop = Math.max(minTop, Math.min(newTop, maxTop));
          newLeft = Math.max(minLeft, Math.min(newLeft, maxLeft));
          element.style.top = newTop + "px";
          element.style.left = newLeft + "px";
      }
    }

    function closeDragTouchElement() {
      document.ontouchend = null;
      document.ontouchmove = null;
    }
  };

// Wait for DOM to be ready before attaching drag logic
document.addEventListener("DOMContentLoaded", function() {
  
    dragElement(document.getElementById("mainPage"), document.getElementById("tab"));
    dragElement(document.getElementById("countdown"), document.getElementById("tab1"));
    dragElement(document.getElementById("time-cy"), document.getElementById("tabcy"));
    dragElement(document.getElementById("time-lt"), document.getElementById("tablt"));
    dragElement(document.getElementById("time-nordic"), document.getElementById("tabnordic"));
    

  });
