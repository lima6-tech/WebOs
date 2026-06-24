function updateTime() {
  const timeElement = document.querySelector('#timeElement');
  if (timeElement) {
    timeElement.textContent = new Date().toLocaleString();
  }
}

setInterval(updateTime, 1000);
updateTime();

function makeDraggable(element) {
  if (!element) return;
  let posX = 0, posY = 0, startX = 0, startY = 0;
  let isDragging = false;

  const header = document.getElementById(element.id + 'header');
  const dragTarget = header || element;

  dragTarget.addEventListener('mousedown', startDrag);

  function startDrag(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
      return; 
    }

    e.preventDefault();

    startX = e.clientX;
    startY = e.clientY;
    document.addEventListener('mouseup', stopDrag);
    document.addEventListener('mousemove', doDrag);

    if (element.classList.contains('desktopApps')) {
      selectIcon(element);
    }
  }

  function doDrag(e) {
    e.preventDefault();
    isDragging = true;
    posX = startX - e.clientX;
    posY = startY - e.clientY;
    startX = e.clientX;
    startY = e.clientY;

    // 1. Calculate intended coordinates
    let newTop = element.offsetTop - posY;
    let newLeft = element.offsetLeft - posX;

    const isWindow = element.classList.contains('window'); 

    // 2. Define our boundary limits
    const topBarHeight = 40; 
    const maxTop = window.innerHeight - element.offsetHeight;
    const maxLeft = window.innerWidth - element.offsetWidth;

    // 3. Clamp the values so they can't escape bounds
    newTop = Math.max(topBarHeight, Math.min(newTop, maxTop));
    newLeft = Math.max(0, Math.min(newLeft, maxLeft));

    // 4. Apply the safe, restricted coordinates to the style
    element.style.top = newTop + 'px';
    element.style.left = newLeft + 'px';
  }

  function stopDrag(e){
    document.removeEventListener('mouseup', stopDrag);
    document.removeEventListener('mousemove', doDrag);

    if (isDragging) {
      isDragging = false
      if (element.classList.contains('desktopApps')) {
        deselectIcon(selectedIcon);
      }
    } else {
      if (element.classList.contains('desktopApps')) {
        e.stopPropagation();

        const targetWindowId = element.dataset.window; 
        const targetWindow = document.getElementById(targetWindowId);

        openWindow(targetWindow);
        deselectIcon(selectedIcon);
      }
    }
  }
}

var selectedIcon = undefined;
var selectedText = undefined;
var selectedImage = undefined;
var selectedTheme = undefined;

var biggestIndex = 1;
const topBar = document.querySelector("#taskbar");
const apps = document.querySelectorAll('.desktopApps')

var aboutContents = [
  {
    title: "Welcome",
    content: `
      <span>Welcome to <strong>WebOS</strong>
        </br>
        <img src="Images/About.png" style="width: 96px; border-radius: 16px"/>
        </br>
        This is a random operating system which has a neat, simplistic design, making it perfect as a base template to use to make your own more customised operating system! At the moment, all you can do is interact with a few basic placeholder apps and customise this Os through settings.
      </span> 
      `
  },
  {
    title: "Apps",
    content: `
      <span>Apps featured in<strong>WebOS</strong>
        </br>
        <img src="Images/About.png" style="width: 96px; border-radius: 16px"/>
        </br>
        Here are the current apps featured in WebOs: 
        </br>
        </br> <strong>About</strong> </br>
        The current app you are using!
        </br>
        </br> <strong>Photos</strong> </br>
        A placeholder app with placeholder images.
        </br>
        </br> <strong>Settings</strong> </br>
        An app which can be used to customise WebOs through different themes!
      </span> 
      `
  },
  {
    title: "About",
    content: `
      <span>About <strong>WebOS</strong>
        </br>
        <img src="Images/About.png" style="width: 96px; border-radius: 16px"/>
        </br>
        This operating system was made in submission of the Hackclub WebOs project. It may not have much practical use but it was mainly used as a way to improve my coding skills. 
      </span> 
      `
  },
]

var thumbnailContents = [
  {
    title: "Image 1",
    source: "Images/Placeholder1.png"
  },
  {
    title: "Image 2",
    source: "Images/Placeholder2.png"
  },
  {
    title: "Image 3",
    source: "Images/Placeholder3.png"
  },
]

var themeOptions = [
  {
    title: "Cornflower",
    colour: "#6495ed"
  },
  {
    title: "Magenta",
    colour: "#8b008b"
  },
  {
    title: "Plum",
    colour: "#dda0dd"
  },
  {
    title: "Firebrick",
    colour: "#b22222"
  },
  {
    title: "Peru",
    colour: "#cd853f"
  },
  {
    title: "Golden",
    colour: "#daa520"
  },
  {
    title: "Cyan",
    colour: "#008b8b"
  },
  {
    title: "Slate",
    colour: "#708090",
  },
]

apps.forEach(app => {
  makeDraggable(app)
});

initializeWindow('AboutScreen');
initializeWindow('WelcomeScreen');
initializeWindow('PhotoScreen');
initializeWindow('SettingsScreen');

setAboutText(0)
setImage(0)
setTheme(0)

document.addEventListener("click", function(e) {
  e.stopPropagation()
  if (!e.target.closest('.desktopApps')) {
    deselectIcon(selectedIcon);
  }
});

for (let i = 0; i < aboutContents.length; i++) {
  addToSideBar(i)
}

for (let i = 0; i < thumbnailContents.length; i++) {
  addToThumbnail(i)
}

for (let i = 0; i < themeOptions.length; i++) {
  addThemeSettings(i)
}

function initializeWindow(elementName) {
  var screen = document.querySelector("#" + elementName)
  addWindowTapHandling(screen)
  makeDraggable(screen)

  const closeButtons = screen.querySelector('#closebtn')

  closeButtons.addEventListener("click", function() {
    closeWindow(screen);
  });
}

function openWindow(element) {
  if (!element) return;
  element.style.display = "flex";
  biggestIndex++;  
  element.style.zIndex = biggestIndex;
  if (topBar) topBar.style.zIndex = biggestIndex + 1;
}

function closeWindow(element) {
  if (element) element.style.display = "none";
}

function selectIcon(element) {
  if (element.classList.contains("selected")) {
    deselectIcon(element);
  }
  if (!element) return;
  element.classList.add("selected");
  selectedIcon = element;
} 

function deselectIcon(element) {
  if (element && element.classList) {
    element.classList.remove("selected");
  }
  selectedIcon = undefined;
}

function handleWindowTap(element) {
  biggestIndex++;  
  element.style.zIndex = biggestIndex;
  if (topBar) topBar.style.zIndex = biggestIndex + 1;
  
  if (selectedIcon) {
    deselectIcon(selectedIcon);
  }
}

function addWindowTapHandling(element) {
  if (!element) return
  element.addEventListener("mousedown", () => handleWindowTap(element))
}

function setAboutText(index) {
  const aboutContent = document.querySelector("#AboutContent");
  if (aboutContent) {
    aboutContent.innerHTML = aboutContents[index].content;
  }
}

function addToSideBar(index) {
  var sidebar = document.querySelector('#sidebar')
  var text = aboutContents[index]
  var newDiv = document.createElement("div")

  newDiv.innerHTML = `
    <p style="margin: 0px;">
      ${text.title}
    </p>
  `;

  newDiv.addEventListener("click", function() {
    setAboutText(index);

    if (selectedText && selectedText.classList) {
      selectedText.classList.remove("selectedText");
    }
    // Highlight the newly clicked item
    newDiv.classList.add("selectedText");
    selectedText = newDiv;
  }); 

  if (index === 0) {
    newDiv.classList.add("selectedText"); // Highlight it immediately
    selectedText = newDiv;                
  }

  newDiv.classList.add("clickable")
  sidebar.appendChild(newDiv);
}

function setImage(index){
  const imageContent = document.querySelector("#ImageContent");
  const imageTitle = document.querySelector("#ImageTitle");

  if (imageContent) {
    imageContent.src = thumbnailContents[index].source; 
  }
  if (imageTitle) {
    imageTitle.textContent = thumbnailContents[index].title; 
  }
}

function addToThumbnail(index){
  var thumbnail = document.querySelector('#ImageBar')
  var image = thumbnailContents[index]
  var newDiv = document.createElement("div")
  newDiv.innerHTML = `<img src="${image.source}" class="thumbnail" />`;

  newDiv.addEventListener("click", function() {
    setImage(index);
    
    if (selectedImage && selectedImage.classList) {
      selectedImage.classList.remove("selectedImage");
    }
    // Highlight the newly clicked item
    newDiv.classList.add("selectedImage");
    selectedImage = newDiv;
  }); 

  newDiv.addEventListener("dblclick", function() {
    openImageWindow(image.source, image.title);
  });

  if (index === 0) {
    newDiv.classList.add("selectedImage");
    selectedImage = newDiv;
  }

  newDiv.classList.add("clickable");
  thumbnail.appendChild(newDiv);
}

function openImageWindow(src, title) {
  var newWindow = document.createElement("div");
  newWindow.className = "window";
  newWindow.style.top = "150px";
  newWindow.style.left = "200px";

  newWindow.innerHTML = `
    <div class="windowheader">
      <div class="closebutton"></div>
      <p class="headertext">${title}</p>
    </div>
    <div class="window-content" style="padding: 12px; display: flex; justify-content: center;">
      <img src="${src}" style="max-width: 100%; max-hefeight: 400px; border-radius: 8px; object-fit: contain;">
    </div>
  `;

  document.body.appendChild(newWindow);

  makeDraggable(newWindow);
  addWindowTapHandling(newWindow);
  openWindow(newWindow);

  const closeBtn = newWindow.querySelector('.closebutton');
  closeBtn.addEventListener("click", function (){
    closeWindow(newWindow)
    newWindow.remove();
  });
}

function setTheme(index){
  var colour = themeOptions[index].colour;
  const colourText = document.querySelector("#ColourName");

  document.body.style.backgroundColor = colour;
  if (colourText) {
    colourText.textContent = "Theme: " + themeOptions[index].title; 
  }

  document.documentElement.style.setProperty('--active-theme', colour);
}

function addThemeSettings(index){
  var colourbar = document.querySelector('#ColourBar');
  var colour = themeOptions[index];
  var newDiv = document.createElement("div");
  newDiv.title = colour.title;
  newDiv.style.backgroundColor = colour.colour;

  newDiv.addEventListener("click", function() {
    setTheme(index);
    
    if (selectedTheme && selectedTheme.classList) {
      selectedTheme.classList.remove("selectedTheme");
    }

    newDiv.classList.add("selectedTheme");
    selectedTheme = newDiv;
    newDiv.title = colour.title;
  }); 

  if (index === 0) {
    newDiv.classList.add("selectedTheme");
    selectedTheme = newDiv;
    newDiv.title = colour.title;
  }

  newDiv.classList.add("clickable");
  newDiv.classList.add("themeButton");
  colourbar.appendChild(newDiv);
}

const usernameInput = document.querySelector('#username');
const brandingElement = document.querySelector('#branding');

if (usernameInput && brandingElement) {
  usernameInput.addEventListener('input', function() {
    // If the user cleared the box, fall back to "WebOS", otherwise use their input!
    if (usernameInput.value.trim() === "") {
      brandingElement.textContent = "WebOS";
    } else {
      brandingElement.textContent = usernameInput.value + "Os";
    }
  });
}

const darkToggle = document.querySelector('#darkModeToggle');

if (darkToggle) {
  darkToggle.addEventListener('change', function() {
    if (this.checked) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  });
}