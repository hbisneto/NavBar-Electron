# NavBar

A custom navigation bar application built with Electron that works seamlessly on Windows, macOS, and Linux (Ubuntu). The app includes features like creating new independent windows and a customizable menu with File, Edit, and View options.

## Features
- Custom navigation bar with hover effects and submenus.
- Cross-platform support for Windows, macOS, and Linux.
- Create new independent windows with the "New Window" menu option (`Ctrl+N` or `Cmd+N`).
- Secure architecture with `contextIsolation` enabled and IPC communication via a preload script.

## Prerequisites
To build and run NavBar, ensure you have the following installed:
- **Node.js** (v14 or higher): Download from [nodejs.org](https://nodejs.org).
- **npm** (comes with Node.js): Used for package management.
- **Git** (optional): For cloning the repository.
- A code editor like Visual Studio Code (recommended).

## Installation
1. **Clone or Download the Repository** (if applicable):
   ```bash
   git clone https://github.com/hbisneto/NavBar-Electron.git
   cd navbar
   ```
   Alternatively, download and extract the project files to a folder named `navbar`.

2. **Install Dependencies**:
   Navigate to the project directory and run:
   ```bash
   npm install
   ```
   This installs Electron and other dependencies listed in `package.json`.

3. **Install electron-builder for Building**:
   To create installers for your platform, install `electron-builder`:
   ```bash
   npm install electron-builder --save-dev
   ```

## Running in Development Mode
To run NavBar in development mode:
1. Ensure dependencies are installed.
2. Start the app:
   ```bash
   npm start
   ```
3. The app will launch with a custom navigation bar at the top. Test features like:
   - Clicking "File" > "New Window" (or `Ctrl+N`/`Cmd+N`) to open a new independent window.
   - Clicking "File" > "Quit" to close the app.
   - Hovering over "Edit" or "View" to see submenus.

## Building for Production
NavBar can be built into native installers for Windows, macOS, and Linux using `electron-builder`.

1. **Update `package.json`**:
   Ensure your `package.json` includes the following `build` configuration:
   ```json
   {
     "name": "navbar",
     "version": "1.0.0",
     "main": "main.js",
     "scripts": {
       "start": "electron .",
       "dist": "electron-builder"
     },
     "build": {
       "appId": "com.example.navbar",
       "mac": {
         "category": "public.app-category.productivity",
         "target": "dmg"
       },
       "win": {
         "target": "nsis"
       },
       "linux": {
         "target": "AppImage"
       }
     },
     "devDependencies": {
       "electron": "^25.0.0",
       "electron-builder": "^24.0.0"
     }
   }
   ```

2. **Build the App**:
   Run the following command to generate installers:
   ```bash
   npm run dist
   ```
   This creates:
   - **Windows**: A `.exe` installer in the `dist/` folder.
   - **macOS**: A `.dmg` file in the `dist/` folder.
   - **Linux (Ubuntu)**: An `.AppImage` file in the `dist/` folder.

3. **Platform-Specific Notes**:
   - **Windows**: Run the `.exe` to install. The app will appear in the Start menu as "NavBar".
   - **macOS**: Open the `.dmg` and drag the app to the Applications folder.
   - **Linux (Ubuntu)**: Make the `.AppImage` executable (`chmod +x NavBar.AppImage`) and run it. For better integration, consider installing `libappimage` or generating a `.deb` package (add `"deb"` to `linux.target` in `package.json`).

## Project Structure
```
navbar/
├── main.js          # Main process (creates windows, handles IPC)
├── preload.js       # Preload script for secure IPC communication
├── renderer.js      # Renderer process logic for menu interactions
├── index.html       # Main UI with custom navigation bar
├── styles.css       # Styles for the VS Code-inspired menu
├── package.json     # Project configuration and scripts
```

## Troubleshooting
- **Menu not rendering on Linux?** Ensure your system has GTK3 installed. Try adding `mainWindow.setMenuBarVisibility(true)` in `main.js` as a fallback.
- **Build fails?** Verify that `electron-builder` is installed and your `package.json` has the correct `build` configuration.
- **Security warnings?** The app uses `contextIsolation: true` for production safety. Ensure all IPC messages go through `preload.js`.

## Development Tips
- **Debugging**: Open DevTools with `Ctrl+Shift+I` or uncomment `mainWindow.webContents.openDevTools()` in `main.js`.
- **Adding Features**: Extend the menu in `renderer.js` by adding new submenu items and IPC channels in `preload.js` and `main.js`.
- **Icons**: Add Font Awesome for icons in `index.html`:
  ```html
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  ```

## License
MIT License. See [LICENSE](LICENSE) for details.