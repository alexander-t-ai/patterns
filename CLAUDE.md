# Online Image Generator
## Purpose 
The purpose of this project is to help generating simple textures for video games.
The user can select a template and tweak settings, and then save the result as as PNG file.

## Platform
The application should run in the browser. Preferably as a static HTML application without any large JavaScript frameworks like Angular. If the application grows, this can be renegotiated.

### First iteration: Checker pattern
The user sees a page with a slider and an image of a checker pattern. The slider is set to 10, so a 10x10 checker pattern appears. The checkers are black and white.
The slider can be dragged between 1 and 20, which changes the number of checkers. There's also a save button. Pressing it downloads a texture with the number of selected checkers. The resulution of the texture is 512x512 pixels. It's a PNG file. 
