# 🧠 React Emoji Memory Game

<div align="center">
  <img src="https://assets.ccbp.in/frontend/content/react-js/emoji-game-output-v2.gif" alt="Emoji Game Demo" width="600" />
</div>

<br/>

## 📝 Description

A dynamic memory game built with **React.js** that tests your ability to remember images. The goal is simple: click on every emoji exactly once. The challenge is that **the emojis shuffle their positions** every time you click one.

This project demonstrates state management, component lifecycle methods, and conditional rendering in React.

## 🎮 How to Play

1.  **Start:** The game displays a grid of 12 different emojis.
2.  **Click:** Select any emoji to begin.
3.  **Shuffle:** After every click, the emojis randomly change positions.
4.  **Rule:** **Do not click the same emoji twice!**
5.  **Win/Loss:**
    * **Win:** If you successfully click all 12 unique emojis.
    * **Lose:** If you click an emoji you have already selected.
6.  **Score:** The game tracks your current score and maintains your **Top Score** across attempts.

## ✨ Features

* **Responsive Design:** Playable on Mobile, Tablet, and Desktop.
* **Dynamic State Management:** Uses React State to track clicked emojis and scores.
* **Top Score Persistence:** Updates the 'Top Score' only when the current score exceeds the previous record.
* **Conditional Rendering:** seamlessly switches between the Game, Win, and Lose views.

## 🛠️ Technologies Used

* **React.js** (Create React App)
* **CSS3** (Flexbox & Grid)
* **JavaScript** (ES6+)

## 📸 Screenshots

<div align="center">
    <h3>Won Game View</h3>
    <img src="https://assets.ccbp.in/frontend/content/react-js/emoji-game-won-game-lg-output.png" alt="Won Game" width="500"/>
    <br/>
    <h3>Lose Game View</h3>
    <img src="https://assets.ccbp.in/frontend/content/react-js/emoji-game-lose-game-lg-output.png" alt="Lose Game" width="500"/>
</div>

## 🚀 How to Run Locally

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/Harrish-30/React-Emoji-Game.git](https://github.com/Harrish-30/React-Emoji-Game.git)
    ```

2.  **Navigate to the directory**
    ```bash
    cd React-Emoji-Game
    ```

3.  **Install Dependencies**
    ```bash
    npm install
    ```

4.  **Start the Server**
    ```bash
    npm start
    ```

---
*Developed by Harrish*
