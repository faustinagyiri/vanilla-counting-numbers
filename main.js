// Set initial count. ie 0.

let count = 0;

// select value and buttons.

const value = document.querySelector("#value");

const btns = document.querySelectorAll(".btn"); //select all buttons with class btn.

// use .forEach property with btns to help access each element.
// Create a a function in .forEach and the function will call back each items in the list ie btns.

// create a function and pass a parameter to it and call the function back with .currentTarget which determines the actual button u want to click. and add a .classList to select all the items so that when click each button, it displays.

btns.forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    const styles = e.currentTarget.classList;
    /* If the var styles contains a specific class ie Decrease, Reset and Increase,
    
    declaring an if statement to decrease our count: If styles constains decrease, then our count should decrease ie count-- 
    */
    if (styles.contains("decrease")) {
      count--;
    } else if (styles.contains("increase")) {
      count++;
    } else {
      count = 0;
    }

    if (count > 0) {
      value.style.color = "yellowgreen";
    } else if (count < 0) {
      value.style.color = "red";
    } else {
      value.style.color = "blue";
    }
    // Replace the textContent in the value with our count
    value.textContent = count;
  });
});
