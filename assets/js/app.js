// // sections map
// ................................................
// applying scroll styles to required places
// event: window.onload
// event: window.onresize
// breakpoints
// class switching function
// resizable object and an observer object
// element style applier for height control
// ................................................

// 💾 item-shell wrapper element (where y-scroll style is being applied)
const itemShells = document.querySelectorAll(
  ".component .component-item .item-shell",
);

///////////////////////////////////////////////////
// applying scroll styles to required places
///////////////////////////////////////////////////
function yScrollApplyToRequiredPlaces() {
  itemShells.forEach((itemShell) => {
    let itemContent = itemShell.querySelector(".item-content");
    if (
      !itemShell.classList.contains("yscroll") &&
      itemShell.offsetHeight < itemContent.offsetHeight + 16
    ) {
      itemShell.classList.add("yscroll");
    } else if (itemShell.offsetHeight > itemContent.offsetHeight + 16) {
      itemShell.classList.remove("yscroll");
    }
  });
}

///////////////////////////////////////////////////
// event: window.onload
///////////////////////////////////////////////////
window.onload = () => {
  yScrollApplyToRequiredPlaces();
  // width and height control
  classSwitch(component, widthClasses, component.offsetWidth);
  classSwitch(component, heightClasses, component.offsetHeight);

  // if width is bigger than 460
  widthMinSetComponentItemHeights(100);
};

///////////////////////////////////////////////////
// event: window.onresize
///////////////////////////////////////////////////
window.onresize = () => {
  yScrollApplyToRequiredPlaces();

  // if width is bigger than 460
  widthMinSetComponentItemHeights(100);
};
///////////////////////////////////////////////////
// 💾 component element
const component = document.querySelector(".component");

///////////////////////////////////////////////////
// breakpoints
///////////////////////////////////////////////////
const widthClasses = [
  { value: 100, class: "w-max100" },
  { value: 200, class: "w-max200" },
  { value: 460, class: "w-max460" },
  { value: 620, class: "w-max620" },
];
const heightClasses = [
  { value: 30, class: "h-max30" },
  { value: 100, class: "h-max100" },
  { value: 200, class: "h-max200" },
];

///////////////////////////////////////////////////
// ⭐ class switching function
// it replaces a specific class in a class list
///////////////////////////////////////////////////
// function classSwitch(element, classNameArray, expectedValue) {
//   // last class in the array
//   const lastClass = classNameArray[classNameArray.length - 1].class;
//   // find out if any of the classes applied to the element
//   const foundApplied = classNameArray.find((item) =>
//     element.classList.contains(item.class),
//   );
//   // figure out which class SHOULD be applied
//   let temp = lastClass;
//   // loop to see where a new class matches the condition with the expected value
//   for (let cl of classNameArray) {
//     if (cl.value >= expectedValue) {
//       temp = cl.class;
//       break;
//     }
//   }
//   // if already correct → stop
//   if (foundApplied && foundApplied.class === temp) {
//     return;
//   }
//   // otherwise → switch
//   classNameArray.forEach((cl) => {
//     element.classList.remove(cl.class);
//   });
//   // add the new class to element
//   element.classList.add(temp);
// }

// the same function but insted of upperbounding to breakpoints, it lowerbounds to them
function classSwitch(element, classNameArray, expectedValue) {
  let targetClass = classNameArray[0].class;

  for (let cl of classNameArray) {
    if (cl.value <= expectedValue) {
      targetClass = cl.class;
    } else {
      break;
    }
  }

  const foundApplied = classNameArray.find((item) =>
    element.classList.contains(item.class),
  );

  if (foundApplied?.class === targetClass) return;

  if (foundApplied) {
    element.classList.remove(foundApplied.class);
  }

  element.classList.add(targetClass);
}

///////////////////////////////////////////////////
// resizable object and an observer object
///////////////////////////////////////////////////
// 💾 resizable wrapper element
const resizable = document.querySelector(".resizable");

// observer object
const observer = new ResizeObserver(() => {
  // reset necessary
  componentRow.style.transform = "translateY(0)";
  component.classList.remove("active-playlist-reveal");

  // adding or removing scroll styles
  yScrollApplyToRequiredPlaces();

  // width and height control
  classSwitch(component, widthClasses, component.offsetWidth);
  classSwitch(component, heightClasses, component.offsetHeight);

  // if width is bigger than 460
  widthMinSetComponentItemHeights(100);
});
// observe the resizable wrapper element
observer.observe(resizable);

//////////////////////////////////////////////
// element style applier
function styleApplier(element, styleName, styleValue) {
  element.style[styleName] = styleValue;
}

// 💾 component-items
const songInfo = document.querySelector(".song-info");
const songPlaylist = document.querySelector(".song-playlist");
const songControls = document.querySelector(".song-controls");

// height control
// for width bigger than 'w' we set song-info height with this:
function widthMinSetComponentItemHeights(w) {
  if (component.offsetWidth >= w) {
    styleApplier(
      songInfo,
      "height",
      `calc(100% - ${songControls.offsetHeight}px)`,
    );
    styleApplier(
      songPlaylist,
      "height",
      `calc(100% - ${songControls.offsetHeight}px)`,
    );
  } else if (component.offsetWidth < w) {
    styleApplier(songInfo, "height", "");
    styleApplier(songPlaylist, "height", "");
  }
}

///////////////////////////////////////////////////
// playlist reveal in w less than 620 to 200
///////////////////////////////////////////////////

const componentRow = document.querySelector(".component .component-row");
const controls = document.querySelector(
  ".component .component-item.song-controls",
);
const playlistRevealButton = document.querySelector(".icon.playlist-reveal");


playlistRevealButton.onclick = () => {
  if (!component.classList.contains("active-playlist-reveal")) {
    component.classList.add("active-playlist-reveal");
    componentRow.style.transform = `translateY(calc(-100% + ${controls.offsetHeight}px))`;
  } else {
    component.classList.remove("active-playlist-reveal");
    componentRow.style.transform = "translateY(0)";
  }
};
